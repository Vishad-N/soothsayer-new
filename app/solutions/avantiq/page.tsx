import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { PageShell } from "@/components/page/PageShell";
import { ContactBand, Section } from "@/components/page/Shared";
import { Faqs, Related, schemaFor } from "@/components/services/ServicePage";
import { AvantiqHero } from "@/components/solutions/avantiq/Hero";
import { Enablement } from "@/components/solutions/avantiq/Enablement";
import { References } from "@/components/solutions/avantiq/References";
import { Build, Govern, How, Operate, Ownership, Why } from "@/components/solutions/avantiq/sections";
import { OwnershipBackdrop } from "@/components/solutions/avantiq/sections";
import { Start } from "@/components/solutions/avantiq/Start";
import { AVANTIQ_PAGE, avantiqHref } from "@/data/solutions";

/* AvantiQ brand type: Outfit SemiBold for headlines, Inter for body and interface, Arial as the fallback */
const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-outfit", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });

const P = AVANTIQ_PAGE;

export const metadata: Metadata = {
  title: { absolute: P.metaTitle },
  description: P.metaDescription,
  alternates: { canonical: avantiqHref },
  openGraph: { title: P.metaTitle, description: P.metaDescription, url: avantiqHref },
  twitter: { title: P.metaTitle, description: P.metaDescription },
};

export default function AvantiqPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "AvantiQ" }];
  return (
    <PageShell>
      <div className={`av font-sans ${outfit.variable} ${inter.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(crumbs, P.faqs)) }} />
        <AvantiqHero />
        <Section edge reveal={false} beforeDark><Why /></Section>
        <Section tone="dark" id="how-it-works" edge beforeDark reveal={false} className="scroll-mt-10"><How /></Section>
        <Section tone="mist" edge beforeDark reveal={false}><Build /></Section>
        <Section tone="dark" edge beforeDark reveal={false}><Govern /></Section>
        <Section edge reveal={false}><Operate /></Section>
        <Section tone="mist" beforeDark reveal={false}><References /></Section>
        <Section tone="dark" edge beforeDark reveal={false} art={<OwnershipBackdrop />}><Ownership /></Section>
        <Section edge reveal={false}><Enablement /></Section>
        <Section tone="mist" reveal={false}><Start /></Section>
        <Section><Faqs faqs={P.faqs} /></Section>
        <Section tone="mist" beforeDark><Related related={P.related} solutions={P.related.solutions} /></Section>
        <ContactBand title={P.closing.heading} form={{ form: "AvantiQ walkthrough request", submitLabel: P.closing.button }} />
      </div>
    </PageShell>
  );
}
