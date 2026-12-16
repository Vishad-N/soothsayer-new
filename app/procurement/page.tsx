import { VIDEO_PATH, videoUrl } from "@/lib/video";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page/PageShell";
import { ScrollSpyNav } from "@/components/page/Client";
import { ContactBand, Cta, GlobalPresence, Heading, PageHero, Section, WF_BASE } from "@/components/page/Shared";
import { AugentPlatform } from "@/components/illustrations/AugentPlatform";
import { ProcurementParticleArt } from "@/components/procurement/ParticleArt";
import { PayArt, RiskArt, SourceArt } from "@/components/procurement/StageArt";
import { ImpactArt, Mark, MarkTile, type MarkName } from "@/components/procurement/marks";
import { VideoShowcase } from "@/components/procurement/VideoShowcase";
import { TrustedBy } from "@/components/TrustedBy";
import { ArrowRight } from "@/components/ui/Icons";
import { CLIENT_LOGOS } from "@/data/images";
import { LINKS } from "@/data/links";
import { cn } from "@/lib/cn";

const TITLE = "Predictive Procurement Analytics | Soothsayer Analytics AI";
const DESC =
  "Use AI to revolutionize procurement. From supplier management to price prediction, Soothsayer delivers data-driven insights to reduce costs and boost efficiency.";
const OG = "/images/cdn/68a585aad53916f731b9c87a_Soothsayer-Open-Graph-Image.webp";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/procurement" },
  openGraph: { title: TITLE, description: DESC, url: "/procurement", images: [OG] },
  twitter: { title: TITLE, description: DESC, images: [OG] },
};

const NAV = [
  ["Solutions", "#solutions"],
  ["Why AI", "#why-ai"],
  ["Benefits", "#benefits"],
  ["Impact", "#impact"],
  ["Integrations", "#integrations"],
  ["Success Stories", "#success-stories"],
  ["Why Us", "#why-us"],
  ["Contact Us", "#cta-form"],
] as const;

const CLIENTS = [
  ...CLIENT_LOGOS,
  { name: "American Electric Power", src: "/images/site/68e2249f5f5241a3d339cbd5_American-Electric-Power.svg", width: 180, height: 120, fill: true },
];

const STAGES = [
  {
    id: "source-to-contract",
    title: "Source to Contract",
    Art: SourceArt,
    ml: ["Bid normalization and unit alignment with outlier flags", "Price benchmarking and scenario based award modeling", "Supplier performance scoring from ERP and event data"],
    gen: ["RFx draft assistant seeded by templates and policy", "Supplier pack summaries for faster prequalification", "Negotiation briefs with cost, risk, and opportunity callouts", "Contract clause extraction with renewal and obligation logging"],
    outcome: "Smarter sourcing, stronger supplier alignment, faster awards",
  },
  {
    id: "procure-to-pay",
    title: "Procure to Pay",
    Art: PayArt,
    ml: ["Lead time prediction per item and supplier", "Duplicate vendor and invoice detection to prevent overpayment"],
    gen: ["Intelligent Document Processing for invoices, POs, and credit memos", "PR to PO conversion that maps narratives to clean lines and UOMs", "Two way and three way match explainers with next step guidance"],
    outcome: "Clean data, touchless throughput, faster payments, fewer escalations",
  },
  {
    id: "risk-and-compliance",
    title: "Risk and Compliance",
    Art: RiskArt,
    ml: ["Contract compliance and rate leak detection across PO and invoice lines", "Maverick spend alerts that steer purchases back on contract", "Commodity risk pulse with concise risk bands"],
    gen: ["Regulatory and sanctions briefs with affected suppliers and lanes", "Clause and renewal trackers with proactive reminders"],
    outcome: "Fewer surprises, stronger controls, proactive risk management",
  },
];

/* Each pain point sits opposite the change that answers it. */
const SHIFTS = [
  ["Manual, slow, error prone processes", "Automate RFx, document capture, matching, and clause tracking"],
  ["Savings leakage from rate drift, duplicates, and off contract spend", "Detect anomalies and rate leaks early with ML"],
  ["Limited visibility into supplier performance and compliance risk", "Guide decisions with Generative AI summaries, briefs, and explainers"],
];

