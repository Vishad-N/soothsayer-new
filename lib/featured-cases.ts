/*
 * The four case studies shown with thumbnails in "AI in Action" on the home page and on /resources
 * (rule in AGENTS.md). They are the client's, in the client's order. A study added to
 * content/caseStudies.json with an `order` above PICKED_UP_TO goes first by itself; both places show four.
 */
import { getCaseStudyList } from "@/lib/content";
import { INDUSTRIES, caseHref } from "@/lib/data";

const PICKED_UP_TO = 57;
const SHOWN = 4;

/* `image` is wide artwork where there is some; otherwise the study's portrait cover is cropped at `focus` */
const PICKED: { slug: string; image?: string; focus?: string }[] = [
  { slug: "ai-powered-document-processing-for-finance-operations", focus: "50% 68%" },
  { slug: "ai-driven-demand-and-price-prediction-for-raw-materials-for-a-global-chemical-manufacturer", image: "/images/cdn/66aa7e81f3ac15116bd70976_Revolutionizing-procurement.webp" },
  { slug: "ai-based-inventory-optimization-for-an-animal-health-distribution-company", image: "/images/cdn/66aa7e961feab1726b5756fa_AI-Driven-Optimization-Saves.webp" },
  { slug: "deep-learning-vision-based-quality-inspection-for-a-leading-appliance-manufacturer", focus: "50% 12%" },
];

/* wide artwork for studies that come first by themselves; without it their cover is cropped in the middle */
const WIDE: Record<string, string> = {
  "ai-driven-supplier-management-for-a-global-petrochemicals-manufacturer": "/public/home/assets/case-studies-images/AI-Driven-Supplier-Management-for-a-Global-Petrochemicals-Manufacturer-wide.webp",
};

export type FeaturedCase = { slug: string; href: string; title: string; meta: string; image?: string; focus?: string };

export async function featuredCases(): Promise<FeaturedCase[]> {
  const all = await getCaseStudyList();
  const added = all.filter((c) => c.order > PICKED_UP_TO).sort((a, b) => b.order - a.order).map((c) => ({ slug: c.slug, image: WIDE[c.slug] }));
  return [...added, ...PICKED]
    .flatMap((pick: (typeof PICKED)[number]) => {
      const c = all.find((x) => x.slug === pick.slug);
      return c ? [{ slug: c.slug, href: caseHref(c.slug), title: c.title, meta: INDUSTRIES[c.industry].name, image: pick.image ?? c.cover?.src, focus: pick.focus }] : [];
    })
    .slice(0, SHOWN);
}
