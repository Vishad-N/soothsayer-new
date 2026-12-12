"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { AVANTIQ_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { EASE, Ico, Rise, useCycle, useStage } from "../kit";

/**
 * "Independent applications. One familiar pattern."
 *
 * The frame never moves: three stages over one AvantiQ foundation. Choosing an application
 * changes only what is inside the stages, so the sentence in the heading is what you see.
 * The pictures are deliberately schematic; they carry no figures.
 */
const HOLD = 5200;
const TABS = ["bank", "human", "eye", "factory", "cart"];

/* ------------------------------------------------- picture primitives --- */

type Still = { still: boolean };

function Pop({ i, still, children, x = 0, y = 12 }: Still & { i: number; children: React.ReactNode; x?: number; y?: number }) {
  return (
    <motion.g initial={{ opacity: 0, x, y }} animate={{ opacity: 1, x: 0, y: 0 }} transition={still ? { duration: 0 } : { duration: 0.55, delay: 0.1 + i * 0.1, ease: EASE }}>
      {children}
    </motion.g>
  );
}

function Grow({ x, y, w, h, fill, i, still, up = false, r = h / 2 }: Still & { x: number; y: number; w: number; h: number; fill: string; i: number; up?: boolean; r?: number }) {
  return (
    <motion.rect x={x} y={y} width={w} height={h} rx={r} fill={fill} initial={up ? { scaleY: 0 } : { scaleX: 0 }} animate={up ? { scaleY: 1 } : { scaleX: 1 }}
      transition={still ? { duration: 0 } : { duration: 0.6, delay: 0.35 + i * 0.09, ease: EASE }} style={{ originX: 0, originY: 1, transformBox: "fill-box" }} />
  );
}

function Draw({ d, color, i, still, w = 2.4 }: Still & { d: string; color: string; i: number; w?: number }) {
  return <motion.path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={still ? { duration: 0 } : { duration: 0.8, delay: 0.35 + i * 0.12, ease: EASE }} />;
}

const Icon = ({ name, x, y, s = 22, color }: { name: string; x: number; y: number; s?: number; color: string }) => (
  <g transform={`translate(${x - s / 2} ${y - s / 2})`} color={color}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
);

const Card = ({ x, y, w, h, fill = "#fff", stroke = "#D5DFDB" }: { x: number; y: number; w: number; h: number; fill?: string; stroke?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx="11" fill={fill} stroke={stroke} />
);

const Badge = ({ x, y, icon, fill = "#E6EEEB", color = "#28574F" }: { x: number; y: number; icon: string; fill?: string; color?: string }) => (
  <g><circle cx={x} cy={y} r="16" fill={fill} /><Icon name={icon} x={x} y={y} s={20} color={color} /></g>
);

const SOFT = "#D5DFDB";
const MID = "#8FB2A9";
const TEAL = "#28574F";
const BRAND = "#4F8A7E";
const LIGHT = "#FFCB05";
const FAINT = "rgba(250,251,249,0.35)";
const PALE = "#FAFBF9";

/** A sheet of paper with a heading bar and body lines. */
function Sheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <Card x={x} y={y} w={w} h={h} />
      <rect x={x + 12} y={y + 13} width={w * 0.5} height="7" rx="3.500" fill={TEAL} />
      {[32, 45, 58, 71].filter((v) => v < h - 10).map((v, k) => <rect key={v} x={x + 12} y={y + v} width={(w - 24) * [1, 0.82, 0.92, 0.6][k]} height="5" rx="2.500" fill={SOFT} />)}
    </g>
  );
}

/* ----------------------------------------------- stage one: what comes in --- */

