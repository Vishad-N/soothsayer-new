"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { PRISMAI_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Breadcrumb } from "../../services/ServicePage";
import { KeycapButton } from "../../ui/KeycapButton";
import { AMBER, BR, CY, EASE, PALE, Tile, loop, originCenter, useCycle, useStage } from "../kit";
import { Icon, Word } from "../soothmarket/art";
import { RED, SAFE } from "./art";
import { Agent, BREATH, Beam, LIFT, Wire } from "./live";

const H = PRISMAI_PAGE.hero;
const SIGNALS = [["tray", "Azure Activity Logs"], ["flow", "Event Hub"], ["scope", "Cosmos DB"], ["table", "SQL telemetry"], ["eye", "SIEM/EDR signals"]];
const VERDICTS = [["SAFE", SAFE, 128], ["NEEDS_APPROVAL", AMBER, 250], ["BLOCK", RED, 372]] as const;
const APEX_Y = 258;

/**
 * The product's name drawn literally: raw signals and planned changes enter a prism and leave
 * as separate verdicts, with a person's decision under them. `beat` follows the pillars.
 */
function Prism({ beat, play, seen }: { beat: number; play: boolean; seen: boolean }) {
  const enter = (i: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: seen ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.7, delay: 0.15 + i * 0.16, ease: EASE },
  });
  return (
    <svg viewBox="0 0 1120 500" className="h-auto w-full" role="img" aria-label="Security signals and planned changes pass through PrismAI and leave as SAFE, NEEDS_APPROVAL or BLOCK verdicts, with human approval">
      <defs>
        <linearGradient id="pr-face-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bff3ff" stopOpacity="0.95" /><stop offset="0.45" stopColor="#1aa9c9" stopOpacity="0.55" /><stop offset="1" stopColor="#07303c" stopOpacity="0.9" /></linearGradient>
        <linearGradient id="pr-face-b" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fdcf0" stopOpacity="0.6" /><stop offset="1" stopColor="#04141a" stopOpacity="0.95" /></linearGradient>
        <radialGradient id="pr-glow"><stop offset="0" stopColor={BR} stopOpacity="0.55" /><stop offset="0.55" stopColor={BR} stopOpacity="0.14" /><stop offset="1" stopColor={BR} stopOpacity="0" /></radialGradient>
        {VERDICTS.map(([name, color]) => (
          <linearGradient key={name} id={`pr-beam-${name}`} gradientUnits="userSpaceOnUse" x1="610" y1="0" x2="880" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.4" stopColor={color} stopOpacity="0.7" /><stop offset="1" stopColor={color} stopOpacity="0.12" /></linearGradient>
        ))}
      </defs>

      <circle cx="540" cy="250" r="250" fill="url(#pr-glow)" />
      {[150, 196, 242].map((r, i) => (
        <motion.circle key={r} cx="540" cy="250" r={r} fill="none" stroke={CY} strokeOpacity={0.22 - i * 0.05} strokeDasharray={i === 1 ? "3 12" : i === 2 ? "1 9" : "120 22"}
          style={{ transformOrigin: "540px 250px", transformBox: "view-box" }} {...loop(play, { rotate: i % 2 ? -360 : 360 }, { rotate: 0 }, { duration: 48 + i * 18, ease: "linear" })} />
      ))}

      {/* what goes in */}
      <motion.g {...enter(0)}>
        <Word x={24} y={28} anchor="start" size={15} color={CY}>Reactive</Word>
        {SIGNALS.map(([icon, label], i) => {
          const y = 66 + i * 62;
          return (
            <g key={label}>
              <Wire a={[236, y]} b={[476, APEX_Y]} i={i} play={play} />
              <rect x="24" y={y - 24} width="212" height="48" rx="13" fill="#0b2d37" stroke={CY} strokeOpacity={beat === 0 ? 0.8 : 0.25} />
              <Icon name={icon} x={52} y={y} s={24} color={CY} />
              <Word x={76} y={y + 5} anchor="start" size={13.5} color="#fff">{label}</Word>
            </g>
          );
        })}
        <Word x={24} y={404} anchor="start" size={15} color={AMBER}>Proactive</Word>
        <Wire a={[236, 442]} b={[486, APEX_Y + 30]} i={5} play={play} color={AMBER} />
        <rect x="24" y="418" width="212" height="50" rx="13" fill="#2b2412" stroke={AMBER} strokeOpacity={beat === 0 ? 0.9 : 0.45} />
        <Icon name="code" x={52} y={443} s={24} color={AMBER} />
        <Word x={76} y={448} anchor="start" size={13.5} color="#fff">Terraform / Bicep</Word>
      </motion.g>

      {/* the spectrum that comes out */}
      <motion.g {...enter(2)}>
        {VERDICTS.map(([name, color, y], i) => (
          <g key={name}>
            <Beam from={[604, APEX_Y]} to={[866, y]} i={i} play={play} color={color} fill={`url(#pr-beam-${name})`} />
            <rect x="866" y={y - 34} width="230" height="68" rx="16" fill="#08222b" stroke={color} strokeWidth="2" />
            <circle cx="900" cy={y} r="15" fill={color} fillOpacity="0.2" />
            <Icon name={["check", "human", "cross"][i]} x={900} y={y} s={20} color={color} />
            <Word x={926} y={y + 5} anchor="start" size={14.5} color="#fff">{name}</Word>
            {play && <motion.circle cx="900" cy={y} r="15" fill="none" stroke={color} strokeWidth="2" style={originCenter} animate={{ scale: [1, 1.9], opacity: [0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.5 }} />}
          </g>
        ))}
        <rect x="806" y="428" width="290" height="62" rx="18" fill="#0b2d37" stroke={beat === 1 ? PALE : CY} strokeOpacity={beat === 1 ? 1 : 0.35} strokeWidth={beat === 1 ? 2.4 : 1.2} />
        {["Approve", "Reject", "Review"].map((label, i) => (
          <g key={label}>
            <rect x={818 + i * 90} y="440" width="84" height="38" rx="10" fill={[SAFE, RED, "#17667c"][i]} />
            <Word x={860 + i * 90} y={464} size={13} color={i === 0 ? "#032018" : "#fff"}>{label}</Word>
          </g>
        ))}
        <path d="M981 406v22" stroke={AMBER} strokeWidth="2.5" strokeDasharray="3 5" className={play ? "animate-dash" : undefined} />
      </motion.g>

      {/* the prism */}
      <motion.g {...enter(1)}>
        <motion.g {...loop(play, { y: [0, LIFT, 0] }, { y: 0 }, { duration: BREATH })}>
          <path d="M540 116L668 352H412Z" fill="url(#pr-face-a)" stroke={PALE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M540 116L668 352L586 318Z" fill="url(#pr-face-b)" />
          <path d="M540 116L586 318L412 352M586 318L668 352" fill="none" stroke={PALE} strokeOpacity="0.6" />
          <path d={`M474 ${APEX_Y}L604 ${APEX_Y - 4}`} stroke="#fff" strokeWidth="3" strokeOpacity="0.9" />
          <motion.circle cx="540" cy={APEX_Y} r="9" fill="#fff" style={originCenter} {...loop(play, { scale: [1, 1.7, 1], opacity: [1, 0.6, 1] }, { scale: 1 }, { duration: 2 })} />
        </motion.g>
        <ellipse cx="540" cy="386" rx="132" ry="15" fill={BR} fillOpacity="0.2" />
        <Word x={540} y={428} size={24} color="#fff">PrismAI</Word>
        <Word x={540} y={452} size={13} color={PALE}>AvantiQ Core</Word>
        <Agent x={540} y={66} play={play} lit={beat === 0} />
        {[["shield", 440, 150], ["trace", 640, 150]].map(([icon, x, y], i) => (
          <motion.g key={icon as string} {...loop(play, { y: [0, -7, 0] }, { y: 0 }, { duration: 3.6, delay: i * 0.5 })}>
            <circle cx={x as number} cy={y as number} r="25" fill="#0f5568" stroke={beat === i + 1 ? PALE : CY} strokeOpacity={beat === i + 1 ? 1 : 0.4} strokeWidth={beat === i + 1 ? 2.6 : 1.4} />
            <Icon name={icon as string} x={x as number} y={y as number} s={26} color="#fff" />
          </motion.g>
        ))}
      </motion.g>
    </svg>
  );
}

export function PrismaiHero() {
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.15);
  const { active, setActive, hold } = useCycle(3, running, 3400);
  const pan = useRef<HTMLDivElement>(null);

  // where the drawing is wider than the screen, open on the prism
  useEffect(() => {
    const el = pan.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_8%,#0b3a44_0%,#061f26_52%,#04141a_88%)]" />
        <div className="animate-grid-drift absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle,#6fdcf0_1px,transparent_1.4px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000,transparent_85%)]" />
      </div>

      <div ref={ref} className="container-page pb-24 pt-28 sm:pt-32 lg:pb-32">
        <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "PrismAI" }]} />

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

        {/* on a phone the drawing keeps a readable size and can be swiped sideways */}
        <div ref={pan} className="relative mx-auto mt-8 max-w-[1160px] max-md:-mx-4 max-md:overflow-x-auto max-md:px-4 max-md:pb-3" tabIndex={0} role="group" aria-label="PrismAI">
          <div className="max-md:w-[760px]"><Prism beat={active} play={running} seen={seen} /></div>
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
