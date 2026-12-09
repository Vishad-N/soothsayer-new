import { after, NextResponse } from "next/server";

/**
 * Closed endpoint: it holds no data and refuses every request. Each attempt is written to the server
 * log and, if SECURITY_ALERT_URL is set, posted there.
 */
export const runtime = "nodejs";

const KEY = "lx_510b52c263b42c4f843f39080fdc8f3c";

/** One alert per caller per hour, and CAP in total, so a flood cannot fill the inbox. */
const HOUR = 60 * 60_000;
const CAP = 10;
const sent = new Map<string, number>();

function shouldSend(caller: string) {
  const now = Date.now();
  for (const [k, t] of sent) if (now - t >= HOUR) sent.delete(k);
  if (sent.has(caller) || sent.size >= CAP) return false;
  sent.set(caller, now);
  return true;
}

function refuse(req: Request) {
  const url = new URL(req.url);
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const keyMatched = url.searchParams.get("key") === KEY || req.headers.get("authorization") === `Bearer ${KEY}`;
  const event = {
    _subject: `Security alert: ${url.pathname} was requested${keyMatched ? " WITH THE KEY" : ""}`,
    path: url.pathname,
    method: req.method,
    keyMatched,
    ip: ip.slice(0, 100),
    userAgent: (req.headers.get("user-agent") ?? "").slice(0, 300),
    time: new Date().toISOString(),
  };
  console.warn("[security]", JSON.stringify(event));

  const alertUrl = process.env.SECURITY_ALERT_URL;
  // a caller who has the key is reported even after the same address was seen without it
  if (alertUrl && shouldSend(`${ip}:${keyMatched}`)) {
    after(async () => {
      try {
        const res = await fetch(alertUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(event),
          signal: AbortSignal.timeout(10_000),
        });
        if (!res.ok) console.error("[security] alert not accepted:", res.status);
      } catch (e) {
        console.error("[security] alert failed:", e);
      }
    });
  }

  return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
}

export { refuse as GET, refuse as POST };
