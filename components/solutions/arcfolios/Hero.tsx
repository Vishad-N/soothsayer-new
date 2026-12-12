"use client";

import { motion } from "framer-motion";
import { ARCFOLIOS } from "@/data/productPages";
import { Breadcrumb } from "../../services/ServicePage";
import { EASE, Flow, loop, useStage } from "../kit";
import { Bar, CHARCOAL, CRIMSON, GREY, Glyph, LINE, Logo, OFF, TINT, Tick, WHITE, Word } from "./brand";
import { PLAY_DEMO } from "./sections";

const H = ARCFOLIOS.hero;

const CHECKS = [{ name: "Internal", icon: "docs", x: 84 }, { name: "External", icon: "globe", x: 240 }, { name: "Strategy", icon: "target", x: 396 }];
const SCORES = ["Originality", "Internal overlap", "Strategy fit", "Timing"];

/** One idea, checked three ways at once, comes out as a dossier with four scores. */
function IdeaToDossier({ seen, play }: { seen: boolean; play: boolean }) {
  const enter = (delay: number) => ({ initial: { opacity: 0, y: 14 }, animate: seen ? { opacity: 1, y: 0 } : undefined, transition: { duration: 0.6, delay, ease: EASE } });
  return (
    <svg viewBox="0 0 480 548" className="mx-auto h-auto w-full max-w-[500px]" role="img" aria-label="One idea goes through internal, external and strategy checks at the same time and becomes a reviewer dossier scored on originality, internal overlap, strategy fit and timing">
      {/* the idea arrives as a single line */}
      <motion.g {...enter(0.1)}>
        <rect x="90" y="6" width="300" height="62" rx="31" fill={WHITE} stroke={CHARCOAL} strokeWidth="2" />
        <circle cx="122" cy="37" r="19" fill={CRIMSON} />
        <Glyph name="spark" x={122} y={37} color={WHITE} />
        <Word x={154} y={34} size={17}>Idea</Word>
        <Bar x={154} y={44} w={196} />
      </motion.g>
      {CHECKS.map((c, i) => (
        <g key={c.name}>
          <Flow d={`M240 68C240 108 ${c.x} 92 ${c.x} 134`} play={play} color={CRIMSON} delay={i * 0.2} dur={1.8} />
          <Flow d={`M${c.x} 228C${c.x} 266 240 250 240 290`} play={play} color={CRIMSON} delay={0.9 + i * 0.2} dur={1.8} />
          <motion.g {...enter(0.35 + i * 0.12)}>
            <rect x={c.x - 70} y="134" width="140" height="94" rx="16" fill={WHITE} stroke={LINE} strokeWidth="1.5" />
            <circle cx={c.x} cy="162" r="17" fill={TINT} />
            <Glyph name={c.icon} x={c.x} y={162} s={22} />
            <Word x={c.x} y={200} anchor="middle" size={17}>{c.name}</Word>
            <rect x={c.x - 46} y="210" width="92" height="6" rx="3" fill={LINE} />
            <motion.rect x={c.x - 46} y="210" width="92" height="6" rx="3" fill={CRIMSON} style={{ originX: 0, transformBox: "fill-box" }}
              {...loop(play, { scaleX: [0, 1, 1] }, { scaleX: 1 }, { duration: 3.6, times: [0, 0.55, 1] })} />
          </motion.g>
        </g>
      ))}
      <motion.g {...enter(0.85)}>
        <rect x="42" y="296" width="396" height="246" rx="20" fill={CHARCOAL} opacity="0.08" />
        <rect x="36" y="290" width="408" height="246" rx="20" fill={WHITE} stroke={CHARCOAL} strokeWidth="2" />
        <path d="M36 310a20 20 0 0120-20h368a20 20 0 0120 20v30H36z" fill={CHARCOAL} />
        <Word x={60} y={322} color={WHITE} size={18}>Reviewer dossier</Word>
        <rect x="382" y="310" width="40" height="9" rx="4.5" fill={CRIMSON} />
        {SCORES.map((s, i) => (
          <g key={s}>
            {i > 0 && <path d={`M58 ${340 + i * 48}H422`} stroke={LINE} />}
            <Word x={60} y={370 + i * 48} size={17}>{s}</Word>
            <Bar x={224} y={357 + i * 48} w={[150, 128, 142, 114][i]} />
            <Bar x={224} y={370 + i * 48} w={[104, 142, 90, 132][i]} fill={OFF} />
            <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={seen ? { opacity: 1, scale: 1 } : undefined} transition={{ type: "spring", duration: 0.5, bounce: 0.35, delay: 1.4 + i * 0.22 }}
              style={{ transformOrigin: `408px ${364 + i * 48}px`, transformBox: "view-box" }}>
              <Tick x={408} y={364 + i * 48} />
            </motion.g>
          </g>
        ))}
      </motion.g>
    </svg>
  );
}

