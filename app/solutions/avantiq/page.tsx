import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { PageShell } from "@/components/page/PageShell";
import { JsonLd, productLd } from "@/lib/schema";
import { ContactBand, Section } from "@/components/page/Shared";
import { Related, schemaFor } from "@/components/services/ServicePage";
import { AvantiqHero } from "@/components/solutions/avantiq/Hero";
import { Enablement } from "@/components/solutions/avantiq/Enablement";
import { Pillars } from "@/components/solutions/avantiq/Pillars";
import { References } from "@/components/solutions/avantiq/References";
import { How, Ownership, OwnershipBackdrop, Why } from "@/components/solutions/avantiq/sections";
import { Start } from "@/components/solutions/avantiq/Start";
import { ProductFit } from "@/components/solutions/ProductFit";
import { AVANTIQ as P, avantiqHref } from "@/data/productPages";

/* AvantiQ brand type: Outfit SemiBold for headlines, Inter for body and interface, Arial as the fallback */
const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-outfit", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: P.metaTitle },
  description: P.metaDescription,
  alternates: { canonical: avantiqHref },
  twitter: { title: P.metaTitle, description: P.metaDescription },
};

export default function AvantiqPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "AvantiQ" }];
  return (
    <PageShell>
      <div className={`av font-sans ${outfit.variable} ${inter.variable}`}>
        <JsonLd data={productLd("AvantiQ", P.metaDescription, avantiqHref)} />
        {/* the document has no questions, so only the breadcrumb is described */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(crumbs, [])[0]) }} />
        <AvantiqHero d={P.hero} pieces={false} />
        <Section edge reveal={false} beforeDark><Why d={P.why} /></Section>
        <Section tone="dark" id="how-it-works" edge beforeDark reveal={false} className="scroll-mt-10"><How d={P.how} /></Section>
        <Section tone="mist" edge reveal={false}><Pillars d={P.pillars} /></Section>
        <Section reveal={false} beforeDark><References d={P.references} /></Section>
        <Section tone="dark" edge beforeDark reveal={false} art={<OwnershipBackdrop />}><Ownership d={P.ownership} /></Section>
        <Section edge reveal={false}><Enablement d={P.enablement} /></Section>
        <Section tone="mist" reveal={false}><Start d={P.start} namedUsers={false} /></Section>
        <Section reveal={false}><ProductFit d={P.fit} current="avantiq" /></Section>
        <Section tone="mist" beforeDark><Related related={P.related} solutions={P.related.solutions} serviceLabels={P.related.serviceLabels} /></Section>
        <ContactBand title={P.closing.heading} form={{ form: "AvantiQ walkthrough request", submitLabel: P.closing.button }} />
      </div>
    </PageShell>
  );
}
