import type { NextConfig } from "next";

/** 301s for the pages the Services section replaces (Services pages content, 11-25-2026). */
const SERVICE_REDIRECTS: [string, string][] = [
  ["/data-science-consulting", "/services"],
  ["/strategy-blueprint", "/services/ai-strategy-roadmap"],
  ["/corporate-training", "/services/ai-capability-building"],
  ["/artificial-intelligence-deep-learning-accelerated-certificate-course", "/services/ai-capability-building"],
  ["/education-certification-advanced-certification-program", "/services/ai-capability-building"],
  ["/blockchain-for-cxos-workshop", "/services/ai-capability-building"],
  ["/leadership-seminar-internet-of-things-iot", "/services/ai-capability-building"],
  ["/research-and-development", "/services/applied-ai-research"],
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
  },
};

export default nextConfig;
