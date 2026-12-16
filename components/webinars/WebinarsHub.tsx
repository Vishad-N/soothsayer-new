import Image from "next/image";
import Link from "next/link";
import { LINKS } from "@/data/links";
import { AGENTS_WEBINAR } from "@/data/agents-webinar";
import { BRIEF_WEBINAR } from "@/data/brief-webinar";
import { ADVISORY, HUB, WEBINARS, YEARS, pastWebinars, upcomingWebinars, webinarHref } from "@/data/webinars";
import { PageShell } from "../page/PageShell";
import { ContactBand, Heading, Section } from "../page/Shared";
import { Breadcrumb } from "../services/ServicePage";
import { TrustedBy } from "../TrustedBy";
import { CountUp } from "../ui/CountUp";
import { ArrowRight } from "../ui/Icons";
import { KeycapButton } from "../ui/KeycapButton";
import { Reveal } from "../ui/Reveal";
import { CoverFlow } from "./CoverFlow";
import { ArchiveGrid, type ArchiveItem } from "./ArchiveGrid";
import { CalendarArt } from "./CalendarArt";
import { QuickAnswers } from "./QuickAnswers";
import { QA } from "@/data/webinars";
import { SITE } from "@/lib/site";


export function WebinarsHubView() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Webinars" }];
  // the next session has no confirmed date yet, so it is listed from its own file
  const upcoming = [
    { href: BRIEF_WEBINAR.href, title: BRIEF_WEBINAR.title, date: BRIEF_WEBINAR.hubDate },
    { href: AGENTS_WEBINAR.href, title: AGENTS_WEBINAR.title, date: `Date ${AGENTS_WEBINAR.date}` },
    ...upcomingWebinars().map((w) => ({ href: webinarHref(w.slug), title: w.title, date: w.date })),
  ];
  const past = pastWebinars();
  const items: ArchiveItem[] = past.map(({ slug, title, date, year, subtitle, hero, cover }) => ({ slug, title, date, year, subtitle, hero, cover }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: `${SITE}${c.href}` } : {}) })),
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* hero */}
      <section className="relative isolate overflow-hidden bg-abyss text-white">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(90%_100%_at_72%_45%,#0b3a44_0%,#061f26_55%,#04141a_90%)]" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_80%_80%_at_70%_40%,#000,transparent_80%)]" />
          <div className="absolute right-[-10%] top-1/2 h-[520px] w-[640px] max-w-[120vw] -translate-y-1/2 rounded-full bg-brand/25 blur-[130px]" />
        </div>
        <div className="container-page pb-24 pt-28 sm:pb-28 sm:pt-32 lg:pb-36 lg:pt-36">
          <Breadcrumb crumbs={crumbs} />
          <div className="mt-8 grid items-center gap-12 lg:mt-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <div>
              <Reveal y={12}>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100 backdrop-blur-md">
                  <span className="size-2 rounded-full bg-brand shadow-[0_0_10px_var(--color-brand)]" />
                  {HUB.eyebrow}
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] text-white xs:text-[42px] sm:text-[52px] xl:text-[58px]">
                  {HUB.h1.split(" ").slice(0, -1).join(" ")} <span className="hub-accent">{HUB.h1.split(" ").slice(-1)[0]}</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-[620px] text-[16px] leading-[1.7] text-white/80 sm:text-[18px]">{HUB.body}</p>
              </Reveal>
              <Reveal delay={0.2} className="mt-7">
                <KeycapButton href="#briefings" fullWidthMobile>{HUB.cta}</KeycapButton>
              </Reveal>
              <Reveal delay={0.28} className="mt-9">
                <dl className="flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-5">
                  <div><dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">Briefings</dt><dd className="mt-1 font-display text-[28px] font-semibold leading-none text-white"><CountUp value={WEBINARS.length} /></dd></div>
                  <div><dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">Latest</dt><dd className="mt-1 text-[15px] font-medium text-brand-100">{WEBINARS[0].date}</dd></div>
                </dl>
              </Reveal>
            </div>
            <Reveal delay={0.2} y={24}><CoverFlow items={WEBINARS.filter((w): w is typeof w & { hero: string } => !!w.hero).slice(0, 6).map(({ slug, title, date, hero }) => ({ slug, title, date, hero }))} /></Reveal>
          </div>
        </div>
      </section>

      <TrustedBy title={HUB.trusted} />

      {/* calendar */}
      <Section id="upcoming" className="scroll-mt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16">
          <div>
            <Heading>{HUB.calendar.title}</Heading>
            <p className="mt-5 max-w-[560px] text-lg leading-[1.65] text-ink-soft">{HUB.calendar.intro}</p>
            {upcoming.length === 0 ? (
              <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-mist px-5 py-3 text-[16px] font-medium text-ink">
                <span aria-hidden className="size-2.5 rounded-full bg-brand" />
                {HUB.calendar.empty}
              </p>
            ) : (
              <ul className="mt-8 space-y-3">
                {upcoming.map((w) => (
                  <li key={w.href}>
                    <Link href={w.href} className="group flex min-h-[64px] items-center justify-between gap-4 rounded-[12px] border border-line bg-white px-5 py-3 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lift">
                      <span><span className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#007a96]">{w.date}</span><span className="block text-[17px] font-semibold text-ink">{w.title}</span></span>
                      <ArrowRight className="size-4 shrink-0 text-[#007a96] transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <CalendarArt className="mx-auto h-auto w-full max-w-[360px]" />
        </div>
      </Section>

      {/* archive */}
      <Section tone="mist" id="briefings" className="scroll-mt-20" beforeDark>
        <Heading sub={HUB.archive.sub}>{HUB.archive.title}</Heading>
        <p className="mt-5 max-w-[720px] text-lg leading-[1.65] text-ink-soft">{HUB.archive.intro}</p>
        <div className="mt-10"><ArchiveGrid items={items} years={YEARS} /></div>
      </Section>

      {/* foundation stats + quick answers */}
      <Section tone="dark" edge reveal={false}>
        <Reveal>
          <Heading dark>{HUB.foundation.title}</Heading>
          <p className="mt-5 max-w-[760px] text-lg leading-[1.7] text-white/80 sm:text-xl">{HUB.foundation.body}</p>
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {HUB.foundation.stats.map((s) => (
            <li key={s.label} className="relative overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.05] p-6 sm:p-7">
              <svg aria-hidden viewBox="0 0 80 80" className="pointer-events-none absolute right-0 top-0 size-20 text-brand-300 opacity-20"><g fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="80" cy="0" r="30" /><circle cx="80" cy="0" r="50" /><circle cx="80" cy="0" r="70" /></g></svg>
              <p className="font-display text-[48px] font-semibold leading-none tracking-[-0.02em] text-white"><CountUp value={s.value} suffix={s.suffix} /></p>
              <h3 className="mt-4 text-[19px] font-semibold text-brand-100">{s.label}</h3>
              <p className="mt-2 text-[15px] leading-[1.65] text-white/75">{s.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-24 border-t border-white/10 pt-20">
          <p className="max-w-[640px] text-lg leading-[1.6] text-white/75">{QA.intro}</p>
          <h2 className="h-section mt-3 text-white">{QA.title}</h2>
          <div className="mt-10"><QuickAnswers /></div>
        </div>
      </Section>

      <ContactBand
        title={ADVISORY.title}
        text={ADVISORY.text}
        cta={ADVISORY.button}
        href={LINKS.booking}
        secondary={{ label: "Prefer to write to us?", href: LINKS.contact }}
      />
    </PageShell>
  );
}
