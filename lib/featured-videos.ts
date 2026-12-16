/*
 * The four videos shown with thumbnails in "AI in Action" on the home page and on /resources
 * (rule in AGENTS.md). They are the client's, in the client's order. Title, file and thumbnail are
 * read from the /videos library, so each is kept in one place.
 */
import { pageAt } from "@/lib/content/pages";
import { LINKS } from "@/data/links";
import { videoUrl } from "@/lib/video";

const PICKED = [
  "GenAI Agent to Automate Insurance Claim Processing | AuGENT",
  "Asset Health Intelligence Predictive Maintenance for Industrial",
  "Industrial Grid Stabilization",
  "AI Driven Multivariate Revenue Forecasting for a Very Large Fiberglass Composites Manufacturer",
];

type Entry = { title: string; file?: string; thumb?: { src: string } };
type Tab = { label: string; videos: Entry[] };

export type FeaturedVideo = { title: string; meta: string; image?: string; video: string; href: string };

export function featuredVideos(): FeaturedVideo[] {
  const tabs = (pageAt("/videos")?.sections as unknown as { tabs?: Tab[] }[] | undefined)?.find((s) => s.tabs)?.tabs ?? [];
  return PICKED.flatMap((title) => {
    for (const tab of tabs) {
      const v = tab.videos.find((x) => x.title === title && x.file);
      if (v?.file) return [{ title, meta: tab.label, image: v.thumb?.src, video: videoUrl(v.file), href: LINKS.videos }];
    }
    return [];
  });
}
