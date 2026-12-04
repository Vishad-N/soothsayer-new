import { NextResponse } from "next/server";

/**
 * Every lead form on the site posts here. The submission is checked and forwarded to the Formspree
 * form in FORMSPREE_ENDPOINT (https://formspree.io/f/<id>).
 *
 * With no endpoint configured it answers 503, so the form tells the visitor delivery failed and offers
 * an e-mail address instead of claiming a submission that went nowhere.
 */
export const runtime = "nodejs";

/** Field name in the request, and the label it gets in Formspree's e-mail and dashboard. */
const FIELDS = {
  name: "Name",
  email: "email", // Formspree uses this exact key as the reply-to address
  company: "Company",
  jobTitle: "Job title",
  mobile: "Mobile number",
  industry: "Industry",
  goal: "What they want to achieve",
  maturity: "Digital / AI maturity level",
  hear: "How they heard about us",
  projects: "AI / analytics projects in-house or outsourced",
  comments: "Questions or comments",
} as const;
const MAX = 2000;

const text = (v: unknown, max = MAX) => (typeof v === "string" ? v.trim().slice(0, max) : "");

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
function foreignOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

export async function POST(req: Request) {
  if (foreignOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) ?? {};
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Answer as if it worked and drop the message.
  if (text(body.website)) return NextResponse.json({ ok: true });

  const form = text(body.form, 120);
  const valid =
    form && text(body.name) && text(body.company) && text(body.jobTitle) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(body.email)) && body.consent === "yes";
  if (!valid) return NextResponse.json({ error: "invalid" }, { status: 422 });

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "too_many" }, { status: 429, headers: { "Retry-After": String(WINDOW / 1000) } });
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT;
  if (!endpoint) {
    console.warn("[lead] FORMSPREE_ENDPOINT is not set; the lead was not delivered.");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const topic = text(body.topic, 200);
  const lead: Record<string, string> = {
    _subject: `New lead: ${form}${topic ? ` (${topic})` : ""}`,
    Form: form,
    ...(topic ? { Topic: topic } : {}),
    Page: text(body.page, 300),
  };
  for (const [key, label] of Object.entries(FIELDS)) {
    const value = text(body[key]);
    if (value) lead[label] = value;
  }
  lead.Consent = "Agreed to the Privacy Policy and Terms & Conditions";
  lead["Submitted at"] = new Date().toISOString();

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      // Accept: JSON makes Formspree report the result, not redirect to its thank-you page
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(lead),
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`formspree ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[lead] delivery failed:", e);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
