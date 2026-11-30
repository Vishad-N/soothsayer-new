/* eslint-disable @next/next/no-img-element */
import { LINKS } from "@/data/links";
import { cn, linkProps } from "@/lib/cn";
import { LeadForm } from "../forms/LeadForm";
import { Glyph, Section } from "../page/Shared";
import { LinkButton } from "../ui/Button";
import { KeycapButton } from "../ui/KeycapButton";
import { ArrowRight, Facebook, Instagram, LinkedIn, XLogo } from "../ui/Icons";
import { DraftTabs, ShowMore } from "./Interactive";
import {
  CapabilityCards, CaseCards, DRAFTS, DraftHero, LogoWall, MediaGrid, MediaTabs, MoreButton, QuoteCards, ServiceBoxes, Title, type DraftSlug,
} from "./parts";

const P = DRAFTS.pages;
const CARD = "rounded-[16px] border border-line bg-white shadow-card";
const GRID3 = "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

/** The live pages show share icons without destinations, so they are shown the same way. */
function Share({ label }: { label: string }) {
  return (
    <p className="mt-8 flex items-center gap-4 text-[14.5px] text-ink-soft">
      {label}
      {[Facebook, Instagram, XLogo, LinkedIn].map((Icon, i) => (
        <span key={i} aria-hidden className="grid size-9 place-items-center rounded-full border border-line text-[#0f5568]">
          <Icon className="size-4" />
        </span>
      ))}
    </p>
  );
}

function DemosBlock({ d, tone = "mist" }: { d: typeof P.home.demos; tone?: "mist" | "light" }) {
  return (
    <Section tone={tone} reveal={false}>
      <Title eyebrow={d.eyebrow} title={d.title} text={d.text} />
      <div className="mt-10"><MediaTabs name={d.title} tabs={d.tabs} /></div>
      <MoreButton href={d.more} />
    </Section>
  );
}

function CasesBlock({ d, tone = "light" }: { d: typeof P.home.cases; tone?: "mist" | "light" }) {
  return (
    <Section tone={tone} reveal={false}>
      <Title eyebrow={d.eyebrow} title={d.title} text={d.text} />
      <ul className={GRID3}><CaseCards items={d.items} /></ul>
      <MoreButton href={d.more} />
    </Section>
  );
}

/* ------------------------------------------------------------ about --- */

