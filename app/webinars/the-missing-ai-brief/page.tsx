import type { Metadata } from "next";
import { BriefWebinarView } from "@/components/webinars/brief/BriefWebinarPage";
import { BRIEF_WEBINAR as W } from "@/data/brief-webinar";

const title = `Soothsayer Webinars | ${W.title}`;
const description = `${W.subtitle}. Live online on ${W.date}, ${W.time}, with ${W.speaker.name}.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: W.href },
  openGraph: { title, description, url: W.href, images: ["/opengraph-image.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.jpg"] },
};

export default function BriefWebinarPage() {
  return <BriefWebinarView />;
}
