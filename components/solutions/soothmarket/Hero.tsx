"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { SOOTHMARKET_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Breadcrumb } from "../../services/ServicePage";
import { KeycapButton } from "../../ui/KeycapButton";
import { AMBER, BR, CY, EASE, Flow, GREEN, INK, PALE, Tile, loop, originCenter, originLeft, useCycle, useStage } from "../kit";
import { Creative, Icon, Lines, Mark, Tick, Word, type Channel } from "./art";

const H = SOOTHMARKET_PAGE.hero;
const CHANNELS = SOOTHMARKET_PAGE.channels as Channel[];
const OUT_Y = [66, 174, 282, 390];

/**
 * One product idea travels left to right: planned, created, then published to four channels.
 * `beat` lights the stage that matches the pillar being read.
 */
function Engine({ beat, play, seen }: { beat: number; play: boolean; seen: boolean }) {
  const enter = (i: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: seen ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.7, delay: 0.15 + i * 0.18, ease: EASE },
  });
  const frame = (on: boolean) => ({ fill: "url(#sm-panel)", stroke: on ? PALE : CY, strokeOpacity: on ? 0.95 : 0.28, strokeWidth: on ? 2.4 : 1.2 });
  return (
    <svg viewBox="0 0 1120 470" className="h-auto w-full" role="img" aria-label="A campaign is planned and approved, creatives are made, then published to Instagram, Facebook, LinkedIn and YouTube">
      <defs>
        <linearGradient id="sm-panel" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#12485a" /><stop offset="1" stopColor="#08262f" /></linearGradient>
        <radialGradient id="sm-glow"><stop offset="0" stopColor={BR} stopOpacity="0.4" /><stop offset="1" stopColor={BR} stopOpacity="0" /></radialGradient>
      </defs>
      {/* gradients rather than blur filters, which would repaint under the moving parts */}
      {[160, 532, 960].map((x, i) => (
        <motion.ellipse key={x} cx={x} cy="235" rx="160" ry="235" fill="url(#sm-glow)" initial={{ opacity: 0.28 }} animate={{ opacity: beat === i ? 1 : 0.28 }} transition={{ duration: 0.6 }} />
      ))}

      <Flow d="M296 235H368" play={play} color={CY} dur={1.4} />
      {OUT_Y.map((y, i) => (
        <Flow key={y} d={`M696 235C790 235 760 ${y} 858 ${y}`} play={play} delay={i * 0.28} color={CY} dur={1.9} />
      ))}

      {/* Plan */}
      <motion.g {...enter(0)}>
        <rect x="24" y="66" width="272" height="338" rx="22" {...frame(beat === 0)} />
        <Word x={48} y={104} anchor="start" size={19} color="#fff">{H.pillars[0].key}</Word>
        <Icon name="calendar" x={264} y={97} s={28} color={CY} />
        <rect x="44" y="124" width="232" height="58" rx="12" fill="#fff" />
        <rect x="56" y="136" width="34" height="34" rx="9" fill="#e2f6fb" />
        <Icon name="docs" x={73} y={153} s={23} />
        <Word x={102} y={150} anchor="start">product catalog</Word>
        <Lines x={102} y={160} widths={[132]} />
        <rect x="44" y="194" width="232" height="106" rx="12" fill="#fff" />
        <Word x={58} y={216} anchor="start" size={12}>date windows</Word>
        {Array.from({ length: 21 }, (_, i) => (
          <rect key={i} x={58 + (i % 7) * 30} y={226 + Math.floor(i / 7) * 23} width="24" height="17" rx="5" fill={i >= 8 && i <= 17 ? BR : "#edf4f6"} />
        ))}
        {play && beat === 0 && <motion.rect y="249" width="24" height="17" rx="5" fill="none" stroke={INK} strokeWidth="2.500" initial={{ x: 88 }} animate={{ x: [88, 238] }} transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }} />}
        <Word x={58} y={326} anchor="start" size={12} color={PALE}>channels</Word>
        {CHANNELS.map((c, i) => <Mark key={c} name={c} x={156 + i * 34} y={321} s={27} />)}
        <rect x="44" y="346" width="232" height="42" rx="21" fill="#0e9f79" fillOpacity="0.2" stroke="#54d6b0" strokeOpacity="0.7" />
        <Tick x={66} y={367} instant={!play} delay={1.1} />
        <Word x={86} y={372} anchor="start" size={12.5} color="#d8fbef">manager approval</Word>
      </motion.g>

      {/* Create */}
      <motion.g {...enter(1)}>
        <rect x="368" y="36" width="328" height="398" rx="24" {...frame(beat === 1)} />
        <Word x={392} y={76} anchor="start" size={19} color="#fff">{H.pillars[1].key}</Word>
        <motion.g style={originCenter} {...loop(play && beat === 1, { scale: [1, 1.22, 1] }, { scale: 1 }, { duration: 1.8 })}>
          <Icon name="spark" x={662} y={69} s={30} color={CY} />
        </motion.g>
        <Creative x={392} y={98} w={112} h={198} play />
        <Creative x={516} y={98} w={156} h={92} play tone="amber" />
        <Creative x={516} y={202} w={156} h={94} />
        <Word x={448} y={317} size={11.5} color={PALE}>videos</Word>
        <Word x={594} y={317} size={11.5} color={PALE}>graphics</Word>
        <rect x="392" y="332" width="280" height="80" rx="14" fill="#fff" />
        <Word x={408} y={354} anchor="start" size={12}>captions</Word>
        {[232, 196, 144].map((w, i) => (
          <motion.rect key={w} x="408" y={364 + i * 13} height="6" rx="3" width={w} fill={i === 2 ? BR : "#b9d7df"} style={originLeft}
            {...loop(play && beat === 1, { scaleX: [0.35, 1, 1] }, { scaleX: 1 }, { duration: 3, delay: i * 0.4, times: [0, 0.3, 1] })} />
        ))}
      </motion.g>

      {/* Publish */}
      <motion.g {...enter(2)}>
        <Word x={862} y={20} anchor="start" size={19} color="#fff">{H.pillars[2].key}</Word>
        {CHANNELS.map((c, i) => {
          const y = OUT_Y[i];
          return (
            <motion.g key={c} {...loop(play && beat === 2, { x: [0, 9, 0] }, { x: 0 }, { duration: 1.8, delay: i * 0.2 })}>
              <rect x="858" y={y - 40} width="240" height="80" rx="18" {...frame(beat === 2)} />
              <Mark name={c} x={896} y={y} s={44} />
              <Word x={928} y={y - 4} anchor="start" size={15} color="#fff">{c}</Word>
              <Lines x={928} y={y + 8} widths={[94]} color="rgb(217 245 251 / 0.35)" h={6} />
              <circle cx="1076" cy={y} r="8" fill={beat === 2 ? GREEN : AMBER} />
              {play && beat === 2 && <motion.circle cx="1076" cy={y} r="8" fill="none" stroke="#54d6b0" strokeWidth="2" style={originCenter} animate={{ scale: [1, 2.1], opacity: [0.9, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />}
            </motion.g>
          );
        })}
      </motion.g>
    </svg>
  );
}

export function SoothmarketHero() {
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.15);
  const { active, setActive, hold } = useCycle(3, running, 3400);
  const pan = useRef<HTMLDivElement>(null);

  // where the drawing is wider than the screen, bring the highlighted stage into view
  useEffect(() => {
    const el = pan.current;
    if (!el) return;
    el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * active) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  return (
    <section className="relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_8%,#0b3a44_0%,#061f26_52%,#04141a_88%)]" />
        <div className="animate-grid-drift absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle,#6fdcf0_1px,transparent_1.4px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000,transparent_85%)]" />
        <div className="absolute left-1/2 top-[52%] h-[700px] w-[1200px] max-w-[160vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(0_180_216/0.18),transparent)]" />
      </div>

      <div ref={ref} className="container-page pb-24 pt-28 sm:pt-32 lg:pb-32">
        <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "SoothMarket" }]} />

        <div className="mx-auto mt-6 flex max-w-[960px] flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            {H.eyebrow}
          </p>
          <h1 className="mt-5 bg-gradient-to-b from-white from-40% to-brand-100/80 bg-clip-text pb-1 text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] text-transparent sm:text-[52px] lg:text-[60px]">
            {H.h1[0]} <br className="hidden sm:block" />
            {H.h1[1]}
          </h1>
          <p className="mt-5 max-w-[780px] text-[17px] font-medium leading-[1.55] text-brand-100 sm:text-[20px]">{H.subhead}</p>
          <p className="mt-4 max-w-[780px] text-[15.5px] leading-[1.7] text-white/75">{H.body}</p>
          <div className="mt-7 flex w-full flex-col sm:w-auto sm:flex-row sm:items-center sm:gap-x-3">
            <KeycapButton href="#cta-form" fullWidthMobile>{H.primary}</KeycapButton>
            <a href="#how-it-works" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-white/25 px-6 text-[15px] font-medium text-white transition-[border-color,color,transform] duration-200 ease-out hover:border-brand hover:text-brand-300 active:scale-[0.97]">
              {H.secondary} <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        {/* on a phone the drawing keeps a readable size and can be swiped sideways */}
        <div ref={pan} className="relative mx-auto mt-10 max-w-[1160px] max-md:-mx-4 max-md:overflow-x-auto max-md:px-4 max-md:pb-3" tabIndex={0} role="group" aria-label="Plan, Create, Publish">
          <div className="max-md:w-[760px]"><Engine beat={active} play={running} seen={seen} /></div>
        </div>

        <ul {...hold} className="mt-8 grid gap-4 md:grid-cols-3">
          {H.pillars.map((p, i) => {
            const on = i === active;
            return (
              <motion.li key={p.key} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : undefined}
                transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.5 + i * 0.08, ease: EASE }}>
                <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={cn("relative flex size-full items-start gap-4 overflow-hidden rounded-[16px] border p-5 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99]", on ? "border-brand bg-brand/12" : "border-white/12 bg-white/[0.05]")}>
                  <Tile name={p.icon} className="size-12" />
                  <span>
                    <span className="block font-display text-[19px] font-semibold text-white">{p.key}</span>
                    <span className="mt-1 block text-[14.5px] leading-[1.55] text-white/80">{p.text}</span>
                  </span>
                  {on && running && <motion.span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.4, ease: "linear" }} />}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