const BENEFITS: [MarkName, string, string][] = [
  ["smart", "Smarter Procurement", "Custom AI solutions make procurement smarter, faster, and more cost-effective."],
  ["process", "Revolutionized Processes", "AI tools predict market prices and demand, optimizing purchasing for savings and efficiency."],
  ["predict", "Predictive Analytics", "Advanced analytics turn data into actionable insights, optimizing inventory and reducing costs."],
  ["supplier", "Better Supplier Management", "AI enhances supplier relationships and ensures optimal supplier selection and inventory."],
  ["efficiency", "Operational Efficiency", "AI-driven automation boosts efficiency and lets you focus on strategic initiatives."],
  ["integration", "Seamless Integration", "We ensure a smooth, personalized transition to AI, fitting seamlessly into your existing systems."],
];

const IMPACT = [
  { art: "return", stat: "50x ROI", text: "documented across enterprise deployments" },
  { art: "saved", stat: "Millions saved", text: "through leakage prevention and duplicate detection" },
  // the live page repeats the line above here; kept as published
  { art: "time", stat: "Cycle times slashed", text: "through leakage prevention and duplicate detection" },
] as const;

const STORY_VIDEOS = [
  { title: "Procurement with AuGENT", src: videoUrl(`${VIDEO_PATH}augent/Procurement-AuGENT.mp4`) },
  { title: "Demand and Price Prediction Using Artificial Intelligence", src: videoUrl(`${VIDEO_PATH}Demand%20and%20Price%20Prediction%20Using%20Artificial%20Intelligence_1080p.mp4`) },
  { title: "AI Based Supplier Management for One of the Largest Global Chemical Manufacturing Companies", src: videoUrl(`${VIDEO_PATH}AI%20Based%20Supplier%20Management%20for%20One%20of%20the%20largest%20Global%20Chemical%20Manufacturing%20Companies.mp4`) },
  { title: "MRO Spare Parts Deduplication via AI & Natural Language Processing", src: videoUrl(`${VIDEO_PATH}MRO%20Spare%20Parts%20Deduplication%20via%20AI%20&%20Natural%20Language%20Processing.mp4`) },
  { title: "Digitally Enabled Savings Tracker for Procurement", src: videoUrl(`${VIDEO_PATH}Digitally%20Enabled%20Savings%20Tracker%20for%20Procurement_1080p.mp4`) },
  { title: "AI Driven Electricity and Gas Price Forecasting", src: videoUrl(`${VIDEO_PATH}AI%20Driven%20Electricity%20and%20Gas%20Price%20Forecasting%20_%20Soothsayer%20Analytics.mp4`) },
];

const RESULTS: [MarkName, string, string][] = [
  ["sourcing", "Strategic sourcing uplift", "Bid normalization and RFx automation reduced event time and delivered multi million savings."],
  ["touchless", "Touchless AP", "Invoice and PO IDP cut manual entry, prevented duplicates, and accelerated close."],
  ["compliance", "Contract compliance", "Rate leak detection recovered overpayments and improved renewal outcomes."],
];

/*
 * Heights are tuned per mark so they look equally weighted. `label` is set where the
 * artwork is only a symbol; otherwise the logo spells out the name itself.
 */
const SYSTEMS: { name: string; file: string; size: string; label?: string }[] = [
  { name: "SAP", file: "sap.svg", size: "h-8" },
  { name: "Microsoft Dynamics 365", file: "dynamics-365.svg", size: "h-9" },
  { name: "Oracle", file: "oracle.svg", size: "h-4" },
  { name: "NetSuite", file: "netsuite.webp", size: "h-6" },
  { name: "SAP Ariba", file: "ariba.webp", size: "h-6" },
  { name: "Coupa", file: "coupa.webp", size: "h-7" },
  { name: "Ivalua", file: "ivalua.svg", size: "h-8" },
  { name: "Snowflake", file: "snowflake.svg", size: "h-7" },
  { name: "Databricks", file: "databricks.svg", size: "h-[22px]" },
  { name: "Microsoft Azure", file: "azure.svg", size: "h-7", label: "Azure" },
  { name: "AWS", file: "aws.svg", size: "h-8" },
  { name: "UiPath", file: "uipath.svg", size: "h-7" },
  { name: "Microsoft Power Automate", file: "power-automate.svg", size: "h-7", label: "Power Automate" },
];