const INPUTS = [
  // evidence collection: sources fanned out
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still} x={26}><g transform="rotate(-11 92 92)"><Sheet x={44} y={42} w={96} h={102} /></g></Pop>
      <Pop i={1} still={still} x={-26}><g transform="rotate(10 168 92)"><Sheet x={122} y={42} w={96} h={102} /></g></Pop>
      <Pop i={2} still={still}><Sheet x={82} y={30} w={100} h={112} /><Badge x={180} y={140} icon="docs" /></Pop>
    </g>
  ),
  // customer context: who they are and what came before
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still}><Card x={36} y={28} w={190} h={58} /><Badge x={64} y={57} icon="human" /><rect x="90" y="45" width="84" height="8" rx="4" fill={TEAL} /><rect x="90" y="62" width="116" height="6" rx="3" fill={SOFT} /></Pop>
      {[0, 1, 2].map((k) => (
        <Pop key={k} i={k + 1} still={still} x={-14} y={0}>
          <circle cx="56" cy={112 + k * 22} r="4.500" fill={BRAND} />
          <rect x="72" y={108 + k * 22} width={[142, 108, 128][k]} height="8" rx="4" fill={SOFT} />
        </Pop>
      ))}
      <path d="M56 117v36" stroke={MID} strokeWidth="1.500" />
    </g>
  ),
  // case inputs: a folder of files
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still}><path d="M46 46a8 8 0 018-8h48l12 14h94a8 8 0 018 8v86a8 8 0 01-8 8H54a8 8 0 01-8-8z" fill="#C9D8D3" /></Pop>
      {[0, 1, 2].map((k) => (
        <Pop key={k} i={k + 1} still={still} y={22}>
          <Card x={62} y={62 + k * 28} w={136} h={24} />
          <rect x="74" y={70 + k * 28} width="9" height="9" rx="2.500" fill={BRAND} />
          <rect x="92" y={71 + k * 28} width={[86, 62, 76][k]} height="7" rx="3.500" fill={SOFT} />
        </Pop>
      ))}
    </g>
  ),
  // operational evidence: a live reading with an event on it
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still}><Card x={30} y={32} w={200} h={112} /></Pop>
      {[58, 88, 118].map((y) => <path key={y} d={`M44 ${y}h172`} stroke="#E8EFEC" />)}
      <Draw still={still} i={1} color={TEAL} d="M44 96l18-6 16 8 18-12 16 4 14-34 12 62 14-30 18 6 16-8 30 4" />
      <Pop i={6} still={still}><circle cx="126" cy="56" r="11" fill="#FFCB05" opacity="0.25" /><circle cx="126" cy="56" r="5" fill="#E6B700" /></Pop>
      <Pop i={4} still={still}><Badge x={214} y={142} icon="factory" /></Pop>
    </g>
  ),
  // business question, asked in words
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still}>
        <path d="M44 42a14 14 0 0114-14h132a14 14 0 0114 14v52a14 14 0 01-14 14h-96l-28 24v-24h-8a14 14 0 01-14-14z" fill="#fff" stroke="#D5DFDB" />
      </Pop>
      <Grow still={still} i={1} x={64} y={48} w={108} h={9} fill={TEAL} />
      <Grow still={still} i={2} x={64} y={66} w={122} h={7} fill={SOFT} />
      <Grow still={still} i={3} x={64} y={82} w={76} h={7} fill={SOFT} />
      <Pop i={5} still={still}><circle cx="204" cy="132" r="22" fill={TEAL} /><text x="204" y="141" textAnchor="middle" fontSize="26" fontWeight="700" fill="#fff" fontFamily="var(--font-sans)">?</text></Pop>
    </g>
  ),
];

/* ------------------------------------------- stage two: the thinking --- */

