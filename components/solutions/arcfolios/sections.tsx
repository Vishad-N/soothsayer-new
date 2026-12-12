"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ARCFOLIOS as P } from "@/data/productPages";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { EASE, Flow, Rise, loop, useCycle, useStage } from "../kit";
import { Bar, CHARCOAL, CRIMSON, GREY, Glyph, LINE, Logo, OFF, TINT, Tick, WHITE, Word } from "./brand";
import { STAGE_ART } from "./StageArt";

/** The hero's "Watch the demo" button asks the player further down to start. */
export const PLAY_DEMO = "arcfolios:play-demo";

/* ------------------------------------------------------------- demo --- */

export function Demo() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const play = () => setPlaying(true);
    window.addEventListener(PLAY_DEMO, play);
    return () => window.removeEventListener(PLAY_DEMO, play);
  }, []);
  const { id, title } = P.video;
  return (
    <div className="mx-auto max-w-[1000px]">
      <Heading dark center>{P.hero.secondary}</Heading>
      <div className="mt-9 aspect-video overflow-hidden rounded-[18px] border border-white/20 bg-black shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
        {playing ? (
          <iframe className="size-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          // the cover is drawn in the brand's own colours rather than taken from the video host
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${title}`} className="group flex size-full flex-col items-center justify-center gap-6 bg-coal sm:gap-10">
            <Logo reverse className="w-[180px] sm:w-[320px]" />
            <span aria-hidden className="grid size-14 place-items-center rounded-full bg-brand text-white ring-8 ring-white/15 transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-95 sm:size-20">
              <svg viewBox="0 0 12 14" className="ml-1 size-5 fill-current sm:size-6"><path d="M1 1l10 6-10 6z" /></svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- problem --- */

function ProblemArt({ i, play }: { i: number; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 320 170" className="h-auto w-full">
      {i === 0 && (
        // a whole proposal is expected; a single line arrives
        <>
          <rect x="160" y="16" width="140" height="138" rx="12" fill="none" stroke={GREY} strokeWidth="1.8" strokeDasharray="6 7" />
          {[42, 64, 86, 108, 130].map((y) => <Bar key={y} x={180} y={y} w={y === 130 ? 62 : 100} />)}
          <motion.g {...loop(play, { x: [0, 8, 0] }, { x: 0 }, { duration: 2.8 })}>
            <rect x="16" y="62" width="176" height="46" rx="23" fill={WHITE} stroke={CHARCOAL} strokeWidth="2" />
            <circle cx="42" cy="85" r="13" fill={CRIMSON} />
            <Glyph name="spark" x={42} y={85} s={18} color={WHITE} />
            <Bar x={66} y={81} w={104} h={8} fill={CHARCOAL} />
          </motion.g>
        </>
      )}
      {i === 1 && (
        // one idea, three places it has to be looked up
        <>
          {[["docs", 32], ["globe", 85], ["target", 138]].map(([icon, y], k) => (
            <g key={icon}>
              <Flow d={`M96 85C150 85 150 ${y} 204 ${y}`} play={play} color={CRIMSON} delay={k * 0.3} dur={2} />
              <circle cx="232" cy={Number(y)} r="25" fill={WHITE} stroke={CHARCOAL} strokeWidth="2" />
              <Glyph name={String(icon)} x={232} y={Number(y)} s={28} />
            </g>
          ))}
          <circle cx="68" cy="85" r="32" fill={CHARCOAL} />
          <Glyph name="spark" x={68} y={85} s={34} color={WHITE} />
        </>
      )}
      {i === 2 && (
        // a finding, tied to the source behind it
        <>
          <rect x="14" y="36" width="132" height="98" rx="12" fill={WHITE} stroke={CHARCOAL} strokeWidth="2" />
          <Word x={32} y={64} size={15}>Finding</Word>
          <Bar x={32} y={80} w={96} />
          <Bar x={32} y={98} w={74} />
          <Bar x={32} y={116} w={86} />
          <Flow d="M146 85H198" play={play} color={CRIMSON} dur={1.4} />
          <rect x="198" y="36" width="108" height="98" rx="12" fill={TINT} stroke={CRIMSON} strokeWidth="2" />
          <Glyph name="docs" x={252} y={74} s={38} />
          <Word x={252} y={116} anchor="middle" size={15} color={CRIMSON}>Source</Word>
        </>
      )}
    </svg>
  );
}

export function Problem() {
  const { ref, seen, running } = useStage(0.2);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[760px]">{P.problem.heading}</Heading>
      <ul className="mt-11 grid gap-5 md:grid-cols-3">
        {P.problem.points.map((text, i) => (
          <Rise as="li" key={text} seen={seen} i={i} className="overflow-hidden rounded-[18px] border border-line bg-white shadow-card">
            <div className="bg-mist px-5 py-5"><ProblemArt i={i} play={running} /></div>
            <p className="p-6 text-[17px] leading-[1.6] text-ink">{text}</p>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------------- how --- */

export function How() {
  const { ref, seen, running, reduce } = useStage(0.3);
  const { active, setActive, hold } = useCycle(P.how.stages.length, running, 4600);
  const Art = STAGE_ART[active];
  const stage = P.how.stages[active];
  return (
    <div ref={ref}>
      <Heading center>{P.how.heading}</Heading>
      <div {...hold} className="mt-11 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10">
        <ol className="grid gap-2.5">
          {P.how.stages.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title}>
                <button type="button" aria-pressed={on} onClick={() => setActive(i)}
                  className={cn("flex w-full gap-4 rounded-[14px] border-2 bg-white p-4 text-left transition-[border-color,box-shadow] duration-200 ease-out", on ? "border-brand shadow-lift" : "border-line hover:border-brand/50")}>
                  <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full font-display text-[15px] font-bold transition-colors duration-200", on ? "bg-brand text-white" : "bg-abyss text-white")}>{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block pt-1.5 font-display text-[18px] font-bold leading-snug text-ink">{s.title}</span>
                    <span className="mt-1.5 block text-[15px] leading-[1.6] text-ink-soft">{s.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <figure className="order-first rounded-[20px] border border-line bg-white p-4 shadow-lift sm:p-7 lg:order-last">
          <svg viewBox="0 0 480 360" className="h-auto w-full" role="img" aria-label={`Stage ${active + 1}, ${stage.title}: ${stage.text}`}>
            {seen && <Art key={active} still={reduce} />}
          </svg>
          {/* where this stage sits on the path */}
          <svg aria-hidden viewBox="0 0 480 46" className="mt-3 h-auto w-full">
            <path d="M20 40C120 -6 360 -6 460 40" fill="none" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
            <motion.path d="M20 40C120 -6 360 -6 460 40" fill="none" stroke={CRIMSON} strokeWidth="3" strokeLinecap="round"
              initial={false} animate={{ pathLength: Math.max(active / 5, 0.001), opacity: active ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} />
            {[[20, 40], [102, 15], [192, 6.5], [288, 6.5], [378, 15], [460, 40]].map(([x, y], i) => (
              <circle key={x} cx={x} cy={y} r={i === active ? 6 : 4.5} fill={i <= active ? CRIMSON : GREY} />
            ))}
          </svg>
        </figure>
      </div>
      <p className="mx-auto mt-10 max-w-[760px] text-center font-display text-[20px] font-bold leading-snug text-ink sm:text-[23px]">{P.how.line}</p>
    </div>
  );
}

/* ------------------------------------------------------------ checks --- */

const CHECK_ICONS = { internal: "factory", external: "globe", strategy: "target" };

function CheckArt({ name, play }: { name: keyof typeof CHECK_ICONS; play: boolean }) {
  const pulse = (delay: number) => loop(play, { opacity: [0.35, 1, 0.35] }, { opacity: 1 }, { duration: 2.4, delay });
  return (
    <svg aria-hidden viewBox="0 0 300 160" className="h-auto w-full">
      {name === "internal" && (
        // sites, programs and functions feeding one search
        <>
          {[[50, 36], [50, 124], [250, 36], [250, 124]].map(([x, y], i) => (
            <g key={i}>
              <Flow d={`M${x} ${y}L150 80`} play={play} color={GREY} delay={i * 0.3} dur={2} />
              <circle cx={x} cy={y} r="23" fill={CHARCOAL} stroke={GREY} strokeWidth="1.6" />
              <Glyph name={["factory", "docs", "teams", "factory"][i]} x={x} y={y} s={26} color={WHITE} />
            </g>
          ))}
          <circle cx="150" cy="80" r="34" fill={CRIMSON} />
          <Glyph name="docs" x={150} y={80} s={36} color={WHITE} />
        </>
      )}
      {name === "external" && (
        // four kinds of outside source around the globe
        <>
          <circle cx="150" cy="80" r="46" fill="none" stroke={GREY} strokeWidth="1.8" />
          <ellipse cx="150" cy="80" rx="20" ry="46" fill="none" stroke={GREY} strokeWidth="1.2" />
          <path d="M104 80h92M112 55h76M112 105h76" stroke={GREY} strokeWidth="1.2" />
          {[["Products", 12, 18], ["Research", 202, 18], ["Filings", 12, 114], ["Patents", 202, 114]].map(([t, x, y], i) => (
            <motion.g key={t} {...pulse(i * 0.45)}>
              <rect x={Number(x)} y={Number(y)} width="86" height="30" rx="15" fill={WHITE} />
              <Word x={Number(x) + 43} y={Number(y) + 20} anchor="middle" size={13}>{t}</Word>
            </motion.g>
          ))}
          <circle cx="150" cy="80" r="9" fill={CRIMSON} />
        </>
      )}
      {name === "strategy" && (
        // the idea read against each stated target
        <>
          <circle cx="76" cy="80" r="60" fill="none" stroke={GREY} strokeWidth="1.8" />
          <circle cx="76" cy="80" r="39" fill="none" stroke={GREY} strokeWidth="1.8" />
          <circle cx="76" cy="80" r="19" fill={CRIMSON} />
          {["Priorities", "P&L lines", "Targets", "Roadmap"].map((t, i) => (
            <g key={t}>
              <Flow d={`M95 80C130 80 134 ${26 + i * 36} 166 ${26 + i * 36}`} play={play} color={WHITE} delay={i * 0.25} dur={2} w={2.4} />
              <rect x="166" y={12 + i * 36} width="124" height="28" rx="14" fill={WHITE} />
              <Word x={228} y={31 + i * 36} anchor="middle" size={13}>{t}</Word>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

export function Checks() {
  const { ref, seen, running } = useStage(0.2);
  return (
    <div ref={ref}>
      <Heading dark center>{P.checks.heading}</Heading>
      {/* one draft splitting into three lanes; on small screens the cards simply stack */}
      <svg aria-hidden viewBox="0 0 1200 110" className="mx-auto mt-8 hidden h-auto w-full lg:block">
        <rect x="540" y="2" width="120" height="40" rx="20" fill={WHITE} />
        <Word x={600} y={28} anchor="middle">Idea</Word>
        {[196, 600, 1004].map((x, i) => <Flow key={x} d={`M600 42C600 86 ${x} 56 ${x} 110`} play={running} color={WHITE} delay={i * 0.2} dur={2.2} />)}
      </svg>
      <ul className="mt-10 grid gap-5 lg:mt-0 lg:grid-cols-3">
        {P.checks.items.map((c, i) => (
          <Rise as="li" key={c.key} seen={seen} i={i} className="rounded-[18px] border border-white/18 bg-white/[0.05] p-6 sm:p-7">
            <CheckArt name={c.key} play={running} />
            <h3 className="mt-6 font-display text-[22px] font-bold text-white">{c.name}</h3>
            <p className="mt-3 text-[16px] leading-[1.7] text-white/85">{c.text}</p>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------- examples --- */

function ExampleArt({ name, play }: { name: (typeof P.examples.items)[number]["key"]; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 220 150" className="h-auto w-full">
      {name === "plant" && (
        // a camera over the line spots the part with a fastener missing
        <>
          <rect x="90" y="8" width="40" height="28" rx="7" fill={CHARCOAL} />
          <circle cx="110" cy="28" r="7" fill={WHITE} />
          <motion.path d="M110 36L74 96h72z" fill={CRIMSON} {...loop(play, { opacity: [0.08, 0.24, 0.08] }, { opacity: 0.15 }, { duration: 2.4 })} />
          {[14, 82, 150].map((x, i) => (
            <g key={x}>
              <rect x={x} y="86" width="56" height="30" rx="6" fill={WHITE} stroke={i === 1 ? CRIMSON : CHARCOAL} strokeWidth="2" />
              <circle cx={x + 16} cy="101" r="5" fill={CHARCOAL} />
              <circle cx={x + 40} cy="101" r="5" fill={i === 1 ? WHITE : CHARCOAL} stroke={i === 1 ? CRIMSON : CHARCOAL} strokeWidth="2" strokeDasharray={i === 1 ? "3 3" : undefined} />
            </g>
          ))}
          <rect x="6" y="118" width="208" height="12" rx="6" fill={CHARCOAL} />
          {[22, 66, 110, 154, 198].map((x) => <circle key={x} cx={x} cy="140" r="7" fill={GREY} />)}
        </>
      )}
      {name === "rnd" && (
        // a bracket with weight taken out of it
        <>
          <path d="M44 16h34v86h98v34H44z" fill={WHITE} stroke={CHARCOAL} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M78 60l42 42H78z" fill={TINT} stroke={CRIMSON} strokeWidth="2" strokeLinejoin="round" />
          {[[61, 34], [61, 78], [110, 119], [156, 119]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill={OFF} stroke={CHARCOAL} strokeWidth="2" />)}
          <motion.g {...loop(play, { y: [0, -6, 0] }, { y: 0 }, { duration: 2.6 })}>
            <circle cx="160" cy="46" r="24" fill={CRIMSON} />
            <path d="M160 58V35M151 44l9-10 9 10" fill="none" stroke={WHITE} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </>
      )}
      {name === "warranty" && (
        // claims creeping upward, caught before the spike
        <>
          <path d="M14 132H208M14 132V18" fill="none" stroke={CHARCOAL} strokeWidth="2" strokeLinecap="round" />
          <path d="M22 118L50 116L76 119L102 110L126 96" fill="none" stroke={CHARCOAL} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M126 96L152 68L176 40L200 22" fill="none" stroke={GREY} strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
          <motion.circle cx="126" cy="96" r="18" fill="none" stroke={CRIMSON} strokeWidth="2" style={{ transformOrigin: "126px 96px", transformBox: "view-box" }}
            {...loop(play, { scale: [0.7, 1.3], opacity: [1, 0] }, { scale: 1, opacity: 1 }, { duration: 1.8, ease: "easeOut" })} />
          <circle cx="126" cy="96" r="8" fill={CRIMSON} />
        </>
      )}
      {name === "duplicate" && (
        // the same idea from two plants merging into one case
        <>
          {[34, 116].map((y, i) => (
            <g key={y}>
              <rect x="8" y={y - 24} width="52" height="48" rx="10" fill={WHITE} stroke={CHARCOAL} strokeWidth="2" />
              <Glyph name="factory" x={34} y={y} s={30} color={CHARCOAL} />
              <Flow d={`M60 ${y}C100 ${y} 104 75 142 75`} play={play} color={CRIMSON} delay={i * 0.15} dur={1.8} />
            </g>
          ))}
          <rect x="142" y="44" width="68" height="62" rx="12" fill={CRIMSON} />
          <Word x={176} y={72} anchor="middle" size={14} color={WHITE}>One</Word>
          <Word x={176} y={91} anchor="middle" size={14} color={WHITE}>case</Word>
        </>
      )}
    </svg>
  );
}

export function Examples() {
  const { ref, seen, running } = useStage(0.15);
  const [ideaLabel, addsLabel] = P.examples.columns;
  return (
    <div ref={ref}>
      <div className="text-center">
        <p className="mx-auto inline-block rounded-full border-2 border-brand px-4 py-1 text-[14px] font-semibold text-brand">{P.examples.label}</p>
        <Heading center className="mt-4">{P.examples.heading}</Heading>
        <p className="mx-auto mt-4 max-w-[620px] text-[18px] leading-[1.6] text-ink-soft">{P.examples.intro}</p>
      </div>
      <ul className="mt-11 grid gap-5 lg:grid-cols-2">
        {P.examples.items.map((x, i) => (
          <Rise as="li" key={x.key} seen={seen} i={i} className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-card sm:flex-row">
            <div className="grid shrink-0 place-items-center bg-mist p-5 sm:w-[210px]">
              <div className="w-full max-w-[220px]"><ExampleArt name={x.key} play={running} /></div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-[19px] font-bold leading-snug text-ink">{x.area}</h3>
              <dl className="mt-4 text-[15.5px] leading-[1.6]">
                <dt className="font-semibold text-ink-mute">{ideaLabel}</dt>
                <dd className="mt-1 text-ink">{x.idea}</dd>
                <dt className="mt-4 font-semibold text-brand">{addsLabel}</dt>
                <dd className="mt-1 text-ink">{x.adds}</dd>
              </dl>
            </div>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------- evidence --- */

/** A dossier page with the part each promise refers to lit up. */
function Dossier({ active }: { active: number }) {
  const mark = (i: number) => ({ initial: false as const, animate: { opacity: i === active ? 1 : 0 }, transition: { duration: 0.3 } });
  const rows = [
    { y: 82, title: "Finding", tag: "Source", icon: "docs" },
    { y: 190, title: "Strategy fit", tag: "Unresolved", icon: "target" },
    { y: 298, title: "Score and rationale", tag: "Confidence", icon: "gauge" },
  ];
  return (
    <svg viewBox="0 0 440 420" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label="A dossier page showing a finding with its source, a strategy fit marked unresolved, and a score with a rationale and confidence level">
      <rect x="20" y="14" width="408" height="400" rx="18" fill={CHARCOAL} opacity="0.08" />
      <rect x="12" y="6" width="408" height="400" rx="18" fill={WHITE} stroke={CHARCOAL} strokeWidth="2" />
      <path d="M12 24a18 18 0 0118-18h372a18 18 0 0118 18v38H12z" fill={CHARCOAL} />
      <Word x={36} y={41} color={WHITE} size={18}>Reviewer dossier</Word>
      {rows.map((r, i) => (
        <g key={r.title}>
          <motion.rect x="26" y={r.y - 6} width="380" height="98" rx="14" fill={TINT} stroke={CRIMSON} strokeWidth="2.4" {...mark(i)} />
          <circle cx="62" cy={r.y + 26} r="18" fill={CHARCOAL} />
          <Glyph name={r.icon} x={62} y={r.y + 26} s={22} color={WHITE} />
          <Word x={94} y={r.y + 22} size={17}>{r.title}</Word>
          <Bar x={94} y={r.y + 36} w={196} />
          <Bar x={94} y={r.y + 52} w={150} />
          <rect x="94" y={r.y + 64} width="124" height="22" rx="11" fill={i === active ? CRIMSON : CHARCOAL} />
          <Word x={156} y={r.y + 79} anchor="middle" size={12.5} color={WHITE}>{r.tag}</Word>
        </g>
      ))}
      <Tick x={378} y={108} r={13} />
      <circle cx="378" cy="216" r="13" fill={WHITE} stroke={CRIMSON} strokeWidth="2.4" strokeDasharray="5 4" />
      <Word x={378} y={222} anchor="middle" color={CRIMSON} size={16}>?</Word>
      {[0, 1, 2].map((k) => <rect key={k} x={330 + k * 22} y="318" width="16" height="16" rx="4" fill={k < 2 ? CRIMSON : LINE} />)}
    </svg>
  );
}

export function Evidence() {
  const { ref, running } = useStage(0.3);
  const { active, setActive, hold } = useCycle(P.evidence.items.length, running, 3600);
  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div {...hold}>
        <Heading>{P.evidence.heading}</Heading>
        <ul className="mt-8 grid gap-3">
          {P.evidence.items.map((it, i) => (
            <li key={it.title}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}
                className={cn("block w-full rounded-r-[12px] border-l-4 py-4 pl-5 pr-4 text-left transition-colors duration-200", i === active ? "border-brand bg-white shadow-card" : "border-line hover:border-brand/50")}>
                <span className="block font-display text-[19px] font-bold text-ink">{it.title}</span>
                <span className="mt-1.5 block text-[16px] leading-[1.65] text-ink-soft">{it.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Dossier active={active} />
    </div>
  );
}

/* ----------------------------------------------------------- changes --- */

export function Changes() {
  const { ref, seen } = useStage(0.2);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[760px]">{P.changes.heading}</Heading>
      <ul className="mt-11 grid gap-5 md:grid-cols-3">
        {P.changes.columns.map((c, i) => (
          <Rise as="li" key={c.who} seen={seen} i={i} className="rounded-[18px] border border-line bg-white p-7 shadow-card">
            <svg aria-hidden viewBox="0 0 80 80" className="size-20">
              <circle cx="40" cy="40" r="40" fill={CHARCOAL} />
              <Glyph name={["spark", "audit", "target"][i]} x={40} y={40} s={42} color={WHITE} />
              <circle cx="66" cy="16" r="9" fill={CRIMSON} stroke={WHITE} strokeWidth="3" />
            </svg>
            <h3 className="mt-5 font-display text-[21px] font-bold text-ink">{c.who}</h3>
            <ul className="mt-4 grid gap-3.5">
              {c.points.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] leading-[1.6] text-ink">
                  <span aria-hidden className="mt-[0.7em] h-0.5 w-4 shrink-0 bg-brand" />
                  {p}
                </li>
              ))}
            </ul>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------ origin --- */

/* ideas as dots: x is the pain they address, y the gain; the top corner goes onto the roadmap */
const IDEAS = [[88, 232], [124, 196], [152, 244], [112, 140], [196, 214], [236, 232], [104, 96], [168, 164]];
const CHOSEN = [[232, 96], [270, 68], [214, 62]];

function Matrix({ play, seen }: { play: boolean; seen: boolean }) {
  return (
    <svg viewBox="0 0 520 320" className="h-auto w-full" role="img" aria-label="Ideas plotted by pain against gain, with the highest ones moved onto a roadmap">
      <rect x="180" y="24" width="130" height="122" rx="12" fill={TINT} stroke={CRIMSON} strokeWidth="1.6" strokeDasharray="6 6" />
      <path d="M50 270H312M50 270V20" fill="none" stroke={CHARCOAL} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M180 270V24M50 146H310" stroke={LINE} strokeWidth="1.6" />
      <Word x={180} y={298} anchor="middle" size={17}>Pain</Word>
      <g transform="rotate(-90 22 146)"><Word x={22} y={152} anchor="middle" size={17}>Gain</Word></g>
      {IDEAS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill={GREY} />)}
      {CHOSEN.map(([x, y], i) => (
        <motion.circle key={x} cx={x} cy={y} r="11" fill={CRIMSON} initial={{ opacity: 0, y: 40 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.4 + i * 0.2, ease: EASE }} />
      ))}
      <Flow d="M310 84H358" play={play} color={CRIMSON} dur={1.2} />
      <Word x={366} y={44} size={17}>Roadmap</Word>
      <path d="M376 66V240" stroke={CHARCOAL} strokeWidth="2.4" />
      {[84, 154, 224].map((y, i) => (
        <g key={y}>
          <circle cx="376" cy={y} r="9" fill={i === 0 ? CRIMSON : WHITE} stroke={CHARCOAL} strokeWidth="2.4" />
          <rect x="398" y={y - 22} width="110" height="44" rx="10" fill={WHITE} stroke={LINE} strokeWidth="1.5" />
          <Bar x={412} y={y - 9} w={78} fill={CHARCOAL} />
          <Bar x={412} y={y + 5} w={54} />
        </g>
      ))}
    </svg>
  );
}

export function Origin() {
  const { ref, seen, running } = useStage(0.3);
  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
      <div>
        <Heading>{P.origin.heading}</Heading>
        <p className="mt-6 text-[18px] leading-[1.75] text-ink-soft">
          {P.origin.text.map((part) =>
            part.href
              ? <Link key={part.t} href={part.href} className="font-semibold text-brand underline underline-offset-4 hover:text-ink">{part.t}</Link>
              : <span key={part.t}>{part.t}</span>,
          )}
        </p>
      </div>
      <Matrix play={running} seen={seen} />
    </div>
  );
}
