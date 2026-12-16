import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { JsonLd, productLd } from "@/lib/schema";
import { ContactBand, Section } from "@/components/page/Shared";
import { Faqs, Related, schemaFor } from "@/components/services/ServicePage";
import { PrismaiHero } from "@/components/solutions/prismai/Hero";
import { Apps, Build, Enablement, Govern, How, Operate, Ownership, Start, Why } from "@/components/solutions/prismai/sections";
import { PRISMAI_PAGE, prismaiHref } from "@/data/solutions";

const P = PRISMAI_PAGE;

export const metadata: Metadata = {
  title: { absolute: P.metaTitle },
  description: P.metaDescription,
  alternates: { canonical: prismaiHref },
  twitter: { title: P.metaTitle, description: P.metaDescription },
};

export default function PrismaiPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "PrismAI" }];
  return (
    <PageShell>
      <JsonLd data={productLd("PrismAI", P.metaDescription, prismaiHref)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(crumbs, P.faqs)) }} />
      <PrismaiHero />
      <Section edge reveal={false} beforeDark><Why /></Section>
      <Section tone="dark" id="how-it-works" edge beforeDark reveal={false} className="scroll-mt-10"><How /></Section>
      <Section tone="mist" edge beforeDark reveal={false}><Build /></Section>
      <Section tone="dark" edge beforeDark reveal={false}><Govern /></Section>
      <Section edge reveal={false}><Operate /></Section>
      <Section tone="mist" beforeDark reveal={false}><Apps /></Section>
      <Section tone="dark" edge beforeDark reveal={false}><Ownership /></Section>
      <Section edge reveal={false}><Enablement /></Section>
      <Section tone="mist" reveal={false}><Start /></Section>
      <Section><Faqs faqs={P.faqs} /></Section>
      <Section tone="mist" beforeDark>
        <Related related={P.related} solutions={P.related.solutions} serviceLabels={{ "ai-enablement": P.enablement.link.label }} />
      </Section>
      <ContactBand title={P.closing.heading} form={{ form: "PrismAI walkthrough request", submitLabel: P.closing.button }} />
    </PageShell>
  );
}
