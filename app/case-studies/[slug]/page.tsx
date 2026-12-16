import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page/PageShell";
import { ContactBand } from "@/components/page/Shared";
import { Divider } from "@/components/ported/Divider";
import { CaseDownload } from "@/components/ported/case-studies/CaseDownload";
import { CasePreview } from "@/components/ported/case-studies/CasePreview";
import { PageHero } from "@/components/ported/content/PageHero";
import { Picture, imageSrc } from "@/components/ported/content/Picture";
import { RichText } from "@/components/ported/content/RichText";
import { Button } from "@/components/ported/ui/Button";
import { CaseRows } from "@/components/ported/ui/CaseRows";
import { getCaseStudy, getCaseStudyList, getCases } from "@/lib/content";
import { pageTitle } from "@/lib/content/format";
import { getCasePreview } from "@/lib/content/previews";
import { INDUSTRIES, casesIn } from "@/lib/data";
import { JsonLd, caseStudyLd } from "@/lib/schema";
import "../../ported.css";
import "@/components/ported/content/content.css";

interface Props { params: Promise<{ slug: string }> }

export const generateStaticParams = async () => (await getCaseStudyList()).map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await getCaseStudy((await params).slug);
  if (!study) return {};
  const title = pageTitle(study);
  const description = study.seoDescription || study.summary || undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: { type: "article", title, description, url: `/case-studies/${study.slug}`, images: [study.cover ? imageSrc(study.cover.src, 1200) : "/opengraph-image.jpg"] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await getCaseStudy((await params).slug);
  if (!study) notFound();

  const all = await getCases();
  const related = casesIn(all, study.industry).filter((c) => c.slug !== study.slug).slice(0, 4);
  const industry = INDUSTRIES[study.industry]?.name ?? INDUSTRIES.cross.name;
  const preview = getCasePreview(study.slug, study.body);

  return (
    <PageShell>
      <JsonLd data={caseStudyLd(study, industry)} />
      <div className="sm p-content">
        <PageHero title={study.title} long seed={2850}
          crumbs={[{ label: "Home", href: "/" }, { label: "Case studies", href: "/case-studies" }, { label: "Case study" }]}
          meta={<span>{industry}</span>}
          art={study.cover && <Picture image={{ ...study.cover, alt: "" }} width={900} eager />}>
          {study.pdf && <div className="row ph-actions"><Button href="#download" kind="sky">Get the full case study</Button></div>}
        </PageHero>

        <Divider to="white" />

        <section className="s s-white">
          <div className="wrap pc-column">
            {study.body.length > 0
              ? <RichText blocks={study.body} />
              : !preview && <p className="pc-empty">{study.pdf ? "Ask for the full case study below." : "Write to us and we will send you the details of this study."}</p>}
            {preview && <CasePreview preview={preview} canDownload={Boolean(study.pdf)} />}
          </div>
        </section>
      </div>

      {study.pdf && <CaseDownload study={study.title} pdf={study.pdf} />}

      {related.length > 0 && (
        <div className="sm p-content">
          <section className="s s-mist" aria-labelledby="related-h">
            <div className="wrap">
              <div className="head"><h2 id="related-h">Related work</h2><p>More from {industry.toLowerCase()}.</p></div>
              <ul className="rows"><CaseRows cases={related} /></ul>
            </div>
          </section>
        </div>
      )}

      {!study.pdf && (
        <ContactBand title="Want the complete case study?" text="Send us its name and we will reply with what we can share."
          cta="Ask about this study" href="/contact" />
      )}
    </PageShell>
  );
}
