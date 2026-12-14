import { BoardEarth } from "@/components/ported/careers/Earth";
import type { Metadata } from "next";
import Link from "next/link";
import { isHidden } from "@/lib/hidden";
import { Backdrop } from "@/components/ported/Backdrop";
import { PageShell } from "@/components/page/PageShell";
import { ContactBand } from "@/components/page/Shared";
import { Divider } from "@/components/ported/Divider";
import { DepartureBoard } from "@/components/ported/careers/DepartureBoard";
import { LocationFilter } from "@/components/ported/careers/LocationFilter";
import { RoleFilterProvider } from "@/components/ported/careers/RoleFilter";
import { RoleList } from "@/components/ported/careers/RoleList";
import { Button } from "@/components/ported/ui/Button";
import { Head } from "@/components/ported/ui/Head";
import { SmartLink } from "@/components/ported/ui/SmartLink";
import { getOpenJobs } from "@/lib/content";
import { EMAIL } from "@/lib/data";
import "../ported.css";
import "./careers.css";

export const metadata: Metadata = {
  title: { absolute: "Careers | Soothsayer Analytics" },
  alternates: { canonical: "/careers" },
  description: "Open AI, data and engineering roles in Michigan, India, Abu Dhabi and offshore.",
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 914;

const WORK = [
  { id: "predictive", name: "Forecasting", text: "Demand, price and revenue models that planners rely on." },
  { id: "vision", name: "Vision", text: "Inspection and detection from images on real production lines." },
  { id: "generative-ai", name: "Generative AI", text: "Assistants, extraction and workflows, including our AuGENT platform." },
  { id: "optimization", name: "Optimization", text: "Routing, inventory and process settings under hard constraints." },
];

export default async function CareersPage() {
  const roles = (await getOpenJobs()).map((j) => ({
    slug: j.slug, title: j.title, group: j.group, city: j.location, experience: j.experience || "See posting", board: j.board,
  }));
  return (
    <PageShell>
    <div className="sm p-careers">
      <RoleFilterProvider roles={roles}>
        <section className="hero h-car">
          <div className="wrap">
            <div className="car-top">
              <div>
                <h1>Now boarding: build AI that ships</h1>
                <p className="lede">Open roles in data science, engineering and delivery. Choose a location and the board updates.</p>
                <LocationFilter />
              </div>
              <BoardEarth />
            </div>
            <DepartureBoard />
          </div>
        </section>

        <Divider to="white" />

        <section className="s s-white" id="roles">
          <Backdrop kind="mesh" seed={seed(0)} variant="right" className="vx-right" />
          <div className="wrap">
            <Head title="Open positions" lede="Select a role to read the full description and apply." />
            <RoleList />
          </div>
        </section>
      </RoleFilterProvider>

      <Divider to="ink" />

      <section className="s s-ink">
        <Backdrop kind="sphere" seed={seed(1)} className="vx-side" />
        <div className="wrap">
          <Head title="What you would work on" lede="Problems drawn from our delivered work, for clients including SABIC, Ford and DHL." />
          <ul className="quad">
            {WORK.map((w) => {
              const href = `/bespoke-ai#${w.id}`;
              const words = <><h3>{w.name}</h3><p>{w.text}</p></>;
              return <li key={w.id}>{isHidden(href) ? <div>{words}</div> : <Link href={href}>{words}</Link>}</li>;
            })}
          </ul>
        </div>
      </section>

      <Divider to="mist" />

      <section className="s s-mist dots-bg">
        <div className="wrap grow">
          <div>
            <h2>Teaching is part of the company</h2>
            <p>We have trained more than 25,000 leaders and professionals, and we mentor client teams as we build with them.</p>
            <Button href="/services">See training programmes</Button>
          </div>
          <svg viewBox="0 0 520 300" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <rect key={i} x={20 + i * 82} y={260 - (i + 1) * 38} width="68" height={(i + 1) * 38} rx="10"
                fill={i === 5 ? "#00B4D8" : "#0f5568"} opacity={i === 5 ? 1 : +(0.28 + i * 0.15).toFixed(2)} />
            ))}
            <path d="M30 196 C 180 180, 340 110, 462 20" fill="none" stroke="#0c2631" strokeWidth="3" strokeDasharray="8 8" className="dv-draw" />
            <circle cx="462" cy="20" r="11" fill="#0c2631" />
          </svg>
        </div>
      </section>

      <Divider to="white" />

      <section className="s s-white">
        <div className="wrap facts">
          <div><h3>Equal opportunity</h3><p>Soothsayer Analytics is an Equal Opportunity Employer and an E-Verify company.</p></div>
          <div><h3>Refer someone</h3><p>Know a strong candidate? Use the <SmartLink href="/employee-referral-program">employee referral program</SmartLink>.</p></div>
          <div><h3>Interns and early careers</h3><p>The board includes an AI internship in Hyderabad and early-career roles in Michigan.</p></div>
        </div>
      </section>
    </div>

    <ContactBand title="No role that fits?"
      text="Send your resume and tell us the kind of problem you want to work on."
      cta="Email your resume" href={`mailto:${EMAIL}?subject=Speculative%20application`}
      secondary={{ label: "About the company", href: "/about" }} />
    </PageShell>
  );
}
