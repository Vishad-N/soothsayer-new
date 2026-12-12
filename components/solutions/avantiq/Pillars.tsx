"use client";

import { motion } from "framer-motion";
import type { AVANTIQ } from "@/data/productPages";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { Flow, Ico, Rise, useCycle, useStage } from "../kit";
import { GOLD, GREEN, GREEN_DEEP, GREEN_MID, INK, LINE, OFF_WHITE, Tile } from "./brand";

/**
 * "Build. Govern. Operate." Three drawings, one per column. Each of a column's three lines has
 * its own part of the drawing: choosing a line lights that part and dims the other two.
 */

type Key = "build" | "govern" | "operate";
const ICON: Record<Key, string> = { build: "build", govern: "shield", operate: "gauge" };
const SOFT = "#E6EEEB";

const Part = ({ on, children }: { on: boolean; children: React.ReactNode }) => (
  <motion.g initial={false} animate={{ opacity: on ? 1 : 0.32 }} transition={{ duration: 0.35 }}>{children}</motion.g>
);

const Label = ({ x, y, children, color = INK, anchor = "middle", size = 15 }: { x: number; y: number; children: string; color?: string; anchor?: "start" | "middle"; size?: number }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight="600" fill={color} fontFamily="var(--font-sans)">{children}</text>
);

