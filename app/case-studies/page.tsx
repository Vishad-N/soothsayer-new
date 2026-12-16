import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { ContactBand } from "@/components/page/Shared";
import { Backdrop } from "@/components/ported/Backdrop";
import { Divider } from "@/components/ported/Divider";
import { CaseFilterProvider } from "@/components/ported/case-studies/CaseFilter";
import { Library } from "@/components/ported/case-studies/Library";
import { Themes } from "@/components/ported/case-studies/Themes";
import { Head } from "@/components/ported/ui/Head";
import { getCases } from "@/lib/content";
import "../ported.css";
import "./case-studies.css";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Case studies | Soothsayer Analytics";
  const description = `Browse ${(await getCases()).length} AI and data science case studies across manufacturing, retail, insurance, energy and healthcare.`;
  return { title: { absolute: title }, description, alternates: { canonical: "/case-studies" } };
}

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 1419;

export default async function CaseStudiesPage() {
  const cases = await getCases();
  return (
    <PageShell>
    <div className="sm p-case-studies">
      <CaseFilterProvider cases={cases}>
        <section className="s s-mist" id="library">
          <Backdrop kind="mesh" seed={seed(2)} variant="right" className="vx-right" />
          <div className="wrap">
            <div className="head">
              <h1 className="h-section">Our Case Studies</h1>
              <p>{cases.length} projects across {new Set(cases.map((c) => c.industry)).size} industries.</p>
            </div>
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
