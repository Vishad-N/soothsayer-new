import type { NextConfig } from "next";

/*
 * Do not import anything here except types. An import makes Next compile the imported file with SWC's
 * transformSync, which crashes on SiteGround and stops the deploy. These two repeat lib/site.ts.
 */
const SITE = "https://soothsayeranalytics.com";
/**
 * Where each other host is sent. .ai keeps serving the site until REDIRECT_AI_TO_COM=1 is set for the
 * build: turn that on only after .com shows this site over HTTPS, or .ai visitors land on whatever
 * .com is serving, and browsers remember a permanent redirect.
 */
const AI_TARGET = process.env.REDIRECT_AI_TO_COM === "1" ? SITE : "https://soothsayeranalytics.ai";
const HOST_REDIRECTS: [string, string][] = [
  ["www.soothsayeranalytics.com", SITE],
  ["www.soothsayeranalytics.ai", AI_TARGET],
  ...(AI_TARGET === SITE ? [["soothsayeranalytics.ai", SITE] as [string, string]] : []),
];

/** 301s for the pages the Services section replaces (Services pages content, 11-25-2026). */
const SERVICE_REDIRECTS: [string, string][] = [
  ["/data-science-consulting", "/services"],
  ["/strategy-blueprint", "/services/ai-strategy-roadmap"],
  ["/corporate-training", "/services/ai-enablement"],
  ["/artificial-intelligence-deep-learning-accelerated-certificate-course", "/services/ai-enablement"],
  ["/education-certification-advanced-certification-program", "/services/ai-enablement"],
  ["/blockchain-for-cxos-workshop", "/services/ai-enablement"],
  ["/leadership-seminar-internet-of-things-iot", "/services/ai-enablement"],
  ["/research-and-development", "/services/applied-ai-research"],
  // retired service pages
  ["/services/ai-capability-building", "/services/ai-enablement"],
  ["/services/fractional-chief-ai-officer", "/services/ai-leadership"],
  // the Solutions: AuGENT document says the new page replaces this address
  ["/augent-guided-evolution-of-neural-transformation", "/solutions/augent"],
];

/** This old landing page is blank on the live site, so it goes to the recap page under /webinars. */
const WEBINAR_REDIRECTS: [string, string][] = [
  ["/responsible-ai-webinar", "/webinars/responsible-ai-webinar"],
];

/** Old addresses of pages that now live elsewhere on this site. */
const MOVED_REDIRECTS: [string, string][] = [
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
  ["/bespoke-a-i-solutions", "/bespoke-ai"],
  ["/augent", "/solutions/augent"],
  ["/manufacturing-and-automotive", "/industries/manufacturing"],
  ["/specialized-consulting-retail", "/industries/retail"],
  ["/industries/supply-chain-retail", "/industries/retail"],
  ["/insurance", "/industries/insurance"],
  ["/specialized-consulting-energy", "/industries/energy"],
  ["/specialized-consulting-utilities", "/industries/energy"],
  ["/specialized-consulting-healthcare", "/industries/healthcare"],
  // two case studies were published here under slightly different addresses
  ["/case-studies/enterprise-chatgpt-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors", "/case-studies/enterprise-chat-gpt-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors"],
  ["/case-studies/fine-tuned-llm-based-information-extractor-for-fintech-company", "/case-studies/fine-tuned-llm-based-information-extractor-for-fin-tech-company"],
];

