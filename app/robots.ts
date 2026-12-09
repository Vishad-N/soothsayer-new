import type { MetadataRoute } from "next";

const SITE = "https://www.soothsayeranalytics.ai";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/api/internal/lead-export"] }],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
