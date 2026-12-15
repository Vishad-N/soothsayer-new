import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { ContactBand } from "@/components/page/Shared";
import { Backdrop } from "@/components/ported/Backdrop";
import { Divider } from "@/components/ported/Divider";
import { Seen } from "@/components/ported/Seen";
import { CaseFilterProvider } from "@/components/ported/case-studies/CaseFilter";
import { Chips } from "@/components/ported/case-studies/Chips";
import { DotField } from "@/components/ported/case-studies/DotField";
import { HeroSearch } from "@/components/ported/case-studies/HeroSearch";
import { Library } from "@/components/ported/case-studies/Library";
import { Themes } from "@/components/ported/case-studies/Themes";
import { Button } from "@/components/ported/ui/Button";
import { Head } from "@/components/ported/ui/Head";
import { getCases } from "@/lib/content";
import { caseHref } from "@/lib/data";
import "../ported.css";
import "./case-studies.css";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Case studies | Soothsayer Analytics";
  const description = `Browse ${(await getCases()).length} AI and data science case studies across manufacturing, retail, insurance, energy and healthcare.`;
  return { title: { absolute: title }, description, alternates: { canonical: "/case-studies" } };
}

const FEATURED = "ai-driven-electricity-and-gas-price-forecasting-for-predictive-procurement";

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 1419;

export default async function CaseStudiesPage() {
  const cases = await getCases();
  return (
    <PageShell>
    <div className="sm p-case-studies">
      <CaseFilterProvider cases={cases}>
        <section className="hero h-cs s-deep">
          <Backdrop kind="mesh" seed={seed(0)} variant="right" className="vx-right" />
          <div className="wrap">
            <div className="cs-top">
              <h1>Our Case Studies</h1>
              <p className="lede">{cases.length} projects across {new Set(cases.map((c) => c.industry)).size} industries. Point at a dot to preview a study, then select it to read it in full.</p>
            </div>
            <HeroSearch />
            <Chips />
            <DotField />
          </div>
        </section>

        <Divider to="ink" />

        <section className="s s-ink">
          <Backdrop kind="rain" seed={seed(1)} className="vx-full" />
          <div className="wrap feat">
            <div>
              <h2>Electricity and gas price forecasting for predictive procurement</h2>
              <p>A procurement services provider wanted accurate, actionable price forecasts so its own clients could secure power and gas at better cost.</p>
              <div className="row">
                <Button href={cases.some((c) => c.slug === FEATURED) ? caseHref(FEATURED) : "/contact"} kind="sky">Request the full study</Button>
              </div>
            </div>
            <figure>
              <Seen className="hubs">
                {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ "--d": i } as CSSProperties} />)}
              </Seen>
              <figcaption><strong>12</strong><span>major power generation hubs in scope, across the eastern United States and the Midwest</span></figcaption>
            </figure>
          </div>
        </section>

        <Divider to="mist" />

        <section className="s s-mist" id="library">
          <Backdrop kind="mesh" seed={seed(2)} variant="right" className="vx-right" />
          <div className="wrap">
            <Head title="The full library" lede="Search by problem, method or kind of company." />
            <Library />
          </div>
        </section>

        <Divider to="white" />

        <section className="s s-white">
          <Backdrop kind="mesh" seed={seed(3)} variant="left" className="vx-left" />
          <div className="wrap">
            <Head title="Start from the kind of problem" lede="Industries differ, but problems repeat. Pick one to search the library." />
            <Themes />
          </div>
        </section>
      </CaseFilterProvider>

    </div>

      <ContactBand title="Seen something close to your problem?"
        text="Send us the name of the case study and what is different about your situation."
        cta="Ask about a study" href="/contact"
        secondary={{ label: "How we build", href: "/bespoke-ai" }} />
    </PageShell>
  );
}
