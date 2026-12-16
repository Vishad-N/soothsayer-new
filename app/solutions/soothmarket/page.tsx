import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { JsonLd, productLd } from "@/lib/schema";
import { ContactBand, Section } from "@/components/page/Shared";
import { Faqs, Related, schemaFor } from "@/components/services/ServicePage";
import { SoothmarketHero } from "@/components/solutions/soothmarket/Hero";
import { Create, Enablement, Govern, How, Ownership, Publish, Start, Why, Workflows } from "@/components/solutions/soothmarket/sections";
import { SOOTHMARKET_PAGE, soothmarketHref } from "@/data/solutions";

const P = SOOTHMARKET_PAGE;

export const metadata: Metadata = {
  title: { absolute: P.metaTitle },
  description: P.metaDescription,
  alternates: { canonical: soothmarketHref },
  twitter: { title: P.metaTitle, description: P.metaDescription },
};

export default function SoothmarketPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "SoothMarket" }];
  return (
    <PageShell>
      <JsonLd data={productLd("SoothMarket", P.metaDescription, soothmarketHref)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(crumbs, P.faqs)) }} />
      <SoothmarketHero />
      <Section edge reveal={false} beforeDark><Why /></Section>
      <Section tone="dark" id="how-it-works" edge beforeDark reveal={false} className="scroll-mt-10"><How /></Section>
      <Section tone="mist" edge beforeDark reveal={false}><Govern /></Section>
      <Section tone="dark" edge beforeDark reveal={false}><Create /></Section>
      <Section edge reveal={false}><Publish /></Section>
      <Section tone="mist" beforeDark reveal={false}><Workflows /></Section>
      <Section tone="dark" edge beforeDark reveal={false}><Ownership /></Section>
      <Section edge reveal={false}><Enablement /></Section>
      <Section tone="mist" reveal={false}><Start /></Section>
      <Section><Faqs faqs={P.faqs} /></Section>
      <Section tone="mist" beforeDark>
        <Related related={P.related} solutions={P.related.solutions} serviceLabels={{ "ai-enablement": P.enablement.link.label }} />
      </Section>
      <ContactBand title={P.closing.heading} form={{ form: "SoothMarket walkthrough request", submitLabel: P.closing.button }} />
    </PageShell>
  );
}
