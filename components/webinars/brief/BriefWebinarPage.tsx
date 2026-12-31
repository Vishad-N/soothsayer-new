import Image from "next/image";
import { LeadForm } from "../../forms/LeadForm";
import { PageShell } from "../../page/PageShell";
import { Heading, Section } from "../../page/Shared";
import { Breadcrumb, type Crumb } from "../../services/ServicePage";
import { Reveal } from "../../ui/Reveal";
import { RegisterBar } from "../agents/Interactions";
import { BRIEF_WEBINAR as W } from "@/data/brief-webinar";
import { cn } from "@/lib/cn";
import { JsonLd } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { TimeZonePicker } from "../TimeZonePicker";
import { Tangle } from "./Interactions";
import { Audience } from "./Audience";
import { BriefFlow } from "./BriefFlow";
import { Mesh } from "./Mesh";

const REGISTER = "Register for the webinar";

const FACTS = [
  { label: "Date", value: W.date },
  { label: "Time", value: W.time },
  { label: "Format", value: W.format },
];

function SpeakerPhoto() {
  return (
    <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[340px]">
      <span aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[20px] border border-brand/30" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[linear-gradient(160deg,var(--color-deep),var(--color-teal-night))] shadow-lift">
        {W.speaker.photo ? (
          <Image src={W.speaker.photo} alt={W.speaker.name} fill sizes="(min-width: 640px) 340px, 260px" className="object-cover" />
        ) : (
          <div role="img" aria-label={`Photo of ${W.speaker.name} to come`} className="absolute inset-0 flex flex-col items-center justify-end text-brand-300">
            <svg aria-hidden viewBox="0 0 200 220" className="w-[82%]" fill="currentColor">
              <circle cx="100" cy="78" r="48" fillOpacity="0.18" />
              <path d="M8 220c4-58 42-86 92-86s88 28 92 86z" fillOpacity="0.18" />
            </svg>
            <span className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand-300/35 bg-abyss/70 px-3.5 py-1.5 text-[13px] font-medium text-brand-100">Photo coming soon</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function BriefWebinarView() {
  const crumbs: Crumb[] = [{ name: "Home", href: "/" }, { name: "Webinars", href: "/webinars" }, { name: W.title }];
  const url = `${SITE}${W.href}`;
  const organizer = { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Soothsayer Analytics", url: SITE };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: `${SITE}${c.href}` } : {}) })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Event",
      name: W.title,
      description: W.abstract.paras[0],
      url,
      startDate: W.startDate,
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@type": "VirtualLocation", url },
      image: `${SITE}/opengraph-image.jpg`,
      organizer,
      performer: { "@type": "Person", name: W.speaker.name, jobTitle: "Delivery Head and Advisor", worksFor: organizer, description: W.speaker.bio },
      audience: W.who.items.map((a) => ({ "@type": "Audience", audienceType: a })),
    },
  ];

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      {/* hero: the five parts of the brief, flowing from a blueprint into something "Buildable" */}
      <section id="brief-hero" className="relative isolate overflow-hidden bg-[#02090d] text-white">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(55%_65%_at_75%_52%,rgb(0_180_216/0.09),transparent_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_60%_45%,transparent_45%,rgb(0_0_0/0.55)_100%)]" />
          <Mesh />
        </div>
        <div className="container-page pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-28">
          <Breadcrumb crumbs={crumbs} />
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:gap-8 xl:gap-10">
            <div className="min-w-0">
              <Reveal y={12}>
                <p className="inline-block rounded-full border border-brand-300/30 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100">{W.label}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-4 break-words tracking-[-0.04em] text-white">
                  <span className="block text-[48px] font-semibold leading-[0.96] xs:text-[58px] sm:text-[78px] lg:text-[64px] xl:text-[82px]">{W.titleLead}</span>{" "}
                  <span className="mt-4 block text-[25px] font-medium leading-[1.1] tracking-[-0.025em] text-brand-300 [text-shadow:0_0_40px_rgb(0_180_216/0.45)] sm:text-[34px] lg:text-[29px] xl:text-[35px]">{W.titleRest}</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 text-[18px] leading-[1.45] text-white/75 sm:text-[21px]">{W.subtitle}</p>
                <div className="mt-6 flex max-w-[540px] items-stretch overflow-hidden rounded-[16px] border border-white/15 bg-white/[0.04]">
                  <div aria-hidden className="grid w-[92px] shrink-0 place-content-center bg-brand text-center text-on-brand">
                    <span className="text-[13px] font-medium">January</span>
                    <span className="font-display text-[46px] font-semibold leading-none">27</span>
                  </div>
                  <div className="min-w-0 px-4 py-3.5 sm:px-5">
                    <p className="text-[15px] font-medium text-white sm:text-[16px]">{W.date}</p>
                    <p className="mt-1 text-[15px] text-white/75">{W.time}, {W.format.toLowerCase()}</p>
                  </div>
                </div>
                <TimeZonePicker iso={W.startDate} className="mt-4 max-w-[540px]" />
              </Reveal>
              <Reveal delay={0.2} className="mt-7">
                <a href="#register" className="group inline-flex min-h-[58px] w-full items-center justify-center gap-4 rounded-[14px] bg-brand px-9 text-[17px] font-semibold text-on-brand shadow-[0_0_38px_-8px_var(--color-brand)] transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:bg-brand-300 hover:shadow-[0_0_50px_-6px_var(--color-brand)] active:translate-y-0 active:scale-[0.98] sm:w-auto">
                  {REGISTER}
                  <svg aria-hidden viewBox="0 0 24 24" className="size-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
                </a>
              </Reveal>
            </div>
            <Reveal delay={0.2} y={24} className="min-w-0">
              <BriefFlow />
            </Reveal>
          </div>
        </div>
      </section>

      {/* abstract */}
      <Section reveal={false}>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
          <div className="min-w-0">
            <Heading>{W.abstract.heading}</Heading>
            <p className="mt-6 text-[19px] leading-[1.6] text-ink sm:text-[21px]">{W.abstract.paras[0]}</p>
            <p className="mt-5 border-t border-line pt-5 text-[16px] leading-[1.7] text-ink-soft sm:text-[17px]">{W.abstract.paras[1]}</p>
          </div>
          <Reveal className="min-w-0"><Tangle /></Reveal>
        </div>
      </Section>

      {/* takeaways: five pages that stack as the reader scrolls. No overflow clipping, or sticky stops working. */}
      <Section tone="mist" reveal={false}>
        <div className="text-center"><Heading>{W.takeaways.heading}</Heading></div>
        <ol className="mx-auto mt-10 max-w-[900px] space-y-5 sm:mt-14 sm:space-y-8">
          {W.takeaways.items.map((t, i) => (
            <li
              key={t.title}
              style={{ top: `${96 + i * 14}px` }}
              className={cn(
                "sticky flex flex-col gap-4 rounded-[20px] border p-6 shadow-[0_-12px_40px_-24px_rgb(6_26_32/0.5)] sm:min-h-[190px] sm:flex-row sm:items-center sm:gap-9 sm:p-9",
                i === 4 ? "border-brand/40 bg-abyss text-white" : "border-line bg-white text-ink",
              )}
            >
              <span aria-hidden className={cn("font-display text-[64px] font-semibold leading-none tracking-[-0.04em] sm:w-[130px] sm:text-[112px]", i === 4 ? "text-brand" : "text-brand/25")}>0{i + 1}</span>
              <span className="min-w-0 flex-1">
                <h3 className={cn("text-[23px] font-semibold leading-snug sm:text-[30px]", i === 4 ? "text-white" : "text-ink")}>{t.title}</h3>
                <p className={cn("mt-2 text-[17px] leading-[1.65] sm:text-[19px]", i === 4 ? "text-white/80" : "text-ink-soft")}>{t.text}</p>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      {/* audience: one event pass per role */}
      <Section tone="dark" edge reveal={false}>
        <div className="text-center">
          <Heading dark>{W.who.heading}</Heading>
        </div>
        <Audience items={W.who.items} />
      </Section>

      {/* speaker */}
      <Section edge>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <SpeakerPhoto />
          <div className="min-w-0">
            <p className="text-[17px] font-medium text-[#007a96]">{W.speaker.heading}</p>
            <h2 className="h-section mt-3 text-ink">{W.speaker.name}</h2>
            <p className="mt-4 text-[20px] font-medium leading-snug text-ink sm:text-[23px]">{W.speaker.designation}</p>
            <p className="mt-6 max-w-[720px] border-t border-line pt-6 text-[17px] leading-[1.75] text-ink-soft">{W.speaker.bio}</p>
          </div>
        </div>
      </Section>

      {/* registration */}
      <Section tone="dark" edge reveal={false} id="register" className="scroll-mt-20">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">{W.closing.heading}</h2>
            <p className="mt-6 text-lg leading-[1.7] text-white/80 sm:text-xl">{W.closing.text}</p>
            <div className="mt-9 rounded-[16px] border border-brand-300/25 bg-abyss px-6 pb-5 pt-2 sm:px-7">
              <dl className="divide-y divide-white/10">
                {FACTS.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-6 py-3">
                    <dt className="text-[14px] text-white/60">{f.label}</dt>
                    <dd className="text-right text-[16px] font-medium text-white">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <TimeZonePicker iso={W.startDate} className="border-t border-white/10 pt-4" />
            </div>
          </div>
          <LeadForm form="Webinar registration" topic={W.title} heading={REGISTER} submitLabel="Register" />
        </div>
      </Section>

      <RegisterBar heroId="brief-hero" title={W.titleLead.replace(/:$/, "")} meta={`${W.date}, ${W.time}`} href="#register" label={REGISTER} />
    </PageShell>
  );
}
