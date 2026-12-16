import { featuredVideos } from "@/lib/featured-videos";
import { PODCASTS } from "@/data/content";
import { ytThumb } from "@/data/images";
import { LINKS } from "@/data/links";
import { featuredCases } from "@/lib/featured-cases";
import { ActionRail, type ActionItem } from "./ActionRail";

/**
 * "AI in Action": case studies, podcasts, shorts and demos in one mixed rail.
 */
/** The four case studies are picked in lib/featured-cases.ts, shared with /resources. */
async function caseItems(): Promise<ActionItem[]> {
  return (await featuredCases()).map((c) => ({ id: c.slug, kind: "case", title: c.title, meta: c.meta, image: c.image, focus: c.focus, href: c.href }));
}

/** The four videos are picked in lib/featured-videos.ts, shared with /resources. */
const demos = (): ActionItem[] => featuredVideos().map((v) => ({ id: v.title, kind: "demo", title: v.title, meta: v.meta, image: v.image, video: v.video }));

const podcasts: ActionItem[] = PODCASTS.episodes.map((e) => ({
  id: e.id, kind: "podcast", title: e.title, meta: `${e.guest} · ${e.role}`, image: ytThumb(e.id), youtube: e.id,
}));

/** The four shorts the client picked for the home page (all of theirs are on /videos). Each card opens the short on YouTube. */
const SHORTS: [id: string, title: string][] = [
  ["s_Dg4dBiDUc", "QnA 2/6 | Architecting AI at Scale"],
  ["pGPqmyq3-7M", "QnA 4/6 | Agentic AI Demystified for leaders"],
  ["i2iio53BFe4", "QnA 5/6 | Architecting AI at Scale"],
  ["ZrkaxSRQ-bg", "How much value can AI create without organizational change?"],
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
      items={interleave(await caseItems(), podcasts, shorts, demos())}
      sources={{
        case: LINKS.caseStudies,
        podcast: LINKS.podcasts,
        webinar: `${LINKS.videos}?tab=shorts`,
        demo: LINKS.videos,
      }}
    />
  );
}
