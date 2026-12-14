import type { Metadata } from "next";
import Image from "next/image";
import { Ring } from "@/components/arcfolios-weave";
import augentStyles from "@/components/AuGENT.module.css";
import { AvantiqQ } from "@/components/avantiq-q";
import { AugentPlatform } from "@/components/illustrations/AugentPlatform";
import { PageShell } from "@/components/page/PageShell";
import { ContactBand, Heading, Section } from "@/components/page/Shared";
import { Breadcrumb, Faqs, SITE, schemaFor } from "@/components/services/ServicePage";
import { ArtDefs, HubArt, SolutionArt } from "@/components/solutions/hub/Art";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/Icons";
import { KeycapButton } from "@/components/ui/KeycapButton";
import { Reveal } from "@/components/ui/Reveal";
import { SOLUTION_LOGOS, SOLUTIONS_HUB as P, solutionsHref, type Solution } from "@/data/solutionsHub";
import { cn, linkProps } from "@/lib/cn";

export const metadata: Metadata = {
  title: { absolute: P.metaTitle },
  description: P.metaDescription,
  alternates: { canonical: solutionsHref },
  twitter: { title: P.metaTitle, description: P.metaDescription },
};

const crumbs = [{ name: "Home", href: "/" }, { name: "Solutions" }];

const listSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: P.listHeading,
  itemListElement: P.items.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    description: s.summary,
    url: s.href.startsWith("http") ? s.href : `${SITE}${s.href}`,
  })),
};

/* the first is the flagship, across the full width; the two beside it in priority share a row. Below
   them, four tiles trade wide and narrow sides; three (ESG Analytics hidden) share one row */
const TOP = ["md:col-span-2 lg:col-span-12", "lg:col-span-6", "lg:col-span-6"];
const SPANS = [...TOP, ...(P.items.length === 7
  ? ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"]
  : ["lg:col-span-4", "lg:col-span-4", "md:col-span-2 lg:col-span-4"])];
/* logos are set by height, so that their lettering looks the same size */
const LOGO_HEIGHT: Partial<Record<Solution["key"], string>> = { arcfolios: "h-14", augent: "h-7", avantiq: "h-9" };

/* the three products with their own home page section show that section's drawing, on its colours */
const ZOOM = "absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const PRODUCT_ART: Partial<Record<Solution["key"], { panel: string; art: React.ReactNode }>> = {
  arcfolios: { panel: "af bg-[var(--af-charcoal)]", art: <Ring className={cn(ZOOM, "p-6 sm:p-8")} /> },
  augent: { panel: "bg-[radial-gradient(75%_110%_at_50%_35%,#561768_0%,#2e013c_52%,#17001f_100%)]", art: <AugentPlatform className={cn(ZOOM, augentStyles.art, "p-2")} /> },
  avantiq: { panel: "bg-[linear-gradient(145deg,#ffe574_0%,#ffcb05_52%,#eeb300_100%)]", art: <AvantiqQ className={cn(ZOOM, "overflow-visible p-7 sm:p-9")} /> },
};

