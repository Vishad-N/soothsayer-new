/**
 * Follows every link on the running site.
 *
 *     node scripts/check-links.mjs http://localhost:3000
 *
 * Fails on an internal link that does not end at a working page, an #anchor with no matching id,
 * a link to the old sites, a link to a page in data/hidden-pages.json, or a page in the sitemap without exactly one h1, a title and its own
 * canonical address.
 */
import { readFileSync } from "node:fs";

const HIDDEN = new Set(JSON.parse(readFileSync(new URL("../data/hidden-pages.json", import.meta.url), "utf8")));
const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/+$/, "");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));

const pages = new Map();
const links = [];
const fails = [];
const queue = ["/", ...listed];

while (queue.length) {
  const path = queue.pop();
  if (pages.has(path)) continue;
  const res = await fetch(BASE + path);
  const page = { status: res.status, ids: new Set() };
  pages.set(path, page);
  if (!(res.headers.get("content-type") || "").includes("text/html")) continue;
  const html = (await res.text()).replace(/<script[\s\S]*?<\/script>/g, "");
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) page.ids.add(decode(m[1]));
  for (const m of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const href = decode(m[1]);
    if (/^https?:\/\/(www\.)?soothsayeranalytics\.(com|ai)/i.test(href)) fails.push(`${path} links to the old site: ${href}`);
    if (!/^[/#]/.test(href) || href.startsWith("//")) continue;
    const url = new URL(href, BASE + path);
    if (HIDDEN.has(url.pathname) && !HIDDEN.has(path)) fails.push(`${path} links to a hidden page: ${url.pathname}`);
    links.push({ from: path, to: url.pathname, hash: decodeURIComponent(url.hash.slice(1)) });
    queue.push(url.pathname);
  }
  if (!listed.has(path)) continue;
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fails.push(`${path} has ${h1} h1 headings`);
  if (!/<title>[^<]+<\/title>/.test(html)) fails.push(`${path} has no title`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const own = canonical && new URL(canonical).pathname;
  if (own !== path) fails.push(`${path} has canonical ${canonical ?? "(none)"}`);
}

for (const path of listed) if (pages.get(path).status !== 200) fails.push(`${path} is in the sitemap but answers ${pages.get(path).status}`);
for (const { from, to, hash } of links) {
  const page = pages.get(to);
  if (page.status !== 200) fails.push(`${from} links to ${to}, which answers ${page.status}`);
  else if (hash && !page.ids.has(hash)) fails.push(`${from} links to ${to}#${hash}, which does not exist`);
}

const unique = [...new Set(fails)];
console.log(`${pages.size} pages, ${links.length} links, ${listed.size} in the sitemap | failures: ${unique.length}`);
for (const f of unique.slice(0, 60)) console.log("  FAIL", f);
process.exit(unique.length ? 1 : 0);
