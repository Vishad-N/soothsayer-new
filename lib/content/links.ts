/** One rule for every link that comes from old or edited content. */
import { isHidden } from "@/lib/hidden";

/** Pages that do not exist, so their links are dropped and only the words are kept. */
const DEAD = new Set(["/events", "/text-analaytics-nlp", "/case-studies-data", "/contact-data"]);
const OWN = /^(www\.)?soothsayeranalytics\.com$/i;

/** Old addresses that now live elsewhere. Links in content go straight to the new address. */
export const MOVED: readonly (readonly [from: string, to: string])[] = [
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
  ["/bespoke-a-i-solutions", "/bespoke-ai"],
  ["/augent-guided-evolution-of-neural-transformation", "/solutions/augent"],
  ["/augent", "/solutions/augent"],
  ["/manufacturing-and-automotive", "/industries/manufacturing"],
  ["/specialized-consulting-retail", "/industries/retail"],
  ["/insurance", "/industries/insurance"],
  ["/specialized-consulting-energy", "/industries/energy"],
  ["/specialized-consulting-utilities", "/industries/energy"],
  ["/specialized-consulting-healthcare", "/industries/healthcare"],
  ["/industries/supply-chain-retail", "/industries/retail"],
  ["/data-science-consulting", "/services"],
  ["/strategy-blueprint", "/services/ai-strategy-roadmap"],
  ["/research-and-development", "/services/applied-ai-research"],
  ["/digital-competency", "/services/ai-enablement"],
  ["/corporate-training", "/services/ai-enablement"],
  ["/artificial-intelligence-deep-learning-accelerated-certificate-course", "/services/ai-enablement"],
  ["/education-certification-advanced-certification-program", "/services/ai-enablement"],
  ["/blockchain-for-cxos-workshop", "/services/ai-enablement"],
  ["/leadership-seminar-internet-of-things-iot", "/services/ai-enablement"],
  ["/case-studies/enterprise-chatgpt-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors", "/case-studies/enterprise-chat-gpt-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors"],
  ["/case-studies/fine-tuned-llm-based-information-extractor-for-fintech-company", "/case-studies/fine-tuned-llm-based-information-extractor-for-fin-tech-company"],
];

/**
 * Returns the address to use, or null when the link has to go (dead, unsafe or hidden).
 * Links to the old domain become paths on this site. Only web, mail and phone links survive.
 */
export function cleanHref(raw: string | undefined | null): string | null {
  const href = (raw ?? "").trim();
  if (!href || href === "#" || /<|%3C/i.test(href)) return null;
  if (/^(mailto|tel):/i.test(href)) return href;
  if (href.startsWith("#")) return null;
  /* anything with another scheme, such as javascript: or data:, is refused */
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) && !/^https?:/i.test(href)) return null;
  let url: URL;
  try {
    url = new URL(href, "https://soothsayeranalytics.com/");
  } catch {
    return null;
  }
  if (!OWN.test(url.hostname)) return /^https?:/i.test(href) || href.startsWith("//") ? url.href : null;
  let path = url.pathname.replace(/\/{2,}/g, "/");
  if (path.length > 1) path = path.replace(/\/+$/, "").replace(/(%20)+$/, "");
  if (DEAD.has(path)) return null;
  path = path.replace(/^\/index\.php(?=\/|$)/, "") || "/";
  path = MOVED.find(([from]) => from === path)?.[1] ?? path;
  return isHidden(path) ? null : path + url.search + url.hash;
}

export function youTubeId(address: string): string | null {
  const m = address.match(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?(?:[^#]*&)?v=)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