const SECURITY = ["Single tenant or VPC", "Encryption in transit and at rest", "Role-based access", "Audit trails", "Human in the loop controls"];

const CASES = [
  { slug: "ai-driven-demand-and-price-prediction-for-raw-materials-for-a-global-chemical-manufacturer", image: "66aa7e81f3ac15116bd70976_Revolutionizing-procurement.webp", headline: "Revolutionizing Procurement and Achieving Tens of Millions in Cost Savings with Advanced Predictive and Prescriptive Analytics", name: "AI Driven Demand and Price Prediction for Raw Materials for a Global Chemical Manufacturer" },
  { slug: "ship-from-store-optimization-for-a-leading-retailer", image: "66aa7defb9d23aaf95a1c990_Avoiding-Major-Investment.webp", headline: "Avoiding Major Investment: Our Solution Enables Cost-Effective, Nimble, and Automated Order Fulfillment", name: "Ship from Store Optimization for a Leading Retailer" },
  { slug: "demand-forecasting-for-a-large-distributor-of-school-meals", image: "668eb943b0097811752606c4_RETAIL_04_033_people.webp", headline: "Doubling Forecast Accuracy: How Our Self-Learning Solution Transforms Inventory Management and Decision-Making", name: "Demand Forecasting for a Large Distributor of School Meals" },
  { slug: "artificial-intelligence-ai-driven-multivariate-revenue-forecasting-for-a-very-large-fiber-composites-manufacturer", image: "66aa7e30dd6db937d670dd6c_Empowering-Decision.webp", headline: "Empowering Decision-Making with Clear, Data-Driven Insights: Transforming Economic Forecasts and Strategic Planning", name: "Artificial Intelligence (AI) Driven Multivariate Revenue Forecasting for a Very Large Fiber Composites Manufacturer" },
  { slug: "ai-driven-electricity-and-gas-price-forecasting-for-predictive-procurement", image: "66aa7e6b988b0ca4969351f7_Precision-forecasting-and-comprehensive.webp", headline: "Precision Forecasting and Comprehensive Insights Transform Energy Procurement and Strategic Decision-Making", name: "AI Driven Electricity and Gas Price Forecasting for Predictive Procurement" },
  { slug: "ai-based-inventory-optimization-for-an-animal-health-distribution-company", image: "66aa7e961feab1726b5756fa_AI-Driven-Optimization-Saves.webp", headline: "AI-Driven Optimization Saves $1.6 Million Annually in Inventory and Transportation Costs", name: "AI Based Inventory Optimization for an Animal Health Distribution Company" },
  { slug: "mro-spare-parts-deduplication-for-a-multinational-chemical-manufacturer", image: "66aa7f45e21597998eb58d6c_Approvel-how-our-model-saves.webp", headline: "From <1% to 80% Approval: How Our Model Saves Tens of Millions by Eliminating Duplicate Spare Parts", name: "MRO Spare Parts Deduplication For A Multinational Chemical Manufacturer" },
];
const CASE_IMG = "/images/cdn/";

const PARTNER: [MarkName, string, string][] = [
  ["domain", "Domain ready use cases", "Packaged patterns for S2C, P2P, and governance"],
  ["tailored", "Tailored delivery", "Quick wins to full scale transformation around your workflows"],
  ["measured", "Measured impact", "Double digit savings, faster cycle times, reduced risk exposure"],
  ["enterprise", "Enterprise fit", "Works with your ERP, suites, data platforms, and security posture"],
];