const REASONING = [
  // analysis
  ({ still }: Still) => (
    <g>
      <path d="M40 142h182" stroke={MID} strokeWidth="1.500" />
      {[38, 62, 50, 82, 70, 96].map((h, k) => <Grow key={k} still={still} up i={k} x={50 + k * 29} y={140 - h} w={18} h={h} r={5} fill={k % 2 ? MID : "#B3C8C1"} />)}
      <Draw still={still} i={5} color={TEAL} d="M59 94L88 70L117 82L146 50L175 62L204 34" />
      <Pop i={9} still={still}><circle cx="204" cy="34" r="6" fill={TEAL} stroke="#fff" strokeWidth="2.500" /></Pop>
    </g>
  ),
  // support reasoning: one context, several considerations, one choice
  ({ still }: Still) => (
    <g>
      {[44, 86, 128].map((y, k) => <Draw key={y} still={still} i={k} color={MID} d={`M64 86C100 86 100 ${y} 132 ${y}`} />)}
      {[44, 86, 128].map((y, k) => <Draw key={y} still={still} i={k + 3} color={k === 1 ? TEAL : "#B3C8C1"} w={k === 1 ? 3 : 1.600} d={`M132 ${y}C164 ${y} 164 86 196 86`} />)}
      <Pop i={0} still={still}><Badge x={56} y={86} icon="human" /></Pop>
      {[44, 86, 128].map((y, k) => <Pop key={y} i={k + 1} still={still}><circle cx="132" cy={y} r="13" fill="#fff" stroke={k === 1 ? TEAL : MID} strokeWidth="2" /><circle cx="132" cy={y} r="4.500" fill={k === 1 ? TEAL : MID} /></Pop>)}
      <Pop i={7} still={still}><Badge x={204} y={86} icon="spark" fill={TEAL} color="#fff" /></Pop>
    </g>
  ),
  // risk analysis: a sweep that finds two signals
  ({ still }: Still) => (
    <g>
      {[68, 47, 26].map((r) => <circle key={r} cx="130" cy="88" r={r} fill={r === 68 ? "#fff" : "none"} stroke="#C9D8D3" />)}
      <path d="M62 88h136M130 20v136" stroke="#E1EAE6" />
      <motion.g style={{ transformOrigin: "130px 88px", transformBox: "view-box" }} initial={{ rotate: -90 }} animate={{ rotate: still ? 40 : 270 }} transition={still ? { duration: 0 } : { duration: 2.2, ease: "easeInOut" }}>
        <path d="M130 88V20a68 68 0 0148 20z" fill={BRAND} opacity="0.22" />
        <path d="M130 88L178 40" stroke={BRAND} strokeWidth="2.400" strokeLinecap="round" />
      </motion.g>
      <Pop i={8} still={still}><circle cx="161" cy="62" r="11" fill="#FFCB05" opacity="0.25" /><circle cx="161" cy="62" r="5" fill="#E6B700" /></Pop>
      <Pop i={12} still={still}><circle cx="100" cy="116" r="11" fill="#FFCB05" opacity="0.25" /><circle cx="100" cy="116" r="5" fill="#E6B700" /></Pop>
    </g>
  ),
  // impact: what the disruption reaches
  ({ still }: Still) => (
    <g>
      {[26, 48, 70].map((r, k) => (
        <motion.circle key={r} cx="130" cy="88" r={r} fill="none" stroke={BRAND} strokeWidth="1.600" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 0.55 - k * 0.15 }} transition={still ? { duration: 0 } : { duration: 0.8, delay: 0.2 + k * 0.25, ease: EASE }} style={{ transformOrigin: "130px 88px", transformBox: "view-box" }} />
      ))}
      {[[84, 52, "cart"], [186, 70, "gauge"], [96, 134, "docs"], [176, 128, "teams"]].map(([x, y, icon], k) => (
        <g key={icon as string}>
          <Draw still={still} i={k + 2} color={MID} w={1.600} d={`M130 88L${x} ${y}`} />
          <Pop i={k + 5} still={still}><Badge x={x as number} y={y as number} icon={icon as string} /></Pop>
        </g>
      ))}
      <Pop i={0} still={still}><circle cx="130" cy="88" r="20" fill={TEAL} /><Icon name="factory" x={130} y={88} s={24} color="#fff" /></Pop>
    </g>
  ),
  // guarded data query: the question passes a gate before it reaches data
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still}>
        {[0, 1, 2].map((k) => <g key={k}><path d={`M140 ${52 + k * 28}v22c0 7 18 12 40 12s40-5 40-12V${52 + k * 28}`} fill="#E6EEEB" stroke={TEAL} strokeWidth="1.600" /></g>)}
        <ellipse cx="180" cy="52" rx="40" ry="12" fill="#fff" stroke={TEAL} strokeWidth="1.600" />
      </Pop>
      <Draw still={still} i={2} color={BRAND} d="M32 94H68" />
      <Draw still={still} i={5} color={BRAND} d="M112 94H138" />
      <Pop i={3} still={still}><path d="M90 62l24 9v20c0 17-10 28-24 34-14-6-24-17-24-34V71z" fill={TEAL} /><Icon name="lock" x={90} y={92} s={24} color="#fff" /></Pop>
    </g>
  ),
];

