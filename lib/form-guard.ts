/** Checks shared by the endpoints that receive forms, and the hand-off to Formspree. */
import { NextResponse } from "next/server";

export const text = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/**
 * Abuse limit: LIMIT deliveries per visitor address in WINDOW. Held in memory, so each server
 * instance counts on its own and a restart clears it. It stops simple floods; a firewall rule at the
 * host is the stronger guard.
 */
const LIMIT = 5;
const WINDOW = 10 * 60_000;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, t] of hits) if (now - t[t.length - 1] >= WINDOW) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  const over = recent.length >= LIMIT;
  if (!over) recent.push(now);
  hits.set(ip, recent);
  return over;
}

/** Browsers send Origin on every POST; another website's page is refused. */
export function foreignOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

/** Two PDFs and the fields. Vercel, which hosts the demo, refuses anything over 4.5 MB itself. */
const UPLOAD_CAP = 5 * 1024 * 1024;

/** The request body, or the answer to give instead. A form with files is read too: its files stay File objects. */
export async function readForm(req: Request): Promise<Record<string, unknown> | Response> {
  if (foreignOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  let body: Record<string, unknown>;
  const multipart = req.headers.get("content-type")?.startsWith("multipart/form-data");
  if (multipart && Number(req.headers.get("content-length")) > UPLOAD_CAP) return NextResponse.json({ error: "too_large" }, { status: 413 });
  try {
    body = multipart ? Object.fromEntries(await req.formData()) : (await req.json()) ?? {};
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  // Honeypot: bots fill the hidden field. Answer as if it worked and drop the message.
  if (text(body.website)) return NextResponse.json({ ok: true });
  return body;
}

export function clientIp(req: Request) {
  return req.headers.get("x-real-ip") ?? (req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown");
}

/** One response when this visitor is over the limit, after counting the attempt. `bucket` keeps one kind of attempt apart from another. */
export function rateLimited(req: Request, bucket = "") {
  if (!tooMany(bucket + clientIp(req))) return null;
  return NextResponse.json({ error: "too_many" }, { status: 429, headers: { "Retry-After": String(WINDOW / 1000) } });
}

/**
 * Cloudflare Turnstile. One response when the visitor's token is missing or not accepted, otherwise
 * null. Off unless both keys are set, so a half-finished setup cannot block every form.
 */
export async function captchaFailed(req: Request, body: Record<string, unknown>) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return null;
  const token = text(body["cf-turnstile-response"], 4096);
  if (!token) return NextResponse.json({ error: "captcha" }, { status: 403 });
  const ip = clientIp(req);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, ...(ip === "unknown" ? {} : { remoteip: ip }) }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`siteverify ${res.status}`);
    const result = (await res.json()) as { success?: boolean };
    return result.success ? null : NextResponse.json({ error: "captcha" }, { status: 403 });
  } catch (e) {
    console.error("[captcha] could not verify:", e);
    return NextResponse.json({ error: "captcha_unavailable" }, { status: 503 });
  }
}

export async function deliver(_req: Request, endpoint: string | undefined, fields: Record<string, string>, tag: string) {
  if (!endpoint) {
    console.warn(`[${tag}] no Formspree endpoint is set; the form was not delivered.`);
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      // Accept: JSON makes Formspree report the result, not redirect to its thank-you page
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, Consent: "Agreed to the Privacy Policy and Terms & Conditions", "Submitted at": new Date().toISOString() }),
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`formspree ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(`[${tag}] delivery failed:`, e);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
