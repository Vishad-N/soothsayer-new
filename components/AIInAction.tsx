import { VIDEO_PATH, videoUrl } from "@/lib/video";
import { PODCASTS } from "@/data/content";
import { ytThumb } from "@/data/images";
import { LINKS } from "@/data/links";
import { getCaseStudyList } from "@/lib/content";
import { INDUSTRIES, caseHref } from "@/lib/data";
import { ActionRail, type ActionItem } from "./ActionRail";

/**
 * "AI in Action": case studies, podcasts, shorts and demos in one mixed rail.
 */
const CASE_IMG = "/images/cdn/";

/*
 * CASE STUDIES (rule in AGENTS.md): the four below are in the client's order. A study added to
 * content/caseStudies.json with an `order` above PICKED_UP_TO goes first by itself; the rail shows four.
 */
const PICKED_UP_TO = 57;

const picked: ActionItem[] = [
  { slug: "ai-driven-demand-and-price-prediction-for-raw-materials-for-a-global-chemical-manufacturer", image: "66aa7e81f3ac15116bd70976_Revolutionizing-procurement.webp", title: "Demand and Price Prediction for Raw Materials", meta: "Global chemical manufacturer" },
  { slug: "ship-from-store-optimization-for-a-leading-retailer", image: "66aa7defb9d23aaf95a1c990_Avoiding-Major-Investment.webp", title: "Ship from Store Optimization", meta: "Leading retailer" },
  { slug: "ai-based-inventory-optimization-for-an-animal-health-distribution-company", image: "66aa7e961feab1726b5756fa_AI-Driven-Optimization-Saves.webp", title: "AI Based Inventory Optimization", meta: "Animal health distribution company" },
  { slug: "mro-spare-parts-deduplication-for-a-multinational-chemical-manufacturer", image: "66aa7f45e21597998eb58d6c_Approvel-how-our-model-saves.webp", title: "MRO Spare Parts Deduplication", meta: "Multinational chemical manufacturer" },
].map((c) => ({ id: c.slug, kind: "case", title: c.title, meta: c.meta, image: `${CASE_IMG}${c.image}`, href: caseHref(c.slug) }));

/** Studies added since the four were picked, newest first, then the four. */
async function caseItems(): Promise<ActionItem[]> {
  const added = (await getCaseStudyList())
    .filter((c) => c.order > PICKED_UP_TO)
    .sort((a, b) => b.order - a.order)
    .map((c): ActionItem => ({ id: c.slug, kind: "case", title: c.listTitle, meta: INDUSTRIES[c.industry].name, image: c.cover?.src, href: caseHref(c.slug) }));
  return [...added, ...picked];
}

const demos: ActionItem[] = [
  { id: "augent", image: "/images/videos/augent.webp", title: "Procurement with AuGENT", meta: "Product demo", video: videoUrl(`${VIDEO_PATH}augent/Procurement-AuGENT.mp4`) },
  { id: "demand", image: "/images/videos/demand.webp", title: "Demand and Price Prediction Using Artificial Intelligence", meta: "Solution demo", video: videoUrl(`${VIDEO_PATH}Demand%20and%20Price%20Prediction%20Using%20Artificial%20Intelligence_1080p.mp4`) },
  { id: "savings", image: "/images/videos/savings.webp", title: "Digitally Enabled Savings Tracker for Procurement", meta: "Solution demo", video: videoUrl(`${VIDEO_PATH}Digitally%20Enabled%20Savings%20Tracker%20for%20Procurement_1080p.mp4`) },
  { id: "mro", image: "/images/videos/mro.webp", title: "MRO Spare Parts Deduplication via AI & Natural Language Processing", meta: "Solution demo", video: videoUrl(`${VIDEO_PATH}MRO%20Spare%20Parts%20Deduplication%20via%20AI%20&%20Natural%20Language%20Processing.mp4`) },
].map((d) => ({ ...d, kind: "demo" }));

const podcasts: ActionItem[] = PODCASTS.episodes.map((e) => ({
  id: e.id, kind: "podcast", title: e.title, meta: `${e.guest} · ${e.role}`, image: ytThumb(e.id), youtube: e.id,
}));

/** The channel's own shorts: each card opens the short on YouTube, with no preview in the card. */
const SHORTS: [id: string, title: string][] = [
  ["T1T72anllTw", "Data Management: Key to AI Success"],
  ["35lr6og-mFs", "AI Magic: Transforming Data Science Productivity!"],
  ["KoBXnqSX1_U", "Overcoming Latency: Industrial IoT in Manufacturing"],
  ["HN6PA_wzPC0", "What is the most exciting development in the Global AI Landscape"],
];
const shorts: ActionItem[] = SHORTS.map(([id, title]) => ({
  id, kind: "webinar", title, meta: "Short on YouTube", image: ytThumb(id), href: `https://www.youtube.com/shorts/${id}`,
}));

/** One of each in turn, so the first screenful already shows the mix. */
function interleave(...lists: ActionItem[][]) {
  const out: ActionItem[] = [];
  for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) {
    for (const l of lists) if (l[i]) out.push(l[i]);
  }
  return out;
}

export async function AIInAction() {
  return (
    <ActionRail
      title={PODCASTS.title}
      body={PODCASTS.body}
      items={interleave(await caseItems(), podcasts, shorts, demos)}
      sources={{
        case: LINKS.caseStudies,
        podcast: LINKS.podcasts,
        webinar: `${LINKS.youtube}/shorts`,
        demo: LINKS.videos,
      }}
    />
  );
}
