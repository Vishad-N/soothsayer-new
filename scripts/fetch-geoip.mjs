/**
 * Downloads MaxMind's GeoLite2 City database into .geoip/ before a build, so form submissions can be
 * given a city from the visitor's IP address (lib/visitor-meta.ts).
 *
 * Needs MAXMIND_ACCOUNT_ID and MAXMIND_LICENSE_KEY from a free MaxMind account, set in the host's
 * environment variables. Without them, or if the download fails, the build carries on and
 * submissions are recorded with the IP address alone. The database is not committed: its licence
 * does not allow republishing it, and it has to be refreshed at least every 30 days.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const { MAXMIND_ACCOUNT_ID: account, MAXMIND_LICENSE_KEY: key } = process.env;
const dir = ".geoip";
const target = join(dir, "GeoLite2-City.mmdb");
const fresh = existsSync(target) && Date.now() - statSync(target).mtimeMs < 7 * 86_400_000;

if (!account || !key) {
  console.log("[geoip] MAXMIND_ACCOUNT_ID / MAXMIND_LICENSE_KEY not set: forms will record the IP without a city");
} else if (!fresh) {
  const work = join(dir, "download");
  try {
    mkdirSync(work, { recursive: true });
    const res = await fetch("https://download.maxmind.com/geoip/databases/GeoLite2-City/download?suffix=tar.gz", {
      headers: { Authorization: `Basic ${Buffer.from(`${account}:${key}`).toString("base64")}` },
      signal: AbortSignal.timeout(120_000),
    });
    if (!res.ok) throw new Error(`MaxMind answered ${res.status}`);
    writeFileSync(join(work, "db.tar.gz"), Buffer.from(await res.arrayBuffer()));
    execFileSync("tar", ["-xzf", "db.tar.gz"], { cwd: work });
    const found = readdirSync(work, { recursive: true }).find((f) => String(f).endsWith("GeoLite2-City.mmdb"));
    if (!found) throw new Error("the archive has no GeoLite2-City.mmdb");
    renameSync(join(work, String(found)), target);
    console.log("[geoip] database ready");
  } catch (error) {
    console.warn("[geoip] could not get the database; building without it:", error instanceof Error ? error.message : error);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