const Glyph = ({ name, x, y, s = 22, color = GREEN }: { name: string; x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x - s / 2} ${y - s / 2})`} color={color}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
);

function BuildArt({ hot, play }: { hot: number; play: boolean }) {
  return (
    <>
      {/* 0: a form or the command line, into a starter project */}
      <Part on={hot === 0}>
        <rect x="8" y="12" width="124" height="38" rx="10" fill="#fff" stroke={LINE} />
        <Glyph name="contract" x={30} y={31} /><Label x={48} y={36} anchor="start">Form</Label>
        <rect x="188" y="12" width="124" height="38" rx="10" fill={INK} />
        <Glyph name="prompt" x={210} y={31} color={GOLD} /><Label x={228} y={36} anchor="start" color={OFF_WHITE}>CLI</Label>
        <Flow d="M70 50C70 72 128 66 140 88" play={play && hot === 0} color={GREEN_MID} dur={1.2} />
        <Flow d="M250 50C250 72 192 66 180 88" play={play && hot === 0} color={GREEN_MID} dur={1.2} />
        <circle cx="160" cy="106" r="24" fill={GREEN} />
        <Glyph name="spark" x={160} y={106} s={28} color="#fff" />
      </Part>
      {/* 1: agents and workflows as code you can read */}
      <Part on={hot === 1}>
        <rect x="8" y="146" width="176" height="104" rx="12" fill={GREEN_DEEP} />
        {[[22, 62, GOLD], [38, 96, OFF_WHITE], [38, 74, "#9DB9B1"], [38, 108, OFF_WHITE], [22, 40, GOLD]].map(([x, w, c], k) => (
          <motion.rect key={k} x={Number(x)} y={162 + k * 16} width={Number(w)} height="7" rx="3.5" fill={String(c)}
            style={{ originX: 0, transformBox: "fill-box" }} initial={false} animate={play && hot === 1 ? { scaleX: [0, 1] } : { scaleX: 1 }} transition={{ duration: 0.5, delay: k * 0.15 }} />
        ))}
        <circle cx="162" cy="228" r="11" fill={GOLD} /><path d="M156.5 228l4 4 7-8" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </Part>
      {/* 2: documents become knowledge that can be cited */}
      <Part on={hot === 2}>
        {[0, 1, 2].map((k) => <rect key={k} x={200 + k * 7} y={150 + k * 7} width="46" height="56" rx="7" fill="#fff" stroke={GREEN_MID} />)}
        {[176, 186, 196].map((y) => <rect key={y} x="224" y={y} width="26" height="4" rx="2" fill={LINE} />)}
        <Flow d="M268 190C290 190 290 202 290 214" play={play && hot === 2} color={GREEN_MID} dur={1} />
        <circle cx="290" cy="230" r="18" fill={GREEN} /><Glyph name="scope" x={290} y={230} color="#fff" />
        <rect x="200" y="226" width="60" height="22" rx="11" fill={GOLD} /><Label x={230} y={241} size={12}>[1]</Label>
      </Part>
    </>
  );
}

function GovernArt({ hot, play }: { hot: number; play: boolean }) {
  return (
    <>
      {/* 0: approved models, with a route and a fallback */}
      <Part on={hot === 0}>
        <rect x="8" y="26" width="84" height="40" rx="10" fill={INK} /><Label x={50} y={51} color={OFF_WHITE}>Agent</Label>
        <Flow d="M92 46H196" play={play && hot === 0} color={GREEN} dur={1.2} />
        <path d="M120 46C150 46 150 96 196 96" fill="none" stroke={GREEN_MID} strokeWidth="2" strokeDasharray="5 6" />
        {[["Model", 26, GREEN], ["Fallback", 76, "#fff"]].map(([name, y, fill]) => (
          <g key={String(name)}>
            <rect x="196" y={Number(y)} width="116" height="40" rx="10" fill={String(fill)} stroke={GREEN} />
            <Label x={244} y={Number(y) + 25} color={fill === "#fff" ? INK : "#fff"}>{String(name)}</Label>
            <circle cx="296" cy={Number(y) + 20} r="9" fill={GOLD} /><path d={`M291.5 ${Number(y) + 20}l3 3 6-6.5`} fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ))}
      </Part>
      {/* 1: identity and roles decide what data each tool may reach */}
      <Part on={hot === 1}>
        <circle cx="36" cy="156" r="22" fill={SOFT} /><Glyph name="identity" x={36} y={156} s={28} />
        <Flow d="M60 156H108" play={play && hot === 1} color={GREEN_MID} dur={0.9} />
        <rect x="108" y="136" width="84" height="40" rx="10" fill="#fff" stroke={GREEN} /><Label x={150} y={161}>Tool</Label>
        <Flow d="M192 156H240" play={play && hot === 1} color={GREEN_MID} dur={0.9} />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <rect x="240" y={130 + k * 19} width="72" height="14" rx="5" fill={k === 1 ? GREEN : SOFT} />
            {k !== 1 && <Glyph name="lock" x={302} y={137 + k * 19} s={11} color={GREEN_MID} />}
          </g>
        ))}
      </Part>
      {/* 2: guardrails on the way in and the way out, and the answer keeps its source */}
      <Part on={hot === 2}>
        <path d="M14 226H306" stroke={LINE} strokeWidth="3" />
        {play && hot === 2 && <motion.circle cy="226" r="6" fill={GREEN} initial={{ cx: 14 }} animate={{ cx: [14, 306] }} transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }} />}
        {[70, 202].map((x) => (
          <g key={x}><rect x={x - 17} y="202" width="34" height="48" rx="11" fill={GREEN_DEEP} /><Glyph name="filter" x={x} y={226} color={GOLD} /></g>
        ))}
        <rect x="108" y="209" width="56" height="34" rx="9" fill="#fff" stroke={GREEN} /><Glyph name="agent" x={136} y={226} />
        <rect x="244" y="209" width="68" height="34" rx="9" fill={GOLD} /><Glyph name="docs" x={264} y={226} s={20} color={INK} /><Label x={292} y={231} size={13}>[1]</Label>
      </Part>
    </>
  );
}

function OperateArt({ hot, play }: { hot: number; play: boolean }) {
  return (
    <>
      {/* 0: one dashboard: runs, health, tokens, cost */}
      <Part on={hot === 0}>
        {["Runs", "Health", "Tokens", "Cost"].map((name, k) => {
          const x = 8 + (k % 2) * 156;
          const y = 8 + Math.floor(k / 2) * 52;
          return (
            <g key={name}>
              <rect x={x} y={y} width="148" height="44" rx="10" fill="#fff" stroke={LINE} />
              <Label x={x + 14} y={y + 28} anchor="start">{name}</Label>
              {k === 1 ? <circle cx={x + 120} cy={y + 22} r="8" fill={GREEN} /> : (
                <motion.path d={[`M${x + 86} ${y + 30}l12-8 12 4 12-14 14 6`, "", `M${x + 86} ${y + 28}l14-4 10-10 14 6 12-10`, `M${x + 86} ${y + 32}l12-4 14-10 12 2 12-10`][k]} fill="none" stroke={GREEN_MID} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                  initial={false} animate={play && hot === 0 ? { pathLength: [0, 1] } : { pathLength: 1 }} transition={{ duration: 1, delay: k * 0.15 }} />
              )}
            </g>
          );
        })}
      </Part>
      {/* 1: every application and its workflow, catalogued */}
      <Part on={hot === 1}>
        {[0, 1].map((r) => (
          <g key={r}>
            <rect x="8" y={122 + r * 34} width="84" height="26" rx="8" fill={GREEN} />
            <rect x="22" y={132 + r * 34} width="56" height="6" rx="3" fill="#fff" opacity="0.85" />
            <path d={`M92 ${135 + r * 34}H128M180 ${135 + r * 34}H216M268 ${135 + r * 34}H282`} stroke={GREEN_MID} strokeWidth="2" />
            {[128, 216, 282].map((x) => <rect key={x} x={x} y={124 + r * 34} width={x === 282 ? 30 : 52} height="22" rx="7" fill={SOFT} stroke={GREEN_MID} />)}
          </g>
        ))}
      </Part>
      {/* 2: a failure leaves a trace and an audit event */}
      <Part on={hot === 2}>
        <rect x="8" y="196" width="304" height="58" rx="12" fill={GREEN_DEEP} />
        {[[22, 150, "#9DB9B1"], [64, 74, OFF_WHITE], [140, 62, GOLD]].map(([x, w, c], k) => (
          <motion.rect key={k} x={Number(x)} y={207 + k * 14} width={Number(w)} height="9" rx="4.5" fill={String(c)}
            style={{ originX: 0, transformBox: "fill-box" }} initial={false} animate={play && hot === 2 ? { scaleX: [0, 1] } : { scaleX: 1 }} transition={{ duration: 0.5, delay: k * 0.25 }} />
        ))}
        <Flow d="M202 239H250" play={play && hot === 2} color={GOLD} dur={0.9} />
        <circle cx="278" cy="225" r="20" fill={GOLD} /><Glyph name="audit" x={278} y={225} s={26} color={INK} />
      </Part>
    </>
  );
}

const ART = { build: BuildArt, govern: GovernArt, operate: OperateArt };

function Column({ col, i, seen, running }: { col: (typeof AVANTIQ.pillars.columns)[number]; i: number; seen: boolean; running: boolean }) {
  const { active, setActive, hold } = useCycle(col.points.length, running, 3200 + i * 250);
  const Art = ART[col.key as Key];
  return (
    <Rise as="li" seen={seen} i={i} className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-white shadow-card">
      <div className="flex items-center gap-4 p-6 pb-0">
        <Tile name={ICON[col.key as Key]} className="size-12" />
        <h3 className="text-[24px] font-semibold text-ink">{col.name}</h3>
      </div>
      <div className="m-3 rounded-[14px] bg-[linear-gradient(180deg,#EEF3F1,#FAFBF9)] p-3">
        <svg aria-hidden viewBox="0 0 320 262" className="mx-auto h-auto w-full max-w-[380px]">
          <Art hot={active} play={running} />
        </svg>
      </div>
      <ul {...hold} className="flex-1 space-y-1 px-3 pb-4">
        {col.points.map((p, k) => (
          <li key={p}>
            <button type="button" aria-pressed={k === active} onClick={() => setActive(k)} onFocus={() => setActive(k)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(k)}
              className={cn("flex w-full items-start gap-3 rounded-[12px] px-3 py-3 text-left text-[15.5px] leading-[1.55] transition-[background-color,color] duration-200", k === active ? "bg-brand-50 font-medium text-ink" : "text-ink-soft")}>
              <span aria-hidden className={cn("mt-[7px] h-2.5 w-2.5 shrink-0 rounded-[3px] transition-colors duration-200", k === active ? "bg-brand" : "bg-line")} />
              {p}
            </button>
          </li>
        ))}
      </ul>
    </Rise>
  );
}

export function Pillars({ d }: { d: typeof AVANTIQ.pillars }) {
  const { ref, seen, running } = useStage(0.15);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[760px]">{d.heading}</Heading>
      <ul className="mt-12 grid gap-5 lg:grid-cols-3">
        {d.columns.map((c, i) => <Column key={c.key} col={c} i={i} seen={seen} running={running} />)}
      </ul>
    </div>
  );
}
