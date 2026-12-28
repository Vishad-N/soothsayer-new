import { NextResponse } from "next/server";
import { clientIp } from "./form-guard";

/**
 * Hands a checked submission to the Cloudflare Worker. Returns null when LEADS_API_URL or
 * LEADS_API_SECRET is unset, so the caller can keep using Formspree.
 */
export async function forwardToWorker(req: Request, path: "/v1/leads" | "/v1/applications", body: Record<string, string> | FormData): Promise<Response | null> {
  const base = process.env.LEADS_API_URL?.replace(/\/$/, "");
  const secret = process.env.LEADS_API_SECRET;
  if (!base || !secret) return null;

  const files = body instanceof FormData;
  try {
    const res = await fetch(`${base}${path}`, {
      method: "POST",
      headers: {
        // fetch writes the type of a form itself, with its boundary
        ...(files ? {} : { "Content-Type": "application/json" }),
        Authorization: `Bearer ${secret}`,
        "X-Visitor-Ip": clientIp(req).slice(0, 100),
      },
      body: files ? body : JSON.stringify(body),
      redirect: "error",
      signal: AbortSignal.timeout(files ? 60_000 : 20_000),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    let error = "delivery_failed";
    try {
      const data = await res.json() as { error?: string };
      if (typeof data.error === "string") error = data.error;
    } catch {
      /* the worker's status is enough */
    }
    const headers = new Headers();
    if (res.status === 429) headers.set("Retry-After", res.headers.get("Retry-After") ?? "600");
    return NextResponse.json({ error }, { status: res.status, headers });
  } catch (error) {
    console.error(`[leads] ${path} unreachable:`, error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
