import { clientIp, text } from "./form-guard";

/**
 * What can be learned about a visitor's submission without storing anything personal beyond what they
 * typed: the page, how they reached it, a coarse place (city, region, country) and the kind of device.
 * The visitor's address is never kept: the worker stores only a salted hash, for the abuse limit.
 *
 * The place comes from the host's own location headers (Vercel and Cloudflare set them). A host that
 * sets none, such as SiteGround, can name a lookup service in GEOIP_LOOKUP_URL, with {ip} where the
 * address goes (for example https://ipwho.is/{ip}). That sends the address to that service, so it is
 * off until someone sets it, and the privacy policy should say so.
 */
export type VisitMeta = Record<string, string>;

const header = (req: Request, name: string) => {
  const raw = req.headers.get(name);
  if (!raw) return "";
  try {
    return decodeURIComponent(raw).trim().slice(0, 100);
  } catch {
    return raw.trim().slice(0, 100);
  }
};

const isPublicIp = (ip: string) =>
  Boolean(ip) && ip !== "unknown" && !/^(10\.|127\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|::1$|fc|fd|fe80)/i.test(ip);

async function lookupPlace(ip: string): Promise<{ city: string; region: string; country: string }> {
  const template = process.env.GEOIP_LOOKUP_URL;
  const none = { city: "", region: "", country: "" };
  if (!template || !isPublicIp(ip)) return none;
  try {
    const res = await fetch(template.replace("{ip}", encodeURIComponent(ip)), { signal: AbortSignal.timeout(2500), headers: { Accept: "application/json" } });
    if (!res.ok) return none;
    const j = (await res.json()) as Record<string, unknown>;
    const pick = (...keys: string[]) => keys.map((k) => j[k]).find((v) => typeof v === "string" && v) as string | undefined;
    return {
      city: text(pick("city"), 100),
      region: text(pick("region", "region_name", "regionName", "state"), 100),
      country: text(pick("country_code", "countryCode", "country"), 100),
    };
  } catch {
    return none;
  }
}

function device(ua: string) {
  const mobile = /Mobi|iPhone|Android.+Mobile/i.test(ua);
  const tablet = /iPad|Tablet|Android(?!.*Mobile)/i.test(ua);
  const browser = /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Other";
  const os = /Windows/.test(ua) ? "Windows" : /Android/.test(ua) ? "Android" : /iPhone|iPad|iOS/.test(ua) ? "iOS" : /Mac OS X|Macintosh/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Other";
  return { device: tablet ? "tablet" : mobile ? "mobile" : "desktop", browser, os };
}

/** The campaign tags on the page's address, if it was reached from a tagged link. */
function campaign(page: string) {
  try {
    const q = new URL(page, "https://x.invalid").searchParams;
    return { utmSource: text(q.get("utm_source"), 100), utmMedium: text(q.get("utm_medium"), 100), utmCampaign: text(q.get("utm_campaign"), 100) };
  } catch {
    return { utmSource: "", utmMedium: "", utmCampaign: "" };
  }
}

export async function visitMeta(req: Request, body: Record<string, unknown>): Promise<VisitMeta> {
  const ip = clientIp(req);
  const fromHost = {
    city: header(req, "x-vercel-ip-city") || header(req, "cf-ipcity"),
    region: header(req, "x-vercel-ip-country-region") || header(req, "cf-region-code") || header(req, "cf-region"),
    country: header(req, "x-vercel-ip-country") || header(req, "cf-ipcountry"),
  };
  const place = fromHost.city || fromHost.country ? fromHost : await lookupPlace(ip);
  const page = text(body.page, 300);
  return {
    page,
    referrer: text(body.referrer, 300),
    language: text(body.language, 35) || text(req.headers.get("accept-language")?.split(",")[0], 35),
    timezone: text(body.timezone, 60),
    ...place,
    ...device(req.headers.get("user-agent") ?? ""),
    ...campaign(page),
  };
}
