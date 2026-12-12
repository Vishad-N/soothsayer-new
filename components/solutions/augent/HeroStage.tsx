"use client";

import { motion } from "framer-motion";
import { AUGENT_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { KeycapButton } from "../../ui/KeycapButton";
import { Breadcrumb } from "../../services/ServicePage";
import { EASE, Ico, useCycle, useStage } from "../kit";
import { IndustryScene } from "./IndustryScene";
import { StatArt } from "./DataArt";

/** One marker colour per headline phrase. */
const MARKS = ["#f2cd75", "#dcb4ee", "#f8e68a"];

type HeroData = { hero: typeof AUGENT_PAGE.hero; links: { suite: string } };

/** `graphics` swaps each figure's icon for a small drawing of the figure itself. */
export function AugentHero({ d = AUGENT_PAGE, graphics }: { d?: HeroData; graphics?: boolean }) {
  const H = d.hero;
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.2);
  const { active, setActive, hold } = useCycle(H.h1.length, running, 3200);

  return (
    <section className="relative isolate overflow-hidden text-[#2e013c]">
      {/* the header's text is white, so it keeps a dark band behind it */}
      <div aria-hidden className="h-[86px] bg-abyss lg:h-24" />

      <div className="relative bg-[linear-gradient(180deg,#e4d5f0_0%,#f6eff8_30%,#fdf1da_64%,#efd08e_100%)]">
        <div ref={ref} className="container-page relative z-20 pt-2 text-center">
          <div className="flex justify-center [&_a]:text-[#4d3358] [&_a:hover]:text-[#6d2c87] [&_ol]:text-[#4d3358] [&_span]:text-[#2e013c] [&_svg]:text-[#4d3358]/60">
            <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "AuGENT" }]} />
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/solutions/augent-logo.png" alt="AuGENT" width={898} height={140} className="mx-auto mt-1 h-auto w-[190px] sm:w-[230px]" />

          <p className="mt-3 inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/70 px-4 py-1.5 text-sm font-semibold text-[#2e013c]">
            <span aria-hidden className="size-2.5 rounded-full bg-[#c9984d]" />
            {H.eyebrow}
          </p>

          {/* a marker sweeps under one phrase at a time */}
          <h1 {...hold} className="mx-auto mt-4 max-w-[1160px] text-[34px] font-bold leading-[1.14] tracking-[-0.035em] xs:text-[40px] sm:text-[48px] lg:text-[54px]">
            {H.h1.map((line, i) => (
              <span key={line} onPointerEnter={() => setActive(i)} className="relative isolate mx-1.5 inline-block lg:mx-3">
                <motion.span aria-hidden className="absolute -inset-x-1.5 bottom-[0.08em] -z-10 h-[0.36em] origin-left -rotate-1 rounded-full"
                  style={{ backgroundColor: MARKS[i % MARKS.length] }}
                  initial={false} animate={{ scaleX: reduce || active === i ? 1 : 0 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE }} />
                {line}{" "}
              </span>
            ))}
          </h1>

          <p className="mx-auto mt-3 max-w-[820px] text-[16.5px] font-medium leading-[1.55] text-[#41254c] sm:text-[18px]">{H.subhead}</p>

          <div className="mt-4 flex flex-col items-stretch justify-center sm:flex-row sm:items-center sm:gap-x-4">
            <KeycapButton href="#cta-form" fullWidthMobile>{H.primary}</KeycapButton>
            <a href={d.links.suite} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border-2 border-[#2e013c] bg-white/50 px-6 sm:mb-3 text-[15px] font-semibold text-[#2e013c] transition-[background-color,transform] duration-200 ease-out hover:bg-white active:scale-[0.97]">
              {H.secondary} <span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <div className="relative mt-6">
          <IndustryScene />
        </div>
      </div>

      {/* ------------------------------------------------ why, and the figures */}
      <div className="bg-[#fdf7ec] pb-20 pt-10 lg:pb-28 lg:pt-12">
        <div className="container-page">
          <p className="mx-auto max-w-[820px] text-center text-[16.5px] leading-[1.7] text-[#4d3358] sm:text-[18px]">{H.body}</p>
          <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {H.stats.map((s, i) => {
              const color = ["#7a2e96", "#8d5a23", "#2e013c", "#9b2f7a"][i % 4];
              return (
                <motion.li key={s.label} className="flex items-center gap-4 rounded-[18px] border-2 bg-white p-5" style={{ borderColor: `${color}33` }}
                  initial={{ opacity: 0, y: 14 }} animate={seen ? { opacity: 1, y: 0 } : undefined}
                  transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.4 + i * 0.1, ease: EASE }}>
                  {graphics ? <StatArt i={i} color={color} seen={seen} play={running} /> : (
                    <span className="grid size-14 shrink-0 place-items-center rounded-[16px] text-white" style={{ backgroundColor: color }}>
                      <Ico name={s.icon} className={cn("size-7")} />
                    </span>
                  )}
                  <p className="min-w-0">
                    <span className="block font-display text-[26px] font-semibold leading-tight text-[#2e013c]">
                      {/* always the real figure: a count-up would show zeros until scrolled well into view */}
                      {s.prefix}{s.value}<span style={{ color }}>{s.suffix}</span>
                    </span>
                    <span className="mt-0.5 block text-[14px] leading-snug text-[#55405e]">{s.label}</span>
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