function Tile({ s, i }: { s: Solution; i: number }) {
  const dark = i === 0 || i === 3;
  const lead = i === 0;
  const logo = SOLUTION_LOGOS[s.key];
  const product = PRODUCT_ART[s.key];
  return (
    <li id={s.key} className={cn("scroll-mt-28", SPANS[i])}>
      <article
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[14px] border shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-lift",
          dark ? "border-white/10 bg-deep text-white hover:border-brand-300/60" : "border-line bg-white hover:border-brand/50",
          lead && "lg:flex-row",
        )}
      >
        <div className={cn("relative h-[220px] overflow-hidden sm:h-[260px]", product?.panel ?? "bg-[radial-gradient(85%_100%_at_50%_45%,#0e4a59_0%,#072a33_60%,#05191f_100%)]", lead && "lg:h-auto lg:min-h-[420px] lg:w-[55%]")}>
          {product?.art ?? <SolutionArt name={s.key} className={cn(ZOOM, "p-3")} />}
        </div>
        <div className={cn("flex flex-1 flex-col p-6 sm:p-8", lead && "lg:justify-center lg:p-12")}>
          <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.01em]">
            {/* the title's link covers the whole tile */}
            <a {...linkProps(s.href)} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-[14px] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand">
              {logo ? (
                <Image src={dark ? logo.dark : logo.light} alt={s.name} width={logo.width} height={logo.height} unoptimized className={cn("w-auto max-w-full", LOGO_HEIGHT[s.key])} />
              ) : s.name}
            </a>
          </h3>
          <p className={cn("text-[15px] font-medium", logo ? "mt-4" : "mt-1.5", dark ? "text-brand-300" : "text-[#007a96]")}>{s.kind}</p>
          <p className={cn("mt-4 max-w-[560px] text-base leading-[1.7]", dark ? "text-white/80" : "text-ink-soft")}>{s.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {s.points.map((p) => (
              <li key={p} className={cn("rounded-full border px-3 py-1 text-[13px] font-medium", dark ? "border-white/20 text-white/85" : "border-brand/25 bg-brand-50 text-ink")}>{p}</li>
            ))}
          </ul>
          <span aria-hidden className={cn("flex items-center gap-2 pt-6 text-[15px] font-semibold", lead ? "lg:pt-8" : "mt-auto", dark ? "text-brand-300" : "text-[#007a96]")}>
            Explore {s.name}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    </li>
  );
}

export default function SolutionsPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([...schemaFor(crumbs, P.faqs), listSchema]) }} />
      <ArtDefs />

      <section className="relative isolate overflow-hidden bg-abyss text-white">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(80%_90%_at_74%_46%,#0c414d_0%,#061f26_55%,#04141a_92%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_0%_100%,rgb(0_180_216/0.12),transparent_70%)]" />
        </div>
        <div className="container-page pb-24 pt-28 sm:pt-32 lg:pb-32">
          <Breadcrumb crumbs={crumbs} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
            <div>
              <Reveal delay={0.05}>
                <h1 className="bg-gradient-to-b from-white from-40% to-brand-100/80 bg-clip-text pb-1 text-[36px] font-semibold leading-[1.1] tracking-[-0.025em] text-transparent sm:text-[50px] xl:text-[58px]">
                  {P.h1}
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-[520px] text-[18px] leading-[1.6] text-white/80 sm:text-xl">{P.intro}</p>
              </Reveal>
              <Reveal delay={0.2} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <KeycapButton href="#cta-form" fullWidthMobile>{P.closing.button}</KeycapButton>
                <LinkButton href="#all-solutions" variant="outline-dark" className="max-sm:w-full">View all solutions</LinkButton>
              </Reveal>
            </div>
            <Reveal delay={0.2} y={24} className="mx-auto w-full max-w-[620px]">
              <HubArt labels={P.items} />
            </Reveal>
          </div>
        </div>
      </section>

      <Section tone="mist" id="all-solutions" edge reveal={false} className="scroll-mt-10">
        <Heading>{P.listHeading}</Heading>
        <p className="mt-5 max-w-[680px] text-lg leading-[1.65] text-ink-soft">{P.listIntro}</p>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {P.items.map((s, i) => <Tile key={s.key} s={s} i={i} />)}
        </ul>
      </Section>

      <Section>
        <Heading>{P.needHeading}</Heading>
        <ul className="mt-10 grid gap-x-12 lg:grid-cols-2">
          {P.items.map((s) => (
            <li key={s.key} className="border-b border-line">
              <a {...linkProps(s.href)} className="group flex min-h-[84px] items-center justify-between gap-6 py-4">
                <span className="text-[17px] leading-snug text-ink">{s.need}</span>
                <span className="flex shrink-0 items-center gap-2 text-[15px] font-semibold text-[#007a96] group-hover:text-ink">
                  {s.name}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" beforeDark><Faqs faqs={P.faqs} /></Section>
      <ContactBand title={P.closing.heading} form={{ form: "Solutions walkthrough request", submitLabel: P.closing.button }} />
    </PageShell>
  );
}
