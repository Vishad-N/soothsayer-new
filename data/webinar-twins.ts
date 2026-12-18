/**
 * Sessions that also have their older page at the root of the site. Both addresses keep working,
 * but the /webinars/ page is the one search engines should index: the root page names it as its
 * canonical and is left out of the sitemap.
 */
export const WEBINAR_TWINS: Record<string, string> = {
  "/agentic-ai-and-the-future-of-continuous-cyber-defense": "/webinars/agentic-ai-and-the-future-of-continuous-cyber-defense",
  "/agentic-ai-demystified-for-leaders": "/webinars/agentic-ai-demystified-for-leaders",
  "/ai-driven-digital-transformation-in-manufacturing-webinar": "/webinars/ai-driven-digital-transformation-in-manufacturing",
  "/ai-forecasting-that-businesses-actually-act-on": "/webinars/ai-forecasting-that-businesses-actually-act-on",
  "/ai-in-procurement": "/webinars/ai-in-procurement",
  "/architecting-ai-at-scale": "/webinars/architecting-ai-at-scale",
  "/building-digital-competency-webinar": "/webinars/building-digital-competency",
  "/how-to-make-ai-transformation-work": "/webinars/how-to-make-ai-transformation-work",
  "/too-many-ai-tools-too-little-return": "/webinars/too-many-ai-tools-too-little-return",
  "/trustworthy-ai-by-design": "/webinars/trustworthy-ai-by-design",
  "/why-ai-projects-fail-and-what-to-do-about-it": "/webinars/why-ai-projects-fail-and-what-to-do-about-it",
};
