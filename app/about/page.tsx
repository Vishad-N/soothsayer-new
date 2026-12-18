import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Backdrop } from "@/components/ported/Backdrop";
import { PageShell } from "@/components/page/PageShell";
import { LinkButton } from "@/components/ui/Button";
import { ContactBand } from "@/components/page/Shared";
import { CtaCity } from "@/components/ported/CtaCity";
import { Divider } from "@/components/ported/Divider";
import { Testimonials } from "@/components/Testimonials";
import { PeopleTabs } from "@/components/ported/about/PeopleTabs";
import { AboutHero } from "@/components/ported/about/AboutHero";
import { Button } from "@/components/ported/ui/Button";
import { Head } from "@/components/ported/ui/Head";
import { SmartLink } from "@/components/ported/ui/SmartLink";
import { CLIENTS, CLIENTS_AMERICAS, CLIENTS_EMEA, PARTNER_OFFICES, TEAM, WORK_OFFICES } from "@/lib/data";
import { ABOUT_TESTIMONIALS, ADVISORS, MENTORS, PARTNERS } from "@/data/about";
import { getArticleList } from "@/lib/content";
import { getPublishedNews } from "@/lib/news";
import { ClientWall } from "@/components/ported/about/ClientWall";
import { Milestones } from "@/components/ported/about/Milestones";
import { JsonLd, teamLd } from "@/lib/schema";
import "../ported.css";
import "./about.css";

/* the client's one-liners for each group of people (December 2026) */
const LINES = {
  core: "The people who lead our strategy, our science and every engagement we deliver.",
  mentors: "Scientists and academics who sharpen our methods and challenge our thinking.",
  advisors: "Industry leaders who guide our direction in the markets and industries we serve.",
  clients: "Enterprises across the Americas, Europe, the Middle East and Africa that trust us to put AI to work.",
  partners: "Technology, academic and industry partners who extend what we can deliver for our clients.",
  testimonials: "What our clients say about working with us, in their own words.",
} as const;

const DESCRIPTION = "An AI company working since 2014, with its headquarters in Detroit. Meet our core team, mentors and advisors, the enterprises that trust us, our partners and what clients say about working with us.";

