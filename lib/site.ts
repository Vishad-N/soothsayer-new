/**
 * The one public address of the site. Everything that needs the domain (canonical links, the
 * sitemap, robots.txt, structured data, redirects) reads it from here.
 * The .com domain and every www host redirect to it (see next.config.ts).
 */
export const SITE = "https://soothsayeranalytics.ai";
export const SITE_HOST = "soothsayeranalytics.ai";
/** Hosts that only redirect to SITE. */
export const REDIRECTED_HOSTS = ["www.soothsayeranalytics.ai", "soothsayeranalytics.com", "www.soothsayeranalytics.com"];
