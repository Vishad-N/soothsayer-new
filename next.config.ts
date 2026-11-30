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

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...[...SERVICE_REDIRECTS, ...WEBINAR_REDIRECTS].map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      // The About page is not built here yet; send visitors to the live one rather than to a 404.
      { source: "/about", destination: "https://soothsayeranalytics.com/about-us", permanent: false },
    ];
  },
  images: {
    // Brand imagery is served from the client's existing CDNs, so nothing has
    // to be copied into /public. Add a host here before using a new one.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.prod.website-files.com" },
      { protocol: "https", hostname: "soothsayeranalytics.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