/** Each figure drawn as what it counts. */
function Count({ n }: { n: number }) {
  return (
    <svg aria-hidden viewBox="0 0 96 56" className="h-14 w-24 shrink-0">
      {n === 6 && (
        <>
          <path d="M8 46C24 4 72 4 88 46" fill="none" stroke={GREY} strokeWidth="2" />
          {[[8, 46], [18.5, 28], [36, 16.5], [60, 16.5], [77.5, 28], [88, 46]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="6" fill={i === 5 ? CRIMSON : CHARCOAL} />)}
        </>
      )}
      {n === 3 && [10, 28, 46].map((y) => (
        <g key={y}><path d={`M8 ${y}H72`} stroke={CHARCOAL} strokeWidth="5" strokeLinecap="round" /><circle cx="84" cy={y} r="7" fill={CRIMSON} /></g>
      ))}
      {n === 4 && [[22, 3], [50, 3], [22, 31], [50, 31]].map(([x, y], i) => <rect key={i} x={x} y={y} width="23" height="23" rx="6" fill={i === 1 ? CRIMSON : CHARCOAL} />)}
    </svg>
  );
}

export function ArcFoliosHero() {
  const { ref, seen, running } = useStage<HTMLDivElement>(0.1);
  return (
    <section className="relative isolate overflow-hidden bg-mist text-ink">
      {/* the header's text is white, so it keeps a charcoal band behind it */}
      <div aria-hidden className="h-[86px] bg-abyss lg:h-24" />
      <div ref={ref} className="container-page pb-16 pt-5 lg:pb-24">
        <div className="[&_a]:text-ink-soft [&_a:hover]:text-brand [&_ol]:text-ink-soft [&_span]:text-ink [&_svg]:text-ink-mute">
          <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "ArcFolios" }]} />
        </div>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
          <div>
            {/* clear space around the logo is half the height of its capital F */}
            <Logo className="w-[200px] sm:w-[250px]" />
            <p className="mt-8 text-[15px] font-semibold text-brand">{H.eyebrow}</p>
            <h1 className="mt-3 text-[34px] leading-[1.14] tracking-[-0.025em] text-ink sm:text-[46px] lg:text-[52px]">{H.h1}</h1>
            <p className="mt-5 max-w-[620px] text-[18px] leading-[1.6] text-ink sm:text-[19px]">{H.subhead}</p>
            <p className="mt-4 max-w-[620px] text-[16px] leading-[1.7] text-ink-soft">{H.body}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#cta-form" className="inline-flex min-h-12 items-center justify-center rounded-[8px] bg-brand px-7 text-[16px] font-semibold text-on-brand transition-[background-color,transform] duration-200 ease-out hover:bg-brand-600 active:scale-[0.97]">{H.primary}</a>
              <a href="#demo" onClick={() => window.dispatchEvent(new Event(PLAY_DEMO))}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[8px] border-2 border-ink px-6 text-[16px] font-semibold text-ink transition-[background-color,color,transform] duration-200 ease-out hover:bg-ink hover:text-white active:scale-[0.97]">
                <svg aria-hidden viewBox="0 0 12 14" className="size-3 fill-current"><path d="M1 1l10 6-10 6z" /></svg>
                {H.secondary}
              </a>
            </div>
          </div>
          <IdeaToDossier seen={seen} play={running} />
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {H.stats.map((s, i) => (
            <motion.li key={s.value} initial={{ opacity: 0, y: 14 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.5, delay: 0.5 + i * 0.1, ease: EASE }}
              className="flex items-center gap-5 rounded-[16px] border border-line bg-white p-5 shadow-card">
              <Count n={s.value} />
              <p className="min-w-0">
                <span className="block font-display text-[36px] font-bold leading-none text-ink">{s.value}</span>
                <span className="mt-1.5 block text-[14.5px] leading-snug text-ink-soft">{s.label}</span>
              </p>
            </motion.li>
          ))}
        </ul>
        <p className="mt-6 flex items-start justify-center gap-3 text-center text-[16px] font-semibold leading-snug text-ink">
          <span aria-hidden className="mt-[0.55em] h-0.5 w-6 shrink-0 bg-brand" />
          {H.proof}
        </p>
      </div>
    </section>
  );
}
