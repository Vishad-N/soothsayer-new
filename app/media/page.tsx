import type { Metadata } from "next";
import { ArticleIndex, KINDS } from "@/components/ported/content/Articles";

const title = `${KINDS.mediaArticle.name} | Soothsayer Analytics`;
const description = KINDS.mediaArticle.description;

export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: "/media" } };

export default function MediaArticleListPage() {
  return <ArticleIndex type="mediaArticle" />;
}
