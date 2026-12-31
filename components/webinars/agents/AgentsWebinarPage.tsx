import { LeadForm } from "../../forms/LeadForm";
import { PageShell } from "../../page/PageShell";
import { Heading, Section } from "../../page/Shared";
import { type Crumb } from "../../services/ServicePage";
import { Reveal } from "../../ui/Reveal";
import { AGENTS_WEBINAR as W } from "@/data/agents-webinar";
import { JsonLd } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { TimeZonePicker } from "../TimeZonePicker";
import { RegisterBar, ScrollWords, TakeawayRoute } from "./Interactions";
import { Audience } from "./Audience";
import { AgentsHero } from "./AgentsHero";

const REGISTER = "Register for the webinar";

const FACTS = [
  { label: "Date", value: W.date },
  { label: "Time", value: W.time },
  { label: "Duration", value: W.duration },
  { label: "Format", value: W.format },
];

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function AgentsWebinarView() {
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
      description: W.abstract.lead,
      url,
      // only once the client has confirmed it
      ...(W.startDate ? { startDate: W.startDate } : {}),
      duration: "PT1H",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@type": "VirtualLocation", url },
      image: `${SITE}/opengraph-image.jpg`,
      organizer,
      performer: { "@type": "Person", name: W.speaker.name, jobTitle: "Advisor", worksFor: organizer, description: W.speaker.bio },
      audience: W.who.items.map((a) => ({ "@type": "Audience", audienceType: a.title })),
    },
  ];

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      <AgentsHero crumbs={crumbs} />

      {/* abstract */}
      <Section reveal={false}>
        <h2 className="text-[17px] font-medium text-[#007a96]">{W.abstract.heading}</h2>
        <ScrollWords text={W.abstract.lead} className="mt-5 max-w-[1080px] font-display text-[28px] font-semibold leading-[1.22] tracking-[-0.015em] text-ink sm:text-[40px] lg:text-[48px]" />
        <div className="mt-12 grid gap-6 border-t border-line pt-10 text-[17px] leading-[1.75] text-ink-soft lg:grid-cols-3 lg:gap-10">
          {W.abstract.paras.map((p, i) => (
            <Reveal key={p.slice(0, 40)} delay={i * 0.08}><p>{p}</p></Reveal>
          ))}
        </div>
      </Section>

      {/* takeaways */}
      <Section tone="mist" reveal={false}>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Heading>{W.takeaways.heading}</Heading>
            <p className="mt-5 max-w-[440px] text-[19px] leading-[1.6] text-ink-soft sm:text-[21px]">{W.takeaways.intro}</p>
          </div>
          <TakeawayRoute items={W.takeaways.items} />
        </div>
      </Section>

      {/* audience */}
      <Section tone="dark" edge reveal={false}>
        <Heading dark>{W.who.heading}</Heading>
        <Reveal className="mt-10 sm:mt-12"><Audience items={W.who.items} /></Reveal>
      </Section>

      {/* speaker */}
      <Section edge>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-20">
          <div aria-hidden className="relative mx-auto grid aspect-square w-full max-w-[220px] place-items-center sm:max-w-[320px]">
            <span className="absolute inset-0 rounded-full border border-brand/15" />
            <span className="absolute inset-[9%] rounded-full border border-dashed border-brand/30" />
            <span className="absolute inset-[19%] grid place-items-center rounded-full bg-[linear-gradient(135deg,var(--color-deep),var(--color-teal-night))] font-display text-[44px] font-semibold text-brand-300 shadow-lift sm:text-[64px]">RS</span>
          </div>
          <div className="min-w-0">
            <p className="text-[17px] font-medium text-[#007a96]">{W.speaker.heading}</p>
            <h2 className="h-section mt-3 text-ink">{W.speaker.name}</h2>
            <p className="mt-4 text-[20px] font-medium leading-snug text-ink sm:text-[23px]">{W.speaker.designation}</p>
            <p className="mt-1 text-[16px] leading-snug text-ink-soft sm:text-[17px]">{W.speaker.role}</p>
            <p className="mt-6 max-w-[720px] border-t border-line pt-6 text-[17px] leading-[1.75] text-ink-soft">{W.speaker.bio}</p>
          </div>
        </div>
      </Section>

      {/* details and registration */}
      <Section tone="dark" edge reveal={false} id="register" className="scroll-mt-20">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <h2 className="h-section text-white">{W.closing.heading}</h2>
            <p className="mt-5 text-lg leading-[1.7] text-white/80 sm:text-xl">{W.closing.text}</p>
            <div className="mt-9 rounded-[16px] border border-brand-300/25 bg-abyss p-6 sm:p-7">
              <h3 className="text-[18px] font-semibold text-brand-100">{W.detailsHeading}</h3>
              <dl className="mt-3 divide-y divide-white/10">
                {FACTS.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-6 py-3">
                    <dt className="text-[14px] text-white/60">{f.label}</dt>
                    <dd className="text-right text-[16px] font-medium text-white">{upperFirst(f.value)}</dd>
                  </div>
                ))}
              </dl>
              {W.startDate && <TimeZonePicker iso={W.startDate} className="border-t border-white/10 pt-4" />}
            </div>
          </div>
          <LeadForm form="Webinar registration" topic={W.title} heading={REGISTER} submitLabel="Register" />
        </div>
      </Section>

      <RegisterBar title={W.title} meta={`${W.duration}, ${W.format.charAt(0).toLowerCase()}${W.format.slice(1)}`} href="#register" label={REGISTER} />
    </PageShell>
  );
}
