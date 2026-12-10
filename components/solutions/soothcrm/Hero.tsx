"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { SOOTHCRM_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Breadcrumb } from "../../services/ServicePage";
import { KeycapButton } from "../../ui/KeycapButton";
import { BR, CY, EASE, INK, PALE, Tile, loop, originCenter, useCycle, useStage } from "../kit";
import { Icon, Word } from "../soothmarket/art";
import { GOLD, MINT, Person, Pill, ROSE, Sheet, Slab } from "./iso";

const H = SOOTHCRM_PAGE.hero;
const STEPS = SOOTHCRM_PAGE.how.steps;
/** The five stations climb from lower left to upper right. */
const AT: [number, number][] = [[112, 410], [336, 366], [560, 322], [784, 278], [1008, 234]];
const TRACK = `M20 430L${AT.map((p) => p.join(" ")).join("L")}L1100 216`;

/** What stands on each station. Drawn around 0,0 = centre of the slab's top. */
function Station({ i, play }: { i: number; play: boolean }) {
  const bob = (d: number) => loop(play, { y: [0, -7, 0] }, { y: 0 }, { duration: 3.4, delay: d });
  if (i === 0) return (
    <g>
      {[2, 1, 0].map((k) => (
        <motion.g key={k} {...bob(k * 0.25)}>
          <rect x={-52 + k * 12} y={-92 - k * 16} width="88" height="56" rx="10" fill={k ? "#9fd3df" : "#fff"} />
          {!k && <><Person x={-32} y={-64} r={13} /><rect x={-12} y={-74} width="40" height="6" rx="3" fill={INK} /><rect x={-12} y={-60} width="28" height="5" rx="2.5" fill="#b9d7df" /></>}
        </motion.g>
      ))}
    </g>
  );
  if (i === 1) return (
    <g>
      <path d="M-52 0V-74a52 52 0 01104 0V0" fill="none" stroke={CY} strokeWidth="9" strokeLinecap="round" />
      <motion.path d="M-40 -6V-72a40 40 0 0180 0V-6Z" fill={BR} {...loop(play, { opacity: [0.12, 0.45, 0.12] }, { opacity: 0.25 }, { duration: 2.2 })} />
      <motion.g {...bob(0)}>
        <circle cy="-62" r="25" fill="#06222b" stroke={MINT} strokeWidth="2.5" />
        <Icon name="shield" x={0} y={-62} s={30} color="#fff" />
      </motion.g>
      <Person x={-66} y={-26} r={15} ring={ROSE} />
      <path d="M-75 -35l18 18M-57 -35l-18 18" stroke={ROSE} strokeWidth="3" strokeLinecap="round" />
      <Person x={66} y={-42} r={15} ring={MINT} />
      <circle cx="78" cy="-54" r="8" fill={MINT} /><path d="M74 -54l3 3 5-6" fill="none" stroke="#06222b" strokeWidth="2" />
    </g>
  );
  if (i === 2) return (
    <g>
      <motion.g {...bob(0.1)}><g transform="rotate(-10 -30 -50)"><Sheet x={-62} y={-96} title="Proposal" /></g></motion.g>
      <motion.g {...bob(0.5)}><g transform="rotate(8 30 -60)"><Sheet x={4} y={-108} title="SOW" /></g></motion.g>
      <Pill x={0} y={-16} w={74} label="versions" fill="#06222b" color={PALE} />
    </g>
  );
  if (i === 3) return (
    <g>
      <Sheet x={-40} y={-112} w={80} h={100} />
      <motion.g style={originCenter} {...loop(play, { scale: [1.5, 1, 1, 1.5], opacity: [0, 1, 1, 0] }, { scale: 1, opacity: 1 }, { duration: 4, times: [0, 0.15, 0.85, 1] })}>
        <circle cx="30" cy="-34" r="24" fill={MINT} stroke="#fff" strokeWidth="3" />
        <path d="M19 -34l8 8 14-16" fill="none" stroke="#06222b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <Pill x={0} y={-132} w={104} label="Closed Won" fill={GOLD} color="#2b1d00" />
    </g>
  );
  return (
    <g>
      <motion.g {...bob(0.3)}>
        <Slab x={0} y={-66} w={86} h={40} tone="mint" />
        <path d="M-22 -77L22 -55M22 -77L-22 -55" stroke="#bff5dd" strokeWidth="3" strokeOpacity="0.6" />
      </motion.g>
      <path d="M44 -8V-118" stroke={PALE} strokeWidth="3" strokeLinecap="round" />
      <motion.path d="M44 -118h40l-10 13 10 13H44z" fill={MINT} {...loop(play, { skewY: [0, 6, 0, -4, 0] }, { skewY: 0 }, { duration: 2.6 })} />
    </g>
  );
}

