import type { Metadata } from "next";
import { ArticleIndex, KINDS } from "@/components/ported/content/Articles";

const title = `${KINDS.blogPost.name} | Soothsayer Analytics`;
const description = KINDS.blogPost.description;

export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: "/blog" } };

export default function BlogPostListPage() {
  return <ArticleIndex type="blogPost" />;
}
