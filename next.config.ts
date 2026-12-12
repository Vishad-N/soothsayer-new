import type { NextConfig } from "next";

/** 301s for the pages the Services section replaces (Services pages content, 11-25-2026). */
const SERVICE_REDIRECTS: [string, string][] = [
  ["/data-science-consulting", "/services"],
  ["/strategy-blueprint", "/services/ai-strategy-roadmap"],
  ["/digital-competency", "/services/ai-enablement"],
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
      ...["/images/:path*", "/favicon/:path*"].map((source) => ({ source, headers: [{ key: "Cache-Control", value }] })),
    ];
  },
  async redirects() {
    return [
      // one address for the site: the bare domain goes to www
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "soothsayeranalytics.ai" }],
        destination: "https://www.soothsayeranalytics.ai/:path*",
        permanent: true,
      },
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
