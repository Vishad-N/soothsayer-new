import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { JsonLd, productLd } from "@/lib/schema";
import { ContactBand, Heading, Section } from "@/components/page/Shared";
import { Related, schemaFor } from "@/components/services/ServicePage";
import { AugentTheme } from "@/components/solutions/augent/AugentTheme";
import { AugentHero } from "@/components/solutions/augent/HeroStage";
import { BuildAndRun, Enterprise, Idp, RunOn, ThreePlanes, WhyPlatform } from "@/components/solutions/augent/sections";
import { ProductFit } from "@/components/solutions/ProductFit";
import { Videos } from "@/components/solutions/Videos";
import { AUGENT as P, augentHref } from "@/data/productPages";

export const metadata: Metadata = {
  title: { absolute: P.metaTitle },
  description: P.metaDescription,
  alternates: { canonical: augentHref },
  twitter: { title: P.metaTitle, description: P.metaDescription },
};

const external = "font-medium text-brand underline underline-offset-4 hover:text-ink";

export default function AugentPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "AuGENT" }];
  return (
    <AugentTheme>
      <PageShell>
        <JsonLd data={productLd("AuGENT", P.metaDescription, augentHref)} />
        {/* the document has no questions, so only the breadcrumb is described */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(crumbs, [])[0]) }} />
        <AugentHero d={P} graphics />
        <Section edge reveal={false}><WhyPlatform d={P.why} /></Section>
        <Section tone="mist" beforeDark reveal={false}><RunOn d={P.run} /></Section>
        <Section tone="dark" edge beforeDark reveal={false} className="au-dark"><ThreePlanes d={P.planes} /></Section>
        <Section tone="mist" id="idp" edge beforeDark reveal={false} className="scroll-mt-10"><Idp d={P.idp} /></Section>
        <Section tone="dark" edge beforeDark reveal={false} className="au-dark"><Enterprise d={P.enterprise} /></Section>

        <Section edge>
          <Heading>{P.videos.heading}</Heading>
          <div className="mt-10"><Videos items={P.videos.items} /></div>
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[17px] text-ink-soft">
            <span>
              Explore the full application suite at{" "}
              <a href={P.links.suite} target="_blank" rel="noopener noreferrer" className={external}>live.augent.ai</a>.
            </span>
            <a href={P.links.site} target="_blank" rel="noopener noreferrer" className={external}>Visit augent.ai</a>
            <a href={P.links.channel} target="_blank" rel="noopener noreferrer" className={external}>YouTube channel</a>
          </p>
        </Section>

        <Section tone="mist" reveal={false}><BuildAndRun d={P.together} /></Section>
        <Section reveal={false}><ProductFit d={P.fit} current="augent" /></Section>
        <Section tone="mist" beforeDark><Related related={P.related} solutions={P.related.solutions} /></Section>

        <ContactBand title={P.closing.heading} form={{ form: "AuGENT demo request", submitLabel: P.closing.button }} />
      </PageShell>
    </AugentTheme>
  );
}