/* ---------------------------------------------- stage three: what comes out --- */

function Tick({ x, y }: { x: number; y: number }) {
  return <g><circle cx={x} cy={y} r="9" fill="#28574F" /><path d={`M${x - 4} ${y}l3 3 5.500-6`} fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></g>;
}

const OUTPUTS = [
  // research report
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still} y={24}><rect x="62" y="18" width="136" height="146" rx="11" fill="#fff" /></Pop>
      <Grow still={still} i={1} x={78} y={34} w={74} h={9} fill={TEAL} />
      {[54, 66, 78].map((y, k) => <Grow key={y} still={still} i={k + 2} x={78} y={y} w={[104, 90, 98][k]} h={5} fill={SOFT} />)}
      {[20, 32, 26, 42, 52].map((h, k) => <Grow key={k} still={still} up i={k + 4} x={80 + k * 21} y={146 - h} w={13} h={h} r={3} fill={k === 4 ? BRAND : "#B3C8C1"} />)}
      <Pop i={9} still={still}><Tick x={196} y={22} /></Pop>
    </g>
  ),
  // response, sent back
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still}><rect x="34" y="34" width="128" height="40" rx="14" fill="rgba(255,255,255,0.12)" /><rect x="48" y="50" width="92" height="7" rx="3.500" fill={FAINT} /></Pop>
      <Pop i={2} still={still} y={20}><path d="M80 90a14 14 0 0114-14h118a14 14 0 0114 14v52l-20-14H94a14 14 0 01-14-14z" fill="#fff" transform="translate(0 6)" /></Pop>
      <Grow still={still} i={3} x={96} y={96} w={112} h={7} fill={TEAL} />
      <Grow still={still} i={4} x={96} y={111} w={90} h={7} fill={SOFT} />
      <Pop i={8} still={still}><Tick x={222} y={84} /></Pop>
    </g>
  ),
  // findings, each flagged
  ({ still }: Still) => (
    <g>
      {[0, 1, 2].map((k) => (
        <Pop key={k} i={k * 2} still={still} x={26} y={0}>
          <rect x="38" y={30 + k * 42} width="184" height="34" rx="10" fill="#fff" />
          <path d={`M54 ${56 + k * 42}V${38 + k * 42}h14l-4 5 4 5H54`} fill={k < 2 ? "#E6B700" : MID} stroke={k < 2 ? "#E6B700" : MID} strokeWidth="2" strokeLinejoin="round" />
          <rect x="82" y={40 + k * 42} width={[96, 118, 80][k]} height="7" rx="3.500" fill={TEAL} />
          <rect x="82" y={52 + k * 42} width={[120, 86, 108][k]} height="5" rx="2.500" fill={SOFT} />
        </Pop>
      ))}
    </g>
  ),
  // response guidance: ordered steps
  ({ still }: Still) => (
    <g>
      <path d="M58 48v80" stroke={LIGHT} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="3 6" />
      {[0, 1, 2].map((k) => (
        <Pop key={k} i={k * 2} still={still} x={20} y={0}>
          <circle cx="58" cy={46 + k * 42} r="14" fill={LIGHT} />
          <text x="58" y={51 + k * 42} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1B3F39" fontFamily="var(--font-mono)">{k + 1}</text>
          <rect x="84" y={29 + k * 42} width="140" height="34" rx="10" fill="#fff" />
          <rect x="98" y={39 + k * 42} width={[96, 112, 80][k]} height="7" rx="3.500" fill={TEAL} />
          <rect x="98" y={51 + k * 42} width={[70, 90, 104][k]} height="5" rx="2.500" fill={SOFT} />
        </Pop>
      ))}
    </g>
  ),
  // the answer, with the chart that supports it
  ({ still }: Still) => (
    <g>
      <Pop i={0} still={still} y={20}><rect x="42" y="24" width="176" height="132" rx="12" fill="#fff" /></Pop>
      <Pop i={2} still={still}><Tick x={64} y={46} /></Pop>
      <Grow still={still} i={2} x={82} y={38} w={110} h={8} fill={TEAL} />
      <Grow still={still} i={3} x={82} y={52} w={78} h={5} fill={SOFT} />
      <path d="M58 138h144" stroke={SOFT} />
      <Draw still={still} i={4} color={BRAND} w={3} d="M62 122L88 112L114 118L140 96L166 102L196 78" />
      <motion.path d="M62 122L88 112L114 118L140 96L166 102L196 78V138H62Z" fill={BRAND} initial={{ opacity: 0 }} animate={{ opacity: 0.14 }} transition={still ? { duration: 0 } : { duration: 0.6, delay: 1.3 }} />
      <Pop i={11} still={still}><circle cx="196" cy="78" r="5.500" fill={BRAND} stroke={PALE} strokeWidth="2.500" /></Pop>
    </g>
  ),
];

