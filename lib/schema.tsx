/**
 * Structured data (schema.org JSON-LD) for search engines and AI search. Everything here is built
 * from what the pages already say or show; nothing is made up to fill a field.
 */
import type { PageSection, VideoItem } from "./content/page-types";
import type { ArticleDoc, CaseStudyDoc, JobDoc } from "./content/types";
import { SITE } from "./site";
import { videoUrl } from "./video";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Search engines are given "AI" where an older title says "Data Science"; the page itself keeps its wording. */
const asAI = (text: string) => text.replace(/\ba data science/gi, "an AI").replace(/data science/gi, "AI");

const context = "https://schema.org";
const absolute = (url: string) => new URL(url, SITE).href;
const ORG_ID = `${SITE}/#organization`;
/** The company, by reference: it is described once, in the root layout. */
const company = { "@type": "Organization", "@id": ORG_ID, name: "Soothsayer Analytics", url: SITE };
const publisher = { ...company, logo: { "@type": "ImageObject", url: absolute("/images/site/soothsayer-logo-480.webp") } };

export const organizationLd = {
  "@context": context,
  ...publisher,
  alternateName: "Soothsayer",
  description: "Bespoke AI solutions that turn complex challenges into better business decisions. Strategy, generative and agentic AI, LLMOps, and responsible AI governance.",
  foundingDate: "2014",
  address: { "@type": "PostalAddress", streetAddress: "20361 Middlebelt Rd", addressLocality: "Livonia", addressRegion: "MI", postalCode: "48152", addressCountry: "US" },
  email: "info@soothsayeranalytics.com",
  telephone: "844-44-76684",
  sameAs: [
    "https://www.facebook.com/SoothsayerAnalytics",
    "https://www.instagram.com/soothsayeranalytics",
    "https://twitter.com/RealDataScience",
    "https://www.linkedin.com/company/soothsayer-analytics/",
    "https://www.youtube.com/@SoothsayerAnalytics",
  ],
};

export const websiteLd = {
  "@context": context,
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "Soothsayer Analytics",
  url: SITE,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

export function articleLd(type: "BlogPosting" | "NewsArticle", base: string, article: ArticleDoc) {
  const url = absolute(`${base}/${article.slug}`);
  const description = article.seoDescription || article.excerpt;
  return {
    "@context": context,
    "@type": type,
    headline: asAI(article.title),
    url,
    mainEntityOfPage: url,
    ...(description ? { description: asAI(description) } : {}),
    ...(article.cover ? { image: absolute(article.cover.src) } : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    author: article.author ? { "@type": "Person", name: article.author } : company,
    publisher,
  };
}

/** Where each location in content/jobs.json is, for job listings. A place not listed here gets no markup. */
const JOB_PLACES: Record<string, object> = {
  "Livonia, Michigan": { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Livonia", addressRegion: "MI", addressCountry: "US" } } },
  Hyderabad: { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" } } },
  India: { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "IN" } } },
  "India (Remote)": { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "India" } },
  "Abu Dhabi, UAE": { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Abu Dhabi", addressCountry: "AE" } } },
};

/** Google's job listings need a real posting date, so this is null until the job has one. */
export function jobPostingLd(job: JobDoc) {
  const place = JOB_PLACES[job.location];
  if (!job.isOpen || !job.datePosted || !place) return null;
  const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const description = (job.body as { children?: { text?: string }[] }[])
    .map((block) => (block.children ?? []).map((span) => span.text ?? "").join("").trim())
    .filter(Boolean)
    .map((text) => `<p>${escape(text)}</p>`)
    .join("");
  if (!description) return null;
  const type = /intern/i.test(job.workType) ? "INTERN" : /part/i.test(job.workType) ? ["FULL_TIME", "PART_TIME"] : "FULL_TIME";
  return {
    "@context": context,
    "@type": "JobPosting",
    title: job.title,
    description,
    url: absolute(`/careers/${job.slug}`),
    datePosted: job.datePosted,
    ...(job.validThrough ? { validThrough: job.validThrough } : {}),
    employmentType: type,
    hiringOrganization: publisher,
    directApply: true,
    ...place,
  };
}

export function caseStudyLd(study: CaseStudyDoc, industry: string) {
  const url = absolute(`/case-studies/${study.slug}`);
  return {
    "@context": context,
    "@type": "Article",
    headline: study.title,
    url,
    mainEntityOfPage: url,
    ...(study.seoDescription || study.summary ? { description: study.seoDescription || study.summary } : {}),
    articleSection: "Case studies",
    about: industry,
    ...(study.cover ? { image: absolute(study.cover.src) } : {}),
    ...(study.publishedAt ? { datePublished: study.publishedAt } : {}),
    author: company,
    publisher,
  };
}

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** "December 20, 2024" as 2024-12-20, without going through a time zone. */
function isoDate(text: string) {
  const [, month, day, year] = text.match(/^([a-z]+) (\d{1,2}), (\d{4})$/i) ?? [];
  const m = month ? MONTHS.indexOf(month.toLowerCase()) + 1 : 0;
  return m ? `${year}-${String(m).padStart(2, "0")}-${day.padStart(2, "0")}` : null;
}

function videoLd(video: VideoItem) {
  const uploadDate = isoDate(video.date);
  if (video.kind === "link" || !uploadDate) return null;
  const thumbnail = video.thumb?.src ?? (video.kind === "youtube" ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` : null);
  if (!thumbnail) return null;
  return {
    "@type": "VideoObject",
    name: asAI(video.title),
    description: asAI(video.title),
    uploadDate,
    thumbnailUrl: absolute(thumbnail),
    ...(video.kind === "youtube"
      ? { embedUrl: `https://www.youtube.com/embed/${video.id}` }
      : { contentUrl: videoUrl(video.file) }),
    publisher: { "@id": ORG_ID },
  };
}

/** The videos that have both a date and a picture, which search engines require of a video. */
export function videoListLd(tabs: Extract<PageSection, { type: "tabs" }>["tabs"]) {
  const videos = tabs.flatMap((t) => t.videos).map(videoLd).filter((v) => v !== null);
  return {
    "@context": context,
    "@type": "ItemList",
    name: "Videos",
    url: absolute("/videos"),
    itemListElement: videos.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
  };
}

export function productLd(name: string, description: string, path: string) {
  return {
    "@context": context,
    "@type": "SoftwareApplication",
    name,
    description,
    url: absolute(path),
    applicationCategory: "BusinessApplication",
    publisher,
  };
}

export function teamLd(team: readonly { name: string; role: string }[]) {
  return {
    "@context": context,
    "@graph": team.map((m) => ({ "@type": "Person", name: m.name, ...(/data science/i.test(m.role) ? {} : { jobTitle: m.role }), worksFor: { "@id": ORG_ID } })),
  };
}
