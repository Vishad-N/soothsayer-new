import type { Metadata } from "next";
import { AgentsWebinarView } from "@/components/webinars/agents/AgentsWebinarPage";
import { AGENTS_WEBINAR as W } from "@/data/agents-webinar";

const title = `Soothsayer Webinars | ${W.title}`;
const description = `${W.subtitle}. ${W.abstract.lead}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: W.href },
  openGraph: { title, description, url: W.href, images: ["/opengraph-image.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.jpg"] },
};

export default function AgentsWebinarPage() {
  return <AgentsWebinarView />;
}
