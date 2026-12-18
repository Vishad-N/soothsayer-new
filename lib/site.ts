/**
 * The one public address of the site. Everything that needs the domain (canonical links, the
 * sitemap, robots.txt, structured data) reads it from here. next.config.ts keeps its own copy for
 * the redirects, because it must not import files: change both together.
 * www.soothsayeranalytics.com redirects to it, and so does .ai once REDIRECT_AI_TO_COM=1 (see next.config.ts).
 */
export const SITE = "https://soothsayeranalytics.com";
export const SITE_HOST = "soothsayeranalytics.com";
