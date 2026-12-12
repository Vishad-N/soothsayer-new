/* Pages carried over from the old site, each at its old address. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage, contentMetadata } from "@/components/ported/content/ContentPage";

const PAGES = [
  "generative-ai", "pattern-recognition", "predictive-analytics", "optimization", "unstructured-data",
  "text-analytics-nlp", "computer-vision", "iot-big-data",
  "gen-ai-for-business-transformation", "multilingual-virtual-assistant",
  "videos", "podcasts", "privacy-policy", "terms-conditions", "employee-referral-program",
];

interface Props { params: Promise<{ page: string }> }

export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map((page) => ({ page }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return contentMetadata(`/${(await params).page}`);
}

export default async function Page({ params }: Props) {
  const { page } = await params;
  if (!PAGES.includes(page)) notFound();
  return <ContentPage path={`/${page}`} />;
}
