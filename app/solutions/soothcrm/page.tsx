import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { JsonLd, productLd } from "@/lib/schema";
import { ContactBand, Section } from "@/components/page/Shared";
import { Faqs, Related, schemaFor } from "@/components/services/ServicePage";
import { SoothcrmHero } from "@/components/solutions/soothcrm/Hero";
import { Assist, Enablement, Execution, Govern, How, Ownership, Start, Why, Workflows } from "@/components/solutions/soothcrm/sections";
import { SOOTHCRM_PAGE, soothcrmHref } from "@/data/solutions";

const P = SOOTHCRM_PAGE;

export const metadata: Metadata = {
  title: { absolute: P.metaTitle },
  description: P.metaDescription,
  alternates: { canonical: soothcrmHref },
  twitter: { title: P.metaTitle, description: P.metaDescription },
};

export default function SoothcrmPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "SoothCRM" }];
  return (
    <PageShell>
      <JsonLd data={productLd("SoothCRM", P.metaDescription, soothcrmHref)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(crumbs, P.faqs)) }} />
      <SoothcrmHero />
      <Section edge reveal={false} beforeDark><Why /></Section>
      <Section tone="dark" id="how-it-works" edge beforeDark reveal={false} className="scroll-mt-10"><How /></Section>
      <Section tone="mist" edge beforeDark reveal={false}><Execution /></Section>
      <Section tone="dark" edge beforeDark reveal={false}><Govern /></Section>
      <Section edge reveal={false}><Assist /></Section>
      <Section tone="mist" beforeDark reveal={false}><Workflows /></Section>
      <Section tone="dark" edge beforeDark reveal={false}><Ownership /></Section>
      <Section edge reveal={false}><Enablement /></Section>
      <Section tone="mist" reveal={false}><Start /></Section>
      <Section><Faqs faqs={P.faqs} /></Section>
      <Section tone="mist" beforeDark>
        <Related related={P.related} solutions={P.related.solutions} serviceLabels={{ "ai-enablement": P.enablement.link.label }} />
      </Section>
      <ContactBand title={P.closing.heading} form={{ form: "SoothCRM walkthrough request", submitLabel: P.closing.button }} />
    </PageShell>
  );
}
