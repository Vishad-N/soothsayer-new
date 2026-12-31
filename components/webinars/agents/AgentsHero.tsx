import { Breadcrumb, type Crumb } from "../../services/ServicePage";
import { AGENTS_WEBINAR as W } from "@/data/agents-webinar";
import { cn } from "@/lib/cn";
import { Circuit } from "../Circuit";
import { TimeZonePicker } from "../TimeZonePicker";
import { HeroRibbon } from "./HeroRibbon";
import { WorkflowDemo } from "./WorkflowDemo";
import css from "./Hero.module.css";

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const delay = (s: number) => ({ "--delay": `${s}s` }) as React.CSSProperties;

function Fact({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <li className="flex min-w-0 items-center gap-3 sm:px-4 sm:first:pl-0 sm:last:pr-0">
      <svg aria-hidden viewBox="0 0 24 24" className="size-9 shrink-0 text-brand-300 sm:size-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
      <span className="min-w-0">
        <span className="block text-[14px] font-semibold leading-snug text-white">{title}</span>
        <span className="mt-0.5 block text-[12.5px] leading-snug text-white/70">{sub}</span>
      </span>
    </li>
  );
}

export function AgentsHero({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <section id="agents-hero" className="relative isolate overflow-hidden bg-[#02090d] text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-[0.14]"><HeroRibbon /></div>
        {/* a low glow behind the workflow only, and a vignette that lets the edges fall to black */}
        <div className="absolute inset-0 bg-[radial-gradient(55%_65%_at_75%_52%,rgb(0_180_216/0.07),transparent_72%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_60%_45%,transparent_45%,rgb(0_0_0/0.55)_100%)]" />
        <Circuit />
      </div>

      <div className="container-page pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-28">
        <Breadcrumb crumbs={crumbs} />
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-12">
          <div className="min-w-0">
            <p className={cn(css.rise, "inline-block rounded-full border border-brand-300/30 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100")}>{W.label}</p>

            <h1 className="mt-4 break-words text-[44px] font-semibold leading-[1.0] tracking-[-0.035em] text-white xs:text-[54px] sm:text-[68px] lg:text-[58px] xl:text-[72px]">
              <span className={cn(css.rise, "block")} style={delay(0.06)}>Agents That</span>{" "}
              <span className={cn(css.rise, "block text-brand-300 [text-shadow:0_0_40px_rgb(0_180_216/0.45)]")} style={delay(0.14)}>Click, Call</span>{" "}
              <span className={cn(css.rise, "block")} style={delay(0.22)}>and Buy</span>
            </h1>

            <div className={css.rise} style={delay(0.32)}>
              <p className="mt-5 max-w-[540px] text-[18px] leading-[1.45] text-white/75 sm:text-[21px]">{W.subtitle}</p>
              <span aria-hidden className="mt-6 block h-px max-w-[560px] bg-gradient-to-r from-brand/70 via-brand/25 to-transparent" />
            </div>

            <ul aria-label={W.detailsHeading} className={cn(css.rise, "mt-6 grid max-w-[580px] gap-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-0 sm:divide-x sm:divide-white/15")} style={delay(0.4)}>
              <Fact title={W.date} sub={`Time ${W.time}`} icon={<g><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></g>} />
              <Fact title={W.duration} sub="Duration" icon={<g><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></g>} />
              <Fact title={W.format.split(", ")[0]} sub={upperFirst(W.format.split(", ").slice(1).join(", "))} icon={<g><circle cx="9" cy="8" r="3" /><path d="M3 19c.7-3 3-5 6-5s5.3 2 6 5" /><circle cx="17" cy="9" r="2.4" /><path d="M16.5 14c2.2.2 3.8 1.8 4.5 4" /></g>} />
            </ul>
            {W.startDate && <div className={css.rise} style={delay(0.45)}><TimeZonePicker iso={W.startDate} className="mt-6 max-w-[580px]" /></div>}

            <div className={cn(css.rise, "mt-8")} style={delay(0.5)}>
              <a
                href="#register"
                className="group relative inline-flex min-h-[60px] w-full items-center justify-center gap-5 overflow-hidden rounded-[14px] border border-brand-300/80 bg-[linear-gradient(180deg,rgb(0_180_216/0.28),rgb(0_180_216/0.12))] px-9 text-[16px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_0_34px_-6px_var(--color-brand),inset_0_0_24px_-10px_var(--color-brand-300)] transition-[background-color,color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:bg-brand hover:bg-none hover:text-on-brand hover:shadow-[0_0_48px_-4px_var(--color-brand)] active:translate-y-0 active:scale-[0.98] sm:w-auto sm:min-w-[284px]"
              >
                <span aria-hidden className={cn(css.shine, "pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent")} />
                <span className="relative">Register now</span>
                <svg aria-hidden viewBox="0 0 24 24" className="relative size-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
              </a>
            </div>
          </div>

          <div className={cn(css.rise, "min-w-0")} style={delay(0.3)}>
            <WorkflowDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
