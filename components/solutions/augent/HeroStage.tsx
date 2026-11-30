"use client";

import { motion } from "framer-motion";
import { AUGENT_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { KeycapButton } from "../../ui/KeycapButton";
import { Breadcrumb } from "../../services/ServicePage";
import { BR, EASE, Ico, useCycle, useStage } from "../kit";
import { HeroOrb } from "./HeroOrb";

const H = AUGENT_PAGE.hero;

export function AugentHero() {
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.2);
  const { active, setActive, hold } = useCycle(H.h1.length, running, 3800);

  return (
    <section className="relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_100%_at_74%_40%,#0b3a44_0%,#061f26_55%,#04141a_90%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_80%_80%_at_70%_40%,#000,transparent_80%)]" />
        <div className="absolute right-[-10%] top-1/3 h-[520px] w-[640px] max-w-[120vw] -translate-y-1/2 rounded-full bg-brand/25 blur-[130px]" />
      </div>

      <div ref={ref} className="container-page pb-24 pt-28 sm:pt-32 lg:pb-36">
        <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "Solutions" }, { name: "AuGENT" }]} />

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100">
              <span aria-hidden className="size-2 rounded-full bg-brand" />
              {H.eyebrow}
            </p>
            {/* each phrase lights up as the stage performs it */}
            <h1 {...hold} className="mt-5 text-[30px] font-semibold leading-[1.18] tracking-[-0.025em] xs:text-[36px] sm:text-[44px] lg:text-[38px] xl:text-[44px]">
              {H.h1.map((line, i) => (
                <span key={line} onPointerEnter={() => setActive(i)} className={cn("relative block w-fit pl-5 transition-colors duration-500", active === i || reduce ? "text-white" : "text-white/55")}>
                  <span aria-hidden className={cn("absolute bottom-[0.16em] left-0 top-[0.16em] w-1.5 rounded-full transition-colors duration-500", active === i ? "bg-brand" : "bg-white/12")} />
                  {line}{" "}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-[600px] text-[17px] font-medium leading-[1.55] text-brand-100 sm:text-[19px]">{H.subhead}</p>
            <p className="mt-4 max-w-[600px] text-[15.5px] leading-[1.7] text-white/75">{H.body}</p>
            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <KeycapButton href="#cta-form" fullWidthMobile>{H.primary}</KeycapButton>
              <a href={AUGENT_PAGE.links.suite} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-white/25 px-6 text-[15px] font-medium text-white transition-[border-color,color,transform] duration-200 ease-out hover:border-brand hover:text-brand-300 active:scale-[0.97]">
                {H.secondary} <span aria-hidden>↗</span>
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[660px]">
            <HeroOrb beat={active} play={running} seen={seen} />
          </div>
        </div>

        <ul className="mt-10 grid overflow-hidden rounded-[18px] border border-white/12 bg-white/[0.05] backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
          {H.stats.map((s, i) => (
            <motion.li key={s.label} className="flex items-center gap-4 border-white/10 p-5 max-lg:border-b sm:max-lg:odd:border-r lg:border-r lg:last:border-r-0 lg:p-6"
              initial={{ opacity: 0, y: 14 }} animate={seen ? { opacity: 1, y: 0 } : undefined}
              transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.5 + i * 0.1, ease: EASE }}>
              <span className="relative grid size-14 shrink-0 place-items-center">
                <svg aria-hidden viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
                  <circle cx="28" cy="28" r="25" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="2.500" />
                  <motion.circle cx="28" cy="28" r="25" fill="none" stroke={BR} strokeWidth="2.500" strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={seen ? { pathLength: i === 0 ? 0.9 : 1 } : undefined}
                    transition={reduce ? { duration: 0 } : { duration: 1.4, delay: 0.7 + i * 0.12, ease: EASE }} />
                </svg>
                <Ico name={s.icon} className="size-6 text-brand-300" />
              </span>
              <p className="min-w-0">
                <span className="block font-display text-[26px] font-semibold leading-tight text-white">
                  {/* always the real figure: a count-up would show zeros until scrolled well into view */}
                  {s.prefix}{s.value}<span className="text-brand-300">{s.suffix}</span>
                </span>
                <span className="mt-0.5 block text-[14px] leading-snug text-white/75">{s.label}</span>
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