function Pipeline({ beat, play, seen }: { beat: number; play: boolean; seen: boolean }) {
  const lit = (i: number) => (beat === 0 && i < 2) || (beat === 1 && i >= 2);
  return (
    <svg viewBox="0 0 1120 500" className="h-auto w-full" role="img" aria-label="A deal climbs five stages: Capture, Validate, Convert and scope, Close with evidence, Hand off to delivery, with Ask AI above">
      <defs>
        <radialGradient id="crm-glow"><stop offset="0" stopColor={BR} stopOpacity="0.45" /><stop offset="1" stopColor={BR} stopOpacity="0" /></radialGradient>
        <linearGradient id="crm-track" gradientUnits="userSpaceOnUse" x1="0" y1="430" x2="1120" y2="216"><stop offset="0" stopColor="#17829c" stopOpacity="0.1" /><stop offset="0.5" stopColor={CY} /><stop offset="1" stopColor={MINT} /></linearGradient>
      </defs>
      {AT.map(([x, y], i) => (
        <motion.ellipse key={i} cx={x} cy={y - 40} rx="130" ry="150" fill="url(#crm-glow)" initial={{ opacity: 0.2 }} animate={{ opacity: lit(i) ? 0.9 : 0.2 }} transition={{ duration: 0.6 }} />
      ))}

      {/* the pipeline itself */}
      <path d={TRACK} fill="none" stroke="#0b2d37" strokeWidth="30" strokeLinejoin="round" strokeLinecap="round" />
      <path d={TRACK} fill="none" stroke="url(#crm-track)" strokeWidth="5" strokeLinejoin="round" />
      <path d={TRACK} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="2 16" strokeLinecap="round" className={play ? "animate-dash" : undefined} />

      {AT.map(([x, y], i) => (
        <motion.g key={STEPS[i].title} initial={{ opacity: 0, y: 30 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: EASE }}>
          <g transform={`translate(${x} ${y})`}>
            <Slab x={0} y={0} w={164} h={26} lit={lit(i)} tone={lit(i) ? "teal" : "deep"} />
            <Station i={i} play={play} />
            <Word y={82} x={0} size={15} color="#fff">{STEPS[i].title}</Word>
          </g>
        </motion.g>
      ))}

      {/* deals travelling up the pipeline */}
      {play && [0, 2.6, 5.2].map((begin) => (
        <g key={begin} opacity="0">
          <circle r="17" fill={GOLD} fillOpacity="0.25" />
          <circle r="9" fill={GOLD} stroke="#fff" strokeWidth="2.5" />
          <animateMotion dur="7.8s" begin={`${begin}s`} repeatCount="indefinite" path={TRACK} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.06;0.94;1" dur="7.8s" begin={`${begin}s`} repeatCount="indefinite" />
        </g>
      ))}

      {/* Ask AI watches the whole pipeline; nothing is saved until someone confirms */}
      <motion.g initial={{ opacity: 0, y: -24 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.9, ease: EASE }}>
        {AT.slice(0, 3).map(([x, y], i) => (
          <path key={x} d={`M250 84C${x} 90 ${x} 120 ${x} ${y - [118, 150, 135][i]}`} fill="none" stroke={CY} strokeOpacity={beat === 2 ? 0.9 : 0.25} strokeWidth="2" strokeDasharray="3 9" className={play ? "animate-dash" : undefined} />
        ))}
        <rect x="40" y="26" width="420" height="92" rx="22" fill="#07262f" stroke={beat === 2 ? "#fff" : CY} strokeOpacity={beat === 2 ? 1 : 0.4} strokeWidth={beat === 2 ? 2.5 : 1.2} />
        <motion.circle cx="90" cy="72" r="28" fill={BR} fillOpacity="0.25" style={originCenter} {...loop(play, { scale: [1, 1.3, 1] }, { scale: 1 }, { duration: 2.4 })} />
        <circle cx="90" cy="72" r="22" fill="#0f5568" stroke={PALE} />
        <Icon name="spark" x={90} y={72} s={28} color="#fff" />
        <Word x={130} y={66} anchor="start" size={16} color="#fff">Ask AI</Word>
        {[0, 1, 2].map((k) => <motion.circle key={k} cx={134 + k * 12} cy="86" r="3.5" fill={CY} {...loop(play, { opacity: [0.2, 1, 0.2] }, { opacity: 1 }, { duration: 1.2, delay: k * 0.18 })} />)}
        <Pill x={364} y={72} w={156} label="Confirm & Save" fill={MINT} color="#052418" icon="check" />
      </motion.g>
    </svg>
  );
}

