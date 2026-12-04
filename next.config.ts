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

/** Two pages that are not built here yet are served from the .com site, at the same address. */
const COM_PAGES = [
  { source: "/case-studies", destination: "https://soothsayeranalytics.com/case-studies" },
  { source: "/contact", destination: "https://soothsayeranalytics.com/contact-us" },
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
  async rewrites() {
    return COM_PAGES;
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
      ...[...SERVICE_REDIRECTS, ...WEBINAR_REDIRECTS].map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      // The About page is not built here yet; send visitors to the live one rather than to a 404.
      { source: "/about", destination: "https://soothsayeranalytics.com/about-us", permanent: false },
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
