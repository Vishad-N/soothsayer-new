import type { Metadata } from "next";
import { ArticleView, articleMetadata } from "@/components/ported/content/Articles";
import { getArticleList } from "@/lib/content";

interface Props { params: Promise<{ slug: string }> }

export const generateStaticParams = async () => (await getArticleList("blogPost")).map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return articleMetadata("blogPost", (await params).slug);
}

export default async function BlogPostPage({ params }: Props) {
  return <ArticleView type="blogPost" slug={(await params).slug} />;
}