/** Press releases on the old site were addressed by their title. */
const OLD_PRESS: [string, string][] = [
  ["Round Table Discussion With Lt. Governor Gilchrist", "round-table-discussion-with-lt-governor-gilchrist"],
  ["Soothsayer Analytics Expands To Canada", "soothsayer-analytics-expands-to-canada"],
  ["Three Unique Masters Programs Launched That Synthesize Core Engineering And Data Science", "three-unique-masters-programs-launched-that-synthesize-core-engineering-and-data-science"],
  ["Soothsayer To Expo At Mxd Event", "soothsayer-to-expo-at-mxd-event"],
  ["Deep Learning And Artificial Intelligence What Leaders And Practitioners Need To Succeed", "deep-learning-and-artificial-intelligence-what-leaders-and-practitioners-need-to-succeed"],
  ["Soothsayer To Expo At Technology In Industry Reveal Event", "soothsayer-to-expo-at-technology-in-industry-reveal-event"],
  ["Prime3sg Partners With Soothsayer Analytics To Complement Its Industry Leading Engineering Services Portfolio", "prime3sg-partners-with-soothsayer-analytics-to-complement-its-industry-leading-engineering-services-portfolio"],
  ["Soothsayer Analytics Making A Difference For Businesses And The Community", "soothsayer-analytics-making-a-difference-for-businesses-and-the-community"],
  ["Insofe And Soothsayer Analytics Announce An Advanced 6 Month Big Data Analytics Certificate Program For Us Citizens", "insofe-and-soothsayer-analytics-announce-an-advanced-6-month-big-data-analytics-certificate-program-for-us-citizens"],
  ["German delegation from the state of thuringia visits soothsayer analytics", "german-delegation-from-the-state-of-thuringia-visits-soothsayer-analytics"],
  ["Solidthinking Partners With Soothsayer Analytics To Expand Its Envision Platform", "insofe-and-soothsayer-analytics-announce-an-advanced-6-month-big-data-analytics-certificate-program-for-us-citizens"],
];

/** Closed jobs from the old site. */
const OLD_JOBS = [
  "cloud-big-data-architect", "it-developers", "data-scientist-intern", "business-development-professional-michigan",
  "business-development-executive", "business-development-professional", "technical-writer", "junior-data-scientist",
  "computer-systems-analyst", "software-developer", "business-intelligence-analyst", "junior-data-scientist-hyderabad",
  "it-openings-multiple-roles",
];

/**
 * Set BUILD_CPUS (for example 1) in the host's environment variables if a build is stopped by its
 * process limit. Left unset, Next.js chooses.
 */
const buildCpus = Number(process.env.BUILD_CPUS) || undefined;

const nextConfig: NextConfig = {
  // do not announce the framework in every response
  poweredByHeader: false,
  ...(buildCpus ? { experimental: { cpus: buildCpus } } : {}),
  async headers() {
    const value = "public, max-age=604800, stale-while-revalidate=2592000";
    // The content policy only limits framing and plugins. A script policy would have to list every
    // analytics, video and proxied .com source first.
    const security = [
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];
    return [
      { source: "/:path*", headers: security },
      // The admin pages show visitors' details: not indexed, not cached, no address passed to other sites.
      // Not "no-referrer": browsers then send "Origin: null" with the sign-in form, which is refused.
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
      ...["/images/:path*", "/favicon/:path*"].map((source) => ({ source, headers: [{ key: "Cache-Control", value }] })),
    ];
  },
  async redirects() {
    return [
      // one address for the site: https://soothsayeranalytics.com, without www.
      ...HOST_REDIRECTS.map(([value, to]) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value }],
        destination: `${to}/:path*`,
        permanent: true,
      })),
      ...OLD_PRESS.map(([title, slug]) => ({ source: `/media/${encodeURIComponent(title)}`, destination: `/media/${slug}`, statusCode: 301 })),
      // the old site's addresses often carried /index.php in front
      { source: "/index.php", destination: "/", statusCode: 301 },
      { source: "/index.php/:path*", destination: "/:path*", statusCode: 301 },
      ...OLD_JOBS.map((slug) => ({ source: `/careers/${slug}`, destination: "/careers", statusCode: 301 })),
      ...[...SERVICE_REDIRECTS, ...WEBINAR_REDIRECTS, ...MOVED_REDIRECTS].map(([source, destination]) => ({ source, destination, statusCode: 301 })),
    ];
  },
  images: {
    // Images are served from /public. YouTube thumbnails are the one remote source.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    // keep resized images for a month instead of redoing the work every few hours
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
