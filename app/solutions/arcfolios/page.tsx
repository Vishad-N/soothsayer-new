import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { PageShell } from "@/components/page/PageShell";
import { JsonLd, productLd } from "@/lib/schema";
import { ContactBand, Section } from "@/components/page/Shared";
import { Related, schemaFor } from "@/components/services/ServicePage";
import { ArcFoliosTheme } from "@/components/solutions/arcfolios/brand";
import { ArcFoliosHero } from "@/components/solutions/arcfolios/Hero";
import { Changes, Checks, Demo, Evidence, Examples, How, Origin, Problem } from "@/components/solutions/arcfolios/sections";
import { ProductFit } from "@/components/solutions/ProductFit";
import { ARCFOLIOS as P, arcfoliosHref } from "@/data/productPages";

/* the two typefaces named in the ArcFolios brand guidelines */
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: "700", variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: P.metaTitle },
  description: P.metaDescription,
  alternates: { canonical: arcfoliosHref },
  twitter: { title: P.metaTitle, description: P.metaDescription },
};

export default function ArcFoliosPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "ArcFolios" }];
  return (
    <ArcFoliosTheme className={`${jakarta.variable} ${inter.variable}`}>
      <PageShell>
        <JsonLd data={productLd("ArcFolios", P.metaDescription, arcfoliosHref)} />
        {/* the document has no questions, so only the breadcrumb is described */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(crumbs, [])[0]) }} />
        <ArcFoliosHero />
        <Section tone="dark" id="demo" edge beforeDark reveal={false} className="af-dark scroll-mt-6"><Demo /></Section>
        <Section edge reveal={false}><Problem /></Section>
        <Section tone="mist" beforeDark reveal={false}><How /></Section>
        <Section tone="dark" edge beforeDark reveal={false} className="af-dark"><Checks /></Section>
        <Section edge reveal={false}><Examples /></Section>
        <Section tone="mist" reveal={false}><Evidence /></Section>
        <Section reveal={false}><Changes /></Section>
        <Section tone="mist" reveal={false}><Origin /></Section>
        <Section reveal={false}><ProductFit d={P.fit} current="arcfolios" /></Section>
        <Section tone="mist" beforeDark><Related related={P.related} solutions={P.related.solutions} /></Section>

        <ContactBand title={P.closing.heading} form={{ form: "ArcFolios demo request", submitLabel: P.closing.button }} />
      </PageShell>
    </ArcFoliosTheme>
  );
}