const STAGES = [INPUTS, REASONING, OUTPUTS];

/* --------------------------------------------------------- the section --- */

type ReferencesData = { heading: string; intro?: string; items: { name: string; flow: string[] }[]; extra?: { name: string; text: string } };

export function References({ d = AVANTIQ_PAGE.references }: { d?: ReferencesData }) {
  const { ref, seen, running, reduce } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.items.length, running, HOLD);
  const app = d.items[active];
  const strip = useRef<HTMLDivElement>(null);

  // on narrow screens the tabs scroll sideways: keep the chosen one in view without moving the page
  useEffect(() => {
    const list = strip.current;
    const tab = list?.children[active] as HTMLElement | undefined;
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const move = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    e.preventDefault();
    const next = (active + move + d.items.length) % d.items.length;
    setActive(next);
    (e.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <div ref={ref}>
      <Heading className="max-w-[760px]">{d.heading}</Heading>
      {d.intro && <p className="mt-6 max-w-[720px] text-lg leading-[1.7] text-ink-soft">{d.intro}</p>}

      <Rise seen={seen} className="mt-10">
        <div {...hold} className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_50px_90px_-55px_rgb(27_43_40/0.4)]">
          {/* choose an application */}
          <div ref={strip} role="tablist" aria-label="Reference applications" onKeyDown={onKey} className="relative flex gap-1.5 overflow-x-auto border-b border-line bg-mist/60 p-2 [scrollbar-width:none] lg:grid lg:grid-cols-5">
            {d.items.map((a, i) => {
              const on = i === active;
              return (
                <button key={a.name} id={`ref-tab-${i}`} type="button" role="tab" aria-selected={on} aria-controls="ref-panel" tabIndex={on ? 0 : -1} onClick={() => setActive(i)}
                  className={cn("relative flex min-h-14 shrink-0 items-center justify-center gap-2.5 rounded-[18px] px-4 text-[15px] font-semibold leading-snug transition-[color,transform] duration-200 ease-out active:scale-[0.97] lg:max-xl:flex-col lg:max-xl:gap-1 lg:max-xl:px-2 lg:max-xl:py-2.5", on ? "av-dark text-white" : "text-ink-soft hover:text-ink")}>
                  {/* the pill slides to the chosen tab */}
                  {on && <motion.span layoutId="ref-pill" aria-hidden className="absolute inset-0 overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,#28574F,#1B3F39)] shadow-[0_12px_22px_-12px_rgb(27_43_40/0.7)]" transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.18 }}>
                    <motion.span key={`${active}-${running}`} className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" style={{ originX: 0 }} initial={{ scaleX: running ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: running ? HOLD / 1000 : 0, ease: "linear" }} />
                  </motion.span>}
                  <Ico name={TABS[i]} className={cn("relative size-6 shrink-0", on ? "text-brand-300" : "text-[#007a96]")} />
                  <span className="relative whitespace-nowrap lg:whitespace-normal">{a.name}</span>
                  {/* every application's three stages, for screen readers */}
                  <span className="sr-only">: {a.flow.join(", ")}</span>
                </button>
              );
            })}
          </div>

          {/* the pattern */}
          <div id="ref-panel" role="tabpanel" aria-labelledby={`ref-tab-${active}`} className="bg-[radial-gradient(80%_70%_at_50%_0%,#F3F6F4,#ffffff_70%)] px-4 pt-5 sm:px-7 sm:pt-7">
            <ol className="grid gap-9 md:grid-cols-3 md:gap-9">
              {STAGES.map((set, k) => {
                const Art = set[active];
                const dark = k === 2;
                return (
                  <li key={k} className="relative">
                    <div className={cn("flex h-full flex-col overflow-hidden rounded-[20px] border", dark ? "av-dark border-transparent bg-[linear-gradient(155deg,#28574F,#1B3F39)]" : k === 1 ? "border-brand/35 bg-[linear-gradient(180deg,#EEF3F1,#FAFBF9)]" : "border-line bg-mist")}>
                      <p className="flex items-baseline gap-3 px-5 pt-5">
                        <span aria-hidden className={cn("font-mono text-[13px] font-semibold", dark ? "text-brand-300" : "text-[#007a96]")}>0{k + 1}</span>
                        <motion.span key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? { duration: 0 } : { duration: 0.4, delay: k * 0.1, ease: EASE }}
                          className={cn("inline-block font-display text-[19px] font-semibold leading-snug first-letter:uppercase", dark ? "text-white" : "text-ink")}>{app.flow[k]}</motion.span>
                      </p>
                      <svg aria-hidden viewBox="0 0 260 176" className="mx-auto h-auto w-full max-w-[340px] px-2 pb-3 pt-1">
                        <g key={seen ? active : "waiting"}><Art still={!!reduce} /></g>
                      </svg>
                    </div>
                    {/* the hand-over to the next stage */}
                    {k < 2 && (
                      <span aria-hidden className="absolute left-1/2 top-full z-10 -ml-[18px] grid size-9 place-items-center md:left-full md:top-1/2 md:ml-0 md:-mt-[18px]">
                        <span className="grid size-9 place-items-center rounded-full border border-brand/40 bg-white text-brand shadow-card max-md:rotate-90">
                          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                        {running && <motion.span key={`${active}-${k}`} className="absolute inset-0 rounded-full border-2 border-brand" initial={{ scale: 1, opacity: 0 }} animate={{ scale: 1.75, opacity: [0, 0.8, 0] }} transition={{ duration: 0.9, delay: 0.5 + k * 0.55, ease: "easeOut" }} />}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            {/* one foundation under all three: it does not change with the tab */}
            <div aria-hidden className="grid grid-cols-3 px-[8%] max-md:hidden">
              {[0, 1, 2].map((i) => (
                <span key={i} className="mx-auto h-6 w-0.5 bg-[linear-gradient(#4F8A7E,#28574F)]" />
              ))}
            </div>
          </div>
          <div className="av-dark flex flex-wrap items-center justify-center gap-x-8 gap-y-2 bg-[linear-gradient(90deg,#1B3F39,#28574F_50%,#1B3F39)] px-5 py-5 text-white max-md:mt-6">
            <p className="font-display text-[18px] font-semibold">One AvantiQ foundation</p>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {[["identity", "Identity"], ["shield", "Guardrails"], ["model", "Models"], ["trace", "Tracing"]].map(([icon, label]) => (
                <li key={label} className="flex items-center gap-2 text-[14px] text-brand-100"><Ico name={icon} className="size-5 text-brand-300" />{label}</li>
              ))}
            </ul>
          </div>
        </div>
      </Rise>

      {/* domain-aware research: two things combined into one */}
      {d.extra && <Rise seen={seen} i={3} className="mt-5 flex flex-col gap-4 rounded-[22px] border border-dashed border-brand/55 bg-white p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
        <span aria-hidden className="flex shrink-0 items-center gap-2">
          <span className="grid size-12 place-items-center rounded-[14px] bg-brand-50 text-[#28574F]"><Ico name="bank" className="size-7" /></span>
          <span className="font-mono text-lg text-brand">+</span>
          <span className="grid size-12 place-items-center rounded-[14px] bg-brand-50 text-[#28574F]"><Ico name="docs" className="size-7" /></span>
          <span className="font-mono text-lg text-brand">=</span>
          <span className="grid size-12 place-items-center rounded-[14px] bg-[linear-gradient(150deg,#357568,#1B3F39)] text-white"><Ico name="spark" className="size-7" /></span>
        </span>
        <div>
          <h3 className="text-[19px] font-semibold text-ink">{d.extra.name}</h3>
          <p className="mt-1 text-[16px] leading-[1.65] text-ink-soft">{d.extra.text}</p>
        </div>
      </Rise>}
    </div>
  );
}