export const metadata: Metadata = {
  title: { absolute: "About us | Soothsayer Analytics" },
  alternates: { canonical: "/about" },
  description: DESCRIPTION,
  openGraph: { title: "About us | Soothsayer Analytics", description: DESCRIPTION, url: "/about", type: "website" },
  twitter: { card: "summary_large_image", title: "About us | Soothsayer Analytics", description: DESCRIPTION },
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 712;

const ROLLS: [string, readonly string[]][] = [["Americas", CLIENTS_AMERICAS], ["Europe, Middle East and Africa", CLIENTS_EMEA]];

/* each person gets their own pattern of rings, so the list reads as a set without photographs */
function Avatar({ name, index }: { name: string; index: number }) {
  const parts = name.replace("Dr. ", "").split(/\s+/);
  return (
    <div className="av" aria-hidden="true">
      <svg viewBox="0 0 300 300">
        {Array.from({ length: 6 }, (_, k) => (
          <circle key={k} cx="150" cy="150" r={40 + k * (18 + index * 3)} fill="none" stroke="currentColor"
            strokeWidth={k % 2 ? 1.2 : 3} strokeDasharray={`${(index + 1) * k * 5 + 6} ${k * 3 + index * 4}`} />
        ))}
      </svg>
      <b>{parts[0][0] + parts[parts.length - 1][0]}</b>
    </div>
  );
}

export default async function AboutPage() {
  const [news, articles] = await Promise.all([getPublishedNews(), getArticleList("mediaArticle")]);
  /* the short headlines picked for this page, with each article's own date and picture */
  const milestones = news.flatMap(({ slug, title }) => {
    const article = articles.find((a) => a.slug === slug);
    return article?.publishedAt ? [{ slug, title, date: article.publishedAt, cover: article.cover }] : [];
  });
  return (
    <PageShell>
    <JsonLd data={teamLd(TEAM)} />
    <div className="sm p-about">
      <section className="hero h-about s-deep">
        <CtaCity />
        <AboutHero />
      </section>

      <Divider to="white" />

      <section className="s s-white">
        <Backdrop kind="mesh" seed={seed(1)} variant="right" className="vx-right" />
        <div className="wrap belief">
          <h2>We see AI as the biggest opportunity to create competitive advantage</h2>
          <div>
            <p>That belief shapes how we work. A model is only useful when the people it was built for trust it and use it, so we plan for adoption from the first conversation.</p>
            <p>
              Our work runs from AI strategy and Proof of Value to delivery, managed services and training for your teams. We also build our own platforms,{" "}
              <SmartLink href="/solutions/augent">AuGENT</SmartLink>, <SmartLink href="/solutions/avantiq">AvantiQ</SmartLink> and{" "}
              <SmartLink href="/solutions/arcfolios">ArcFolios</SmartLink>, so every engagement starts on a foundation that already works.
            </p>
          </div>
        </div>
        <div className="wrap">
          <dl className="orbits">
            <div><dd>12+</dd><dt>years in business</dt></div>
            <div><dd>75+</dd><dt>global clients</dt></div>
            <div><dd>100+</dd><dt>AI solutions deployed</dt></div>
            <div><dd>120+</dd><dt>AI engineers</dt></div>
            <div><dd>5+</dd><dt>countries we operate from</dt></div>
          </dl>
        </div>
      </section>

      <Divider to="mist" />

      <section className="s s-mist grid-bg" id="people">
        <Backdrop kind="grid" seed={seed(2)} />
        <div className="wrap">
          <PeopleTabs anchor="testimonials" tabs={[
            { label: "Core team", panel: (
              <>
                <Head title="Core team" lede={LINES.core} />
                <ul className="team">
                  {TEAM.map((m, i) => (
                    <li key={m.name} style={{ "--k": i } as CSSProperties}><Avatar name={m.name} index={i} /><h3>{m.name}</h3><p>{m.role}</p></li>
                  ))}
                </ul>
              </>
            ) },
            ...([["Mentors", "mentors", MENTORS], ["Advisors", "advisors", ADVISORS]] as const).map(([group, key, people]) => ({
              label: group,
              panel: (
                <>
                  <Head title={group} lede={LINES[key]} />
                  <div className="circle">
                    <ul>
                      {people.map((person, i) => {
                        const parts = person.name.replace("Dr. ", "").split(/\s+/);
                        return (
                          <li key={person.name} style={{ "--k": i } as CSSProperties}>
                            {person.photo
                              // eslint-disable-next-line @next/next/no-img-element
                              ? <img src={person.photo} alt="" width={56} height={56} />
                              : <i aria-hidden="true">{parts[0][0] + parts[parts.length - 1][0]}</i>}
                            <span>{person.name}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </>
              ),
            })),
            { label: "Testimonials", hash: "testimonials", panel: <Testimonials bare title="Let our clients do the talking" lede={LINES.testimonials} items={ABOUT_TESTIMONIALS} /> },
          ]} />
        </div>
      </section>

      <Divider to="steel" />

      <section className="s s-steel" id="clients">
        <Backdrop kind="rings" seed={seed(3)} variant="center" className="vx-center" />
        <div className="wrap">
          <Head title="Companies we helped" lede={LINES.clients} />
          <ClientWall featured={CLIENTS} regions={ROLLS} />
        </div>
      </section>

      <Divider to="mist" />

      <section className="s s-mist dots-bg" id="partners">
        <div className="wrap">
          <Head title="Our partners" lede={LINES.partners} />
          <ul className="partner-logos">
            {PARTNERS.map(([name, file]) => (
              <li key={name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/about/partners/${file}`} alt={name} width={200} height={120} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Divider to="white" />

      <section className="s s-white">
        <div className="wrap">
          <Head title="Partnerships and milestones" lede="Selected announcements from our newsroom." />
          <Milestones items={milestones} />
          <div className="row" style={{ justifyContent: "center", marginTop: 40 }}>
            <Button href="/media">Visit the newsroom</Button>
          </div>
        </div>
      </section>

      <Divider to="ink" />

      <section className="s s-ink">
        <Backdrop kind="world" seed={seed(4)} className="vx-floor" />
        <div className="wrap">
          <Head title="Where we work" />
          <ul className="offices">
            {WORK_OFFICES.map((o) => (
              <li key={o.name}><h3>{o.name}</h3><span>{o.hq ? `${o.region} (Headquarters)` : o.region}</span>{o.address && <address>{o.address}</address>}</li>
            ))}
          </ul>
          <h3 className="partner-title">Partner offices</h3>
          <ul className="offices partner-offices">
            {PARTNER_OFFICES.map((o) => (
              <li key={o.name}><h3>{o.name}</h3><span>{o.region}</span><address>{o.address}</address></li>
            ))}
          </ul>
        </div>
      </section>

      <Divider to="mist" />

      <section className="s s-mist dots-bg">
        <div className="wrap give">
          <div>
            <h2>Beyond client work</h2>
            <p>Our philanthropy and community initiatives have their own page, including work with education-focused organizations.</p>
          </div>
          <div className="row">
            <Button href="/philanthropy">Read about philanthropy</Button>
            <LinkButton href="/careers" variant="outline-light" arrow={false}>Join the team</LinkButton>
          </div>
        </div>
      </section>
    </div>

    <ContactBand title="Work with a team that stays through production"
      text="Start with a conversation about the decision you want to improve."
      cta="Schedule a consultation" href="/contact"
      secondary={{ label: "Read the case studies", href: "/case-studies" }} />
    </PageShell>
  );
}