export function SoothcrmHero() {
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.15);
  const { active, setActive, hold } = useCycle(3, running, 3600);
  const pan = useRef<HTMLDivElement>(null);

  // where the drawing is wider than the screen, bring the highlighted part into view
  useEffect(() => {
    const el = pan.current;
    if (el) el.scrollTo({ left: (el.scrollWidth - el.clientWidth) * [0, 1, 0][active], behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  return (
    <section className="relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_8%,#0b3a44_0%,#061f26_52%,#04141a_88%)]" />
        <div className="animate-grid-drift absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle,#6fdcf0_1px,transparent_1.4px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000,transparent_85%)]" />
      </div>
      <div ref={ref} className="container-page pb-24 pt-28 sm:pt-32 lg:pb-32">
        <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "SoothCRM" }]} />
        <div className="mx-auto mt-4 flex max-w-[980px] flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            {H.eyebrow}
          </p>
          <h1 className="mt-4 bg-gradient-to-b from-white from-40% to-brand-100/80 bg-clip-text pb-1 text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] text-transparent sm:text-[48px] lg:text-[56px]">
            {H.h1[0]} <br className="hidden sm:block" />
            {H.h1[1]}
          </h1>
          <p className="mt-4 max-w-[860px] text-[16px] font-medium leading-[1.55] text-brand-100 sm:text-[18px]">{H.subhead}</p>
          <div className="mt-6 flex w-full flex-col sm:w-auto sm:flex-row sm:items-center sm:gap-x-3">
            <KeycapButton href="#cta-form" fullWidthMobile>{H.primary}</KeycapButton>
            <a href="#how-it-works" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-white/25 px-6 text-[15px] font-medium text-white transition-[border-color,color,transform] duration-200 ease-out hover:border-brand hover:text-brand-300 active:scale-[0.97]">
              {H.secondary} <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <div ref={pan} className="relative mx-auto mt-6 max-w-[1160px] max-md:-mx-4 max-md:overflow-x-auto max-md:px-4 max-md:pb-3" tabIndex={0} role="group" aria-label="SoothCRM">
          <div className="max-md:w-[780px]"><Pipeline beat={active} play={running} seen={seen} /></div>
        </div>
        <p className="mx-auto mt-6 max-w-[860px] text-center text-[15.5px] leading-[1.7] text-white/75">{H.body}</p>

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
                  {on && running && <motion.span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.6, ease: "linear" }} />}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