function About() {
  const d = P.about;
  const team = (
    <div>
      <Title title={d.team.title} />
      <div className="mt-8">
        <DraftTabs
          name={d.team.title}
          labels={d.team.groups.map((g) => g.label)}
          panes={d.team.groups.map((g) => (
            <ShowMore key={g.label} step={8} label="See More" className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {g.people.map((p, i) => (
                <li key={`${p.name}-${i}`} className={cn(CARD, "overflow-hidden")}>
                  <div className="aspect-square bg-mist">
                    <img src={p.image} alt="" loading="lazy" className="size-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-[16px] font-semibold leading-snug text-ink">{p.name}</h3>
                    {p.role && <p className="mt-1 text-[13.5px] text-ink-soft">{p.role}</p>}
                  </div>
                </li>
              ))}
            </ShowMore>
          ))}
        />
      </div>
    </div>
  );
  return (
    <>
      <DraftHero title={d.crumb} />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {d.mission.map((m, i) => (
            <li key={m.title} className="relative overflow-hidden rounded-[18px] bg-[linear-gradient(150deg,#0f5568,#08222c)] p-8 text-white sm:p-10">
              <Glyph name={i ? "compass" : "flag"} className="size-9 text-brand-300" />
              <h2 className="mt-5 text-[28px] font-semibold">{m.title}</h2>
              <p className="mt-3 text-[17px] leading-[1.7] text-white/85">{m.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="mist">
        <Title eyebrow={d.about.eyebrow} title={d.about.title} />
        <div className="mx-auto mt-6 max-w-[760px] space-y-4 text-center text-[17px] leading-[1.75] text-ink-soft">
          {d.about.text.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {d.about.stats.map((s) => (
            <li key={s.label} className={cn(CARD, "p-6 text-center")}>
              <p className="font-display text-[40px] font-semibold leading-none text-[#007a96]">{s.value}</p>
              <p className="mt-3 text-[15px] text-ink-soft">{s.label}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section reveal={false}>
        <DraftTabs
          name="About sections"
          labels={d.tabLabels}
          panes={[
            team,
            ...d.logoTabs.map((t) => (
              <div key={t.title}>
                <Title title={t.title} />
                <div className="mt-10"><LogoWall logos={t.logos} /></div>
              </div>
            )),
            <div key="testimonials">
              <Title title={d.testimonials.title} />
              <QuoteCards items={d.testimonials.items} />
            </div>,
          ]}
        />
      </Section>
    </>
  );
}

/* --------------------------------------------------------- services --- */

function AiServices() {
  const d = P["ai-services"];
  return (
    <>
      <DraftHero eyebrow={d.intro.eyebrow} title={d.intro.title} text={d.intro.text}>
        <div className="mt-9"><KeycapButton href={d.intro.button.href}>{d.intro.button.label}</KeycapButton></div>
      </DraftHero>
      <Section tone="mist">
        <h2 className="sr-only">{d.crumb}</h2>
        <ServiceBoxes items={d.services} />
      </Section>
      <DemosBlock d={d.demos} tone="light" />
      <CasesBlock d={d.cases} tone="mist" />
    </>
  );
}

function AiServicesInner() {
  const d = P["ai-services-inner"];
  return (
    <>
      <DraftHero eyebrow={d.crumb} title={d.intro.title} text={d.intro.text} />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[30px] font-semibold leading-tight text-ink sm:text-[40px]">{d.detail.title}</h2>
            <p className="mt-5 text-[17px] leading-[1.75] text-ink-soft">{d.detail.text}</p>
            <ul className="mt-8 space-y-3">
              {d.detail.points.map((t) => (
                <li key={t} className={cn(CARD, "flex items-center gap-3 p-4 text-[16px] font-medium text-ink")}>
                  <Glyph name="check" className="size-6 shrink-0 text-brand" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <img src={d.detail.image} alt="" loading="lazy" className="w-full rounded-[22px] shadow-lift" />
        </div>
        <div className="mt-14 space-y-5 border-l-4 border-brand pl-6 text-[18px] leading-[1.75] text-ink-soft">
          {d.closing.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
        </div>
      </Section>
    </>
  );
}

function Bespoke() {
  const d = P["bespoke-ai-capabilities"];
  return (
    <>
      <DraftHero eyebrow={d.intro.eyebrow} title={d.intro.title} text={d.intro.text} />
      <Section tone="mist" reveal={false}>
        <h2 className="sr-only">{d.crumb}</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><CapabilityCards items={d.items} /></ul>
      </Section>
    </>
  );
}

/* ------------------------------------------------------------ blogs --- */

function Blogs() {
  const d = P.blogs;
  return (
    <>
      <DraftHero title={d.crumb} />
      <Section reveal={false}>
        <article className={cn(CARD, "grid overflow-hidden lg:grid-cols-[1.3fr_1fr]")}>
          <img src={d.featured.image} alt="" className="size-full min-h-[260px] object-cover" />
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-[12px] font-semibold text-[#00657d]">{d.featured.category}</span>
            <h2 className="mt-4 text-[26px] font-semibold leading-snug text-ink sm:text-[32px]">{d.featured.title}</h2>
            <p className="mt-4 text-[15px] text-ink-soft">{d.featured.date}</p>
          </div>
        </article>
        <div className="mt-14">
          <DraftTabs
            name={d.crumb}
            labels={d.tabs.map((t) => t.label)}
            panes={d.tabs.map((t) => <MediaGrid key={t.label} items={t.items} />)}
          />
        </div>
      </Section>
    </>
  );
}

function BlogInner() {
  const d = P["blog-inner"];
  return (
    <>
      <DraftHero eyebrow={d.crumb} title={d.post.title} text={d.post.byline} />
      <Section reveal={false}>
        <article className="mx-auto max-w-[820px]">
          <img src={d.post.image} alt="" className="aspect-video w-full rounded-[18px] border border-line bg-mist object-cover" />
          <Share label={d.post.share} />
          <div className="mt-8 space-y-5 text-[17.5px] leading-[1.8] text-ink-soft">
            {d.post.body.map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </article>
      </Section>
      <Section tone="mist">
        <Title title={d.others.title} />
        <div className="mt-10"><MediaGrid items={d.others.items} /></div>
        <MoreButton href={d.others.more} />
      </Section>
    </>
  );
}

/* ----------------------------------------------------- case studies --- */

function CaseList() {
  const d = P["case-studies"];
  return (
    <>
      <DraftHero title={d.crumb} />
      <Section tone="mist" reveal={false}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><CaseCards items={d.items} /></ul>
      </Section>
    </>
  );
}

function CaseInner() {
  const d = P["case-studies-inner"];
  return (
    <>
      <DraftHero eyebrow={d.crumb} title={d.study.title} />
      <Section reveal={false}>
        <article className="mx-auto max-w-[860px]">
          <img src={d.study.image} alt="" className="w-full rounded-[18px] shadow-lift" />
          <Share label={d.study.share} />
          <h2 className="h-section mt-10">{d.study.heading}</h2>
          <div className="mt-6 space-y-5 text-[17.5px] leading-[1.8] text-ink-soft">
            {d.study.body.map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </article>
      </Section>
    </>
  );
}

/* ---------------------------------------------------------- contact --- */

function Contact() {
  const d = P.contact;
  return (
    <>
      <DraftHero eyebrow={d.crumb} title={d.heading}>
        <div className="mt-10 w-full max-w-[820px]">
          <LeadForm form="Contact page enquiry" submitLabel="Get in Touch" />
        </div>
        <p className="mt-8 text-white/80">
          <span className="mr-3 font-display text-xl font-semibold text-white">{d.join.title}</span>
          <a {...linkProps(LINKS.careers)} className="inline-flex min-h-11 items-center gap-2 text-brand-300 underline underline-offset-4 hover:text-white">
            {d.join.link} <ArrowRight className="size-4" />
          </a>
        </p>
      </DraftHero>
      <Section tone="mist">
        <ul className="grid gap-5 md:grid-cols-3">
          {d.offices.map((o) => (
            <li key={o.logo} className={cn(CARD, "flex flex-col items-center p-7 text-center")}>
              <span className="flex h-16 items-center"><img src={o.logo} alt="" loading="lazy" className="max-h-14 max-w-[190px] object-contain" /></span>
              <p className="mt-5 text-[16px] font-medium text-ink">{o.phone}</p>
              {/* shown as published; the address itself is the part without spaces that holds the @ */}
              <a href={`mailto:${o.email.split(" ").find((x) => x.includes("@"))}`} className="mt-1 inline-flex min-h-11 items-center text-[15px] text-[#007a96] [overflow-wrap:anywhere] hover:text-ink">{o.email}</a>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <Title title={d.locations.title} />
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.25fr_1fr]">
          <img src={d.locations.image} alt="" loading="lazy" className="w-full rounded-[18px]" />
          <ul className="space-y-3">
            {d.locations.items.map((l) => (
              <li key={l.region} className={cn(CARD, "p-5")}>
                <h3 className="text-[17px] font-semibold text-ink">{l.region}</h3>
                <p className="mt-1 text-[15px] leading-normal text-ink-soft">{l.address}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}

/* ------------------------------------------------------------ demos --- */

function Demos() {
  const d = P.demos;
  return (
    <>
      <DraftHero title={d.crumb} />
      <Section tone="mist" reveal={false}>
        <DraftTabs
          name={d.crumb}
          labels={d.tabs.map((t) => t.label)}
          panes={d.tabs.map((t) => <MediaGrid key={t.label} items={t.items} />)}
        />
      </Section>
    </>
  );
}

/* ------------------------------------------------------- industries --- */

function Industries() {
  const d = P.industries;
  return (
    <>
      <DraftHero title={d.crumb} text={d.text} />
      <Section tone="mist" reveal={false}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {d.items.map((i) => (
            <li key={i.title} className={cn(CARD, "flex flex-col overflow-hidden")}>
              <div className="h-48 shrink-0 overflow-hidden bg-[linear-gradient(150deg,#e3f7fc,#f7fdfe)] p-6">
                <img src={i.image} alt="" loading="lazy" className="size-full object-contain" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-[21px] font-semibold leading-snug text-ink">{i.title}</h2>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-soft">{i.text}</p>
                {i.href && <div className="mt-auto pt-5"><LinkButton href={i.href} size="sm">{i.cta}</LinkButton></div>}
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

function IndustryInner() {
  const d = P["industries-inner"];
  return (
    <>
      <DraftHero eyebrow={d.crumb} title={d.hero.title} text={d.hero.text} />
      <Section>
        <img src={d.hero.image} alt="" className="w-full rounded-[22px] shadow-lift" />
        <div className="mt-16">
          <Title title={d.solutions.title} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.solutions.items.map((t, i) => (
              <li key={i} className={cn(CARD, "flex items-center gap-3 p-5 text-[15.5px] font-medium leading-snug text-ink")}>
                <Glyph name="check" className="size-6 shrink-0 text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section tone="mist">
        <Title title={d.uses.title} />
        <ul className={GRID3}>
          {d.uses.items.map((u, i) => (
            <li key={i} className={cn(CARD, "p-7")}>
              <Glyph name="bolt" className="size-8 text-brand" />
              <h3 className="mt-5 text-[19px] font-semibold leading-snug text-ink">{u.title}</h3>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-soft">{u.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <CasesBlock d={d.cases} />
    </>
  );
}

/* ------------------------------------------------------------- home --- */

function Home() {
  const d = P.home;
  return (
    <>
      <DraftHero title={d.hero.title}>
        <ul className="mt-12 grid w-full max-w-[1040px] gap-4 text-left md:grid-cols-3">
          {d.hero.slides.map((s, i) => (
            <li key={s.title} className="rounded-[14px] border border-white/12 bg-white/[0.05] p-6 backdrop-blur-md">
              <span aria-hidden className="font-mono text-sm tracking-widest text-brand-300">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-3 text-[20px] font-semibold leading-snug text-white">{s.title}</h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-white/75">{s.text}</p>
            </li>
          ))}
        </ul>
      </DraftHero>

      <Section>
        <h2 className="mb-8 text-center text-[15px] font-medium text-ink-soft">{d.clients.title}</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {d.clients.logos.map((src) => (
            <li key={src} className="grid h-20 place-items-center rounded-[12px] border border-line bg-white p-3">
              <img src={src} alt="" loading="lazy" className="max-h-full max-w-full object-contain grayscale" />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" reveal={false}>
        <Title eyebrow={d.capabilities.eyebrow} title={d.capabilities.title} text={d.capabilities.text} />
        <div className="mt-10">
          <ShowMore step={4} label="Load More" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><CapabilityCards items={d.capabilities.items} /></ShowMore>
        </div>
        <MoreButton href={d.capabilities.button.href} label={d.capabilities.button.label} />
      </Section>

      <Section reveal={false}>
        <DraftTabs
          name="Our expertise"
          labels={d.competency.map((c) => c.tab)}
          panes={d.competency.map((c) => (
            <div key={c.tab} className="grid items-center gap-10 lg:grid-cols-2">
              <img src={c.image} alt="" loading="lazy" className="w-full rounded-[22px] shadow-lift" />
              <div>
                <h2 className="h-section">{c.title}</h2>
                <p className="mt-4 text-[17px] leading-[1.7] text-ink-soft">{c.text}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {c.points.map((t) => (
                    <li key={t} className={cn(CARD, "flex items-center gap-3 p-4 text-[15px] font-medium leading-snug text-ink")}>
                      <Glyph name="check" className="size-5 shrink-0 text-brand" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        />
      </Section>

      <Section tone="mist">
        <Title eyebrow={d.journey.eyebrow} title={d.journey.title} text={d.journey.text} />
        <ol className={GRID3}>
          {d.journey.steps.map((s) => (
            <li key={s.number} className={cn(CARD, "flex flex-col overflow-hidden")}>
              <div className="flex items-center gap-4 bg-[linear-gradient(120deg,#0f5568,#0a3342)] p-5 text-white">
                <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-white"><img src={s.icon} alt="" loading="lazy" className="size-7" /></span>
                <p className="font-display text-[18px] font-semibold uppercase tracking-wide">
                  <span className="mr-2 font-mono text-sm text-brand-300">{s.number}</span>
                  {s.stage}
                </p>
              </div>
              <div className="flex-1 p-6">
                <h3 className="text-[19px] font-semibold leading-snug text-ink">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft">{s.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.points.map((t) => <li key={t} className="rounded-full border border-line bg-mist px-3 py-1.5 text-[12.5px] text-ink-soft">{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-10 max-w-[680px] text-center text-[16px] leading-[1.65] text-ink-soft">{d.journey.footnote}</p>
      </Section>

      <Section tone="dark" edge beforeDark>
        <h2 className="h-section text-center">{d.stats.title}</h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {d.stats.items.map((s) => (
            <li key={s.label} className="rounded-[16px] border border-white/12 bg-white/[0.05] p-6 text-center">
              <p className="font-display text-[40px] font-semibold leading-none text-brand-300">{s.value}</p>
              <p className="mt-4 text-[15px] leading-[1.6] text-white/75">{s.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section edge reveal={false}>
        <Title eyebrow={d.impact.eyebrow} title={d.impact.title} text={d.impact.text} />
        <div className="mt-10">
          <DraftTabs
            name={d.impact.title}
            labels={d.impact.tabs.map((t) => t.label)}
            panes={d.impact.tabs.map((t) => (
              <ul key={t.label} className="grid gap-5 md:grid-cols-3">
                {t.points.map((p) => (
                  <li key={p.value + p.text} className={cn(CARD, "p-7 text-center")}>
                    <h3 className="text-[28px] font-semibold leading-tight text-[#007a96]">{p.value}</h3>
                    <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-soft">{p.text}</p>
                  </li>
                ))}
              </ul>
            ))}
          />
        </div>
      </Section>

      <Section tone="mist">
        <Title eyebrow={d.services.eyebrow} title={d.services.title} text={d.services.text} />
        <ServiceBoxes items={d.services.items} />
        <MoreButton href={d.services.button.href} label={d.services.button.label} />
      </Section>

      <Section tone="dark" edge beforeDark>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="flex flex-wrap items-center gap-4 font-display text-[34px] font-semibold">
              {d.augent.kicker}
              <img src={d.augent.logo} alt="AuGENT" className="h-10 w-auto" />
            </p>
            <h2 className="mt-5 text-[24px] font-semibold leading-snug"><span className="text-gold-light">{d.augent.badgeStrong}</span>{d.augent.badge}</h2>
            {d.augent.text.map((t) => <p key={t.slice(0, 30)} className="mt-4 text-[17px] leading-[1.7] text-white/80">{t}</p>)}
          </div>
          <img src={d.augent.image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-[18px] border border-white/12 bg-white/[0.04] object-cover" />
        </div>
      </Section>

      <DemosBlock d={d.demos} />
      <CasesBlock d={d.cases} />
      <Section tone="mist"><QuoteCards items={d.testimonials} /></Section>
    </>
  );
}

export const DRAFT_VIEWS: Record<DraftSlug, () => React.ReactNode> = {
  home: Home,
  about: About,
  "ai-services": AiServices,
  "ai-services-inner": AiServicesInner,
  "bespoke-ai-capabilities": Bespoke,
  blogs: Blogs,
  "blog-inner": BlogInner,
  "case-studies": CaseList,
  "case-studies-inner": CaseInner,
  contact: Contact,
  demos: Demos,
  industries: Industries,
  "industries-inner": IndustryInner,
};
