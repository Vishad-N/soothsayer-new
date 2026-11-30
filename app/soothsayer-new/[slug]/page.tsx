import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DRAFTS, type DraftSlug } from "@/components/drafts/parts";
import { DRAFT_VIEWS } from "@/components/drafts/views";
import { ContactBand } from "@/components/page/Shared";
import { PageShell } from "@/components/page/PageShell";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(DRAFTS.pages).map((slug) => ({ slug }));
}

const find = (slug: string) => (Object.hasOwn(DRAFTS.pages, slug) ? DRAFTS.pages[slug as DraftSlug] : undefined);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = find(slug);
  if (!page) return {};
  return {
    title: { absolute: page.title },
    // Draft pages, some still holding placeholder text: reachable by address, kept out of search.
    // Remove this line (and add them to app/sitemap.ts) once the client signs them off.
    robots: { index: false, follow: true },
  };
}

export default async function DraftPage({ params }: Props) {
  const { slug } = await params;
  if (!find(slug)) notFound();
  const View = DRAFT_VIEWS[slug as DraftSlug];
  return (
    <PageShell>
      <View />
      {/* the contact page leads with its own form */}
      {slug !== "contact" && <ContactBand title={DRAFTS.cta} form={{ form: "New site draft enquiry" }} />}
    </PageShell>
  );
}
