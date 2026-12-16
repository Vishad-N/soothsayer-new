import { join } from "node:path";
import { open, type CityResponse, type Reader } from "maxmind";
import { clientIp, text } from "./form-guard";

/**
 * What is recorded with a form submission besides what the visitor typed: their IP address, the city,
 * region and country it points to, the page, how they reached it and the kind of device.
 *
 * The place comes from the host's own location headers where it sets them (Vercel, Cloudflare). On a
 * host that sets none, such as SiteGround, it is looked up in the GeoLite2 City database that
 * scripts/fetch-geoip.mjs downloads at build time, so the address is not sent to anyone. Failing
 * that, GEOIP_LOOKUP_URL can name a lookup service, with {ip} where the address goes.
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

/**
 * The address to record. Behind a proxy the connection's own address is the proxy's, so this takes
 * the first public one the proxy headers name.
 */
function visitorIp(req: Request) {
  const named = [req.headers.get("x-real-ip"), ...(req.headers.get("x-forwarded-for")?.split(",") ?? [])]
    .map((v) => (v ?? "").trim().replace(/^::ffff:/i, "").replace(/^(\d+\.\d+\.\d+\.\d+):\d+$/, "$1"))
    .filter(Boolean);
  const ip = named.find(isPublicIp) ?? named[0] ?? clientIp(req);
  return ip === "unknown" ? "" : ip.slice(0, 64);
}

let database: Promise<Reader<CityResponse> | null> | undefined;
const openDatabase = () =>
  (database ??= open<CityResponse>(process.env.GEOIP_DB_PATH || join(process.cwd(), ".geoip", "GeoLite2-City.mmdb")).catch(() => null));

async function lookupPlace(ip: string): Promise<{ city: string; region: string; country: string }> {
  const template = process.env.GEOIP_LOOKUP_URL;
  const none = { city: "", region: "", country: "" };
  if (!isPublicIp(ip)) return none;
  try {
    const found = (await openDatabase())?.get(ip);
    if (found) {
      return {
        city: found.city?.names.en ?? "",
        region: found.subdivisions?.[0]?.names.en ?? "",
        country: found.country?.names.en ?? "",
      };
    }
  } catch {
    /* not an address the database can read */
  }
  if (!template) return none;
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
  const ip = visitorIp(req);
  const fromHost = {
    city: header(req, "x-vercel-ip-city") || header(req, "cf-ipcity"),
    region: header(req, "x-vercel-ip-country-region") || header(req, "cf-region-code") || header(req, "cf-region"),
    country: header(req, "x-vercel-ip-country") || header(req, "cf-ipcountry"),
  };
  const place = fromHost.city || fromHost.country ? fromHost : await lookupPlace(ip);
  const page = text(body.page, 300);
  return {
    ip,
    page,
    referrer: text(body.referrer, 300),
    language: text(body.language, 35) || text(req.headers.get("accept-language")?.split(",")[0], 35),
    timezone: text(body.timezone, 60),
    ...place,
    ...device(req.headers.get("user-agent") ?? ""),
    ...campaign(page),
  };
}
