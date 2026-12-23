import type { MetadataRoute } from "next";
import { CAPABILITY_PAGES, capabilityHref } from "@/data/capabilities";
import { SERVICE_PAGES, serviceHref } from "@/data/services";
import { WEBINARS, webinarHref } from "@/data/webinars";
import { WEBINAR_TWINS } from "@/data/webinar-twins";
import { AGENTS_WEBINAR } from "@/data/agents-webinar";
import { BRIEF_WEBINAR } from "@/data/brief-webinar";
import sitePages from "@/data/site-pages.json";
import caseStudies from "@/content/caseStudies.json";
import blogPosts from "@/content/blogPosts.json";
import mediaArticles from "@/content/mediaArticles.json";
import jobs from "@/content/jobs.json";
import { isHidden } from "@/lib/hidden";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { SITE } from "@/lib/site";


export const dynamic = "force-static";

/** Pages that are not driven by a data file. Retired URLs (they redirect) are deliberately absent. */
const STATIC_PATHS = ["/", "/capabilities", "/services", "/solutions", "/webinars", "/philanthropy", "/procurement", "/solutions/augent", "/solutions/avantiq", "/solutions/arcfolios", "/solutions/soothmarket", "/solutions/prismai", "/solutions/soothcrm", "/responsible-ai", "/soothgpt", "/uae/procurement", "/uae/soothgpt"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>([
    ...STATIC_PATHS,
    // the guide, session and /uae pages rendered from data/site-pages.json
    ...Object.keys(sitePages).map((k) => `/${k}`),
    ...CAPABILITY_PAGES.map((p) => capabilityHref(p.slug)),
    ...SERVICE_PAGES.map((p) => serviceHref(p.slug)),
    ...WEBINARS.map((w) => webinarHref(w.slug)),
    AGENTS_WEBINAR.href,
    BRIEF_WEBINAR.href,
    "/case-studies",
    ...caseStudies.map((c) => `/case-studies/${c.slug}`),
    "/blog",
    ...blogPosts.map((a) => `/blog/${a.slug}`),
    "/media",
    ...mediaArticles.map((a) => `/media/${a.slug}`),
    "/videos", "/podcasts", "/privacy-policy", "/terms-conditions", "/employee-referral-program",
    "/resources", "/about", "/contact", "/careers",
    ...jobs.filter((j) => j.isOpen).map((j) => `/careers/${j.slug}`),
    "/industries",
    ...INDUSTRY_PAGES.map((i) => i.href),
    "/bespoke-ai", "/solutions/esg-analytics",
    "/generative-ai", "/pattern-recognition", "/predictive-analytics", "/optimization", "/unstructured-data",
    "/text-analytics-nlp", "/computer-vision", "/iot-big-data",
    "/gen-ai-for-business-transformation", "/multilingual-virtual-assistant",
  ]);
  // only articles carry a real date; a made-up one is worse than none
  const dated = new Map<string, string>([
    ...blogPosts.map((a) => [`/blog/${a.slug}`, a.publishedAt] as const),
    ...mediaArticles.map((a) => [`/media/${a.slug}`, a.publishedAt] as const),
  ]);
  return [...paths]
    .filter((p) => !isHidden(p) && !(p in WEBINAR_TWINS))
    .sort()
    .map((p) => ({ url: `${SITE}${p === "/" ? "" : p}`, ...(dated.get(p) ? { lastModified: dated.get(p) } : {}) }));
}