function Capabilities({ icon, title, items }: { icon: MarkName; title: string; items: string[] }) {
  return (
    <div className="rounded-[14px] border border-line bg-white p-5 shadow-card sm:p-6">
      <h4 className="flex items-center gap-3 text-[17px] font-semibold text-ink">
        <span className="grid size-9 place-items-center rounded-[10px] bg-brand-50 text-[#007a96]"><Mark name={icon} className="size-5" /></span>
        {title}
      </h4>
      <ul className="mt-4 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-[15px] leading-normal text-ink-soft">
            <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-brand" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProcurementPage() {
  return (
    <PageShell>
      <PageHero
        split
        animated
        art={
          <div>
            <ProcurementParticleArt />
            <ol className="mt-2 flex flex-wrap justify-center gap-2.5">
              {STAGES.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-brand-300/30 bg-white/[0.07] py-2 pl-2 pr-4 text-sm font-medium text-white backdrop-blur-md transition-[transform,border-color,background-color] duration-200 ease-out hover:border-brand-300 hover:bg-white/[0.12] active:scale-[0.97]">
                    <span className="grid size-7 place-items-center rounded-full bg-brand text-xs font-semibold">{i + 1}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        }
        title="Transform Procurement with AI"
        sub="From sourcing to payment, unlock speed, savings, and resilience with AI powered procurement across ML and Generative AI."
        cta={{ label: "Contact Us", href: "#cta-form" }}
      />

      <ScrollSpyNav items={NAV} ctaLast />

      <Section id="solutions" reveal={false}>
        <h2 className="sr-only">AI across the procurement cycle</h2>
        <div className="space-y-20 lg:space-y-28">
          {STAGES.map(({ id, title, Art, ml, gen, outcome }, i) => (
            <article key={id} id={id} className="grid scroll-mt-14 items-start gap-8 lg:grid-cols-2 lg:gap-14">
              <div className={cn("overflow-hidden rounded-[22px] shadow-lift lg:sticky lg:top-44", i % 2 === 1 && "lg:order-2")}>
                <Art />
              </div>
              <div>
                <span aria-hidden className="flex items-center gap-3 font-mono text-sm font-medium tracking-widest text-[#007a96]">
                  {String(i + 1).padStart(2, "0")}
                  <span className="h-px w-12 bg-brand/50" />
                </span>
                <h3 className="mt-4 text-[30px] font-semibold leading-tight text-ink sm:text-[40px]">{title}</h3>
                <div className="mt-7 space-y-4">
                  <Capabilities icon="model" title="Machine Learning" items={ml} />
                  <Capabilities icon="spark" title="Generative AI" items={gen} />
                </div>
                <p className="mt-4 flex items-start gap-4 rounded-[14px] bg-[linear-gradient(120deg,#0f5568,#0a3342)] p-5 text-[17px] leading-normal text-white">
                  <Mark name="check" className="mt-0.5 size-7 shrink-0 text-brand-300" />
                  <span><span className="font-semibold text-brand-300">Outcome:</span> {outcome}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <TrustedBy title="Our Clients" logos={CLIENTS} />

      <Section id="why-ai" tone="dark" beforeDark>
        <Heading dark center className="max-w-3xl">Why AI in Procurement</Heading>
        <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-[1.75] text-white/80">Leaders are asked to deliver savings and resilience while controlling risk and elevating stakeholder experience. Traditional workflows cannot keep up with the volume, variability, and velocity of decisions.</p>
        <div className="mt-12">
          <div className="mb-4 hidden grid-cols-[1fr_120px_1fr] md:grid">
            <h3 className="text-xl font-semibold text-[#f5b942]">Pain points</h3>
            <span />
            <h3 className="text-xl font-semibold text-brand-300">What changes with AI</h3>
          </div>
          <ul className="space-y-6 md:space-y-4">
            {SHIFTS.map(([pain, change]) => (
              <li key={pain} className="grid items-stretch md:grid-cols-[1fr_120px_1fr]">
                <div className="flex items-center gap-4 rounded-[14px] border border-[#f5b942]/25 bg-[#f5b942]/[0.07] p-5">
                  <Mark name="alert" className="size-8 shrink-0 text-[#f5b942]" />
                  <p className="text-[16px] leading-normal text-white/90"><span className="sr-only">Pain point: </span>{pain}</p>
                </div>
                <svg aria-hidden viewBox="0 0 120 60" className="mx-auto h-[56px] w-[112px] rotate-90 self-center md:h-[60px] md:w-[120px] md:rotate-0">
                  <path d="M0 30H40" stroke="#f5b942" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" className="animate-dash" />
                  <path d="M80 30H120" stroke="#6fdcf0" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" className="animate-dash" />
                  <circle cx="60" cy="30" r="21" fill="#0b3a47" stroke="#6fdcf0" strokeOpacity="0.6" />
                  <path d="M52 30h15M61 23l7 7-7 7" fill="none" stroke="#d9f5fb" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex items-center gap-4 rounded-[14px] border border-brand/40 bg-brand/10 p-5">
                  <Mark name="check" className="size-8 shrink-0 text-brand-300" />
                  <p className="text-[16px] leading-normal text-white"><span className="sr-only">What changes with AI: </span>{change}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="benefits" tone="mist" edge beforeDark>
        <Heading center>Benefits</Heading>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(([icon, title, text]) => (
            <li key={title} className="relative overflow-hidden rounded-[18px] border border-line bg-white p-7 shadow-card transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift">
              <span aria-hidden className="absolute -right-14 -top-14 size-40 rounded-full bg-[radial-gradient(closest-side,rgb(0_180_216/0.16),transparent)]" />
              <MarkTile name={icon} />
              <h3 className="mt-7 text-[21px] font-semibold leading-snug text-ink">{title}</h3>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="impact" tone="dark" edge beforeDark>
        <Heading dark center>Impact</Heading>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {IMPACT.map((m) => (
            <li key={m.stat} className="flex flex-col items-center rounded-[18px] border border-white/12 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-7 text-center">
              <ImpactArt kind={m.art} />
              <p className="mt-6 bg-gradient-to-b from-white to-brand-300 bg-clip-text font-display text-[34px] font-semibold leading-tight tracking-[-0.02em] text-transparent lg:text-[40px]">{m.stat}</p>
              <p className="mt-2 text-[16px] leading-normal text-white/75">{m.text}</p>
            </li>
          ))}
        </ul>
        <h2 className="h-section mt-24 text-center">Impact Stories</h2>
        <div className="mt-10">
          <VideoShowcase stories={STORY_VIDEOS} />
        </div>
      </Section>

      <Section edge beforeDark>
        <Heading center>Proven Results With Global Leaders</Heading>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {RESULTS.map(([icon, title, text]) => (
            <li key={title} className="rounded-[18px] border border-line bg-[linear-gradient(180deg,#ffffff,#eefafd)] p-8 text-center shadow-card">
              <span className="flex justify-center"><MarkTile name={icon} /></span>
              <h3 className="mt-7 text-[21px] font-semibold leading-snug text-ink">{title}</h3>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="integrations" tone="dark" edge beforeDark>
        <Heading dark center className="max-w-3xl">Soothsayer Platform &amp; Integrations</Heading>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
          <AugentPlatform className="mx-auto w-full max-w-[600px]" />
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/site/6a79c9db5bf2abbaa6f61680_Augent-Logo.svg" alt="" className="h-10 w-auto" />
            <h3 className="mt-6 text-[28px] font-semibold text-white">AuGENT platform</h3>
            <p className="mt-3 text-lg leading-[1.7] text-white/80">Advanced ML, Generative AI, retrieval intelligence, and guardrails built for enterprise procurement</p>
            <div className="mt-8"><Cta href={LINKS.augentExternal} dark>Explore AuGENT</Cta></div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-[18px] border border-white/12 bg-white/[0.05] p-7 sm:p-8">
            <h3 className="flex items-center gap-3 text-[22px] font-semibold text-white"><Mark name="plug" className="size-8 text-brand-300" />Integrations</h3>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SYSTEMS.map((sys) => (
                <li key={sys.name} className="flex h-[72px] items-center justify-center gap-2.5 rounded-[12px] bg-white px-3 shadow-[0_10px_22px_-14px_rgb(0_0_0/0.7)] last:col-span-2 sm:last:col-span-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/integrations/${sys.file}`} alt={sys.label ? "" : sys.name} loading="lazy" className={cn("w-auto max-w-full object-contain", sys.size)} />
                  {sys.label && <span className="text-[15px] font-semibold leading-tight text-ink">{sys.label}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex flex-col overflow-hidden rounded-[18px] border border-brand/30 bg-[linear-gradient(160deg,#11505f,#082731)] p-7 sm:p-8">
            <svg aria-hidden viewBox="0 0 200 200" fill="none" stroke="#6fdcf0" className="absolute -right-12 -top-12 size-56 opacity-30">
              <circle cx="100" cy="100" r="44" />
              <circle cx="100" cy="100" r="68" strokeDasharray="3 8" className="animate-spin-slow" />
              <circle cx="100" cy="100" r="92" strokeOpacity="0.5" />
            </svg>
            <h3 className="relative flex items-center gap-3 text-[22px] font-semibold text-white"><Mark name="security" className="size-8 text-brand-300" />Security</h3>
            <ul className="relative mt-6 flex flex-1 flex-col justify-between gap-3">
              {SECURITY.map((s) => (
                <li key={s} className="flex flex-1 items-center gap-3 rounded-[12px] border border-white/10 bg-white/[0.05] px-4 py-3 text-[16px] leading-snug text-white">
                  <Mark name="check" className="size-6 shrink-0 text-brand-300" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="success-stories" tone="mist" edge>
        <Heading center>Success Stories</Heading>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((c, i) => (
            <li key={c.slug} className={cn(i === 0 && "sm:col-span-2 lg:col-span-3")}>
              <Link href={`/case-studies/${c.slug}`} className={cn("group flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-card transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift active:scale-[0.99]", i === 0 && "lg:grid lg:grid-cols-[1.2fr_1fr]")}>
                <div className={cn("relative aspect-[16/10] overflow-hidden bg-deep", i === 0 && "lg:aspect-auto lg:min-h-[360px]")}>
                  <Image src={`${CASE_IMG}${c.image}`} alt="" fill sizes={i === 0 ? "(min-width: 1024px) 660px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                </div>
                <div className={cn("flex flex-1 flex-col p-6", i === 0 && "lg:justify-center lg:p-10")}>
                  <h3 className={cn("text-[18px] font-semibold leading-snug text-ink", i === 0 && "lg:text-[28px]")}>{c.headline}</h3>
                  <p className="mt-3 text-[14.5px] leading-normal text-ink-soft">{c.name}</p>
                  <span className={cn("mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-medium text-[#007a96]", i === 0 && "lg:mt-6 lg:pt-0")}>
                    Read case study
                    <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="why-us">
        <Heading center>Why Partner With Soothsayer</Heading>
        <div className="relative mt-14">
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-[linear-gradient(90deg,transparent,#00b4d8_15%,#00b4d8_85%,transparent)] lg:block" />
          <ul className="relative grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER.map(([icon, title, text]) => (
              <li key={title} className="flex flex-col items-center text-center">
                <span className="bg-white lg:px-3"><MarkTile name={icon} /></span>
                <h3 className="mt-7 text-[20px] font-semibold leading-snug text-ink">{title}</h3>
                <p className="mt-2.5 max-w-[260px] text-[16px] leading-[1.65] text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <GlobalPresence
        title="Our Global Presence"
        paras={[
          "Soothsayer delivers advanced Digital & Data Science solutions to Fortune 1000, Global 2000, and Mid-Market enterprises. Our track record includes 100s of successful AI implementations & strategic engagements as well as 10,000+ professionals trained (from the C-suite to Citizen Data Scientists) in over a dozen countries.",
        ]}
      />
      <ContactBand title="Ready to redefine procurement with AI" text="Let us map your top opportunities and design quick wins that land in weeks." form={{ form: "Procurement inquiry" }} />
    </PageShell>
  );
}
