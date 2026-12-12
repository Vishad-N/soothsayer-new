import raw from "../../content/caseStudies.json";

export type Study = { slug: string; title: string; pdf?: string };

export const STUDIES: Study[] = (raw as Study[]).map((study) => ({
  slug: study.slug,
  title: study.title,
  pdf: study.pdf,
}));

function slugFromPage(page: string) {
  const path = page.split("?")[0].replace(/\/+$/, "");
  return path.split("/").filter(Boolean).pop() ?? "";
}

/**
 * The PDF is chosen from the page address. The title the browser sends is used only when that
 * address is not a known study, so a tampered title cannot point the email at a different file.
 */
export function findStudy(list: Study[], page: string, topic: string): Study | undefined {
  const bySlug = list.find((study) => study.slug === slugFromPage(page));
  if (bySlug) return bySlug;
  const title = topic.trim().toLowerCase();
  if (!title) return undefined;
  return list.find((study) => study.title.trim().toLowerCase() === title);
}
