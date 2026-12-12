"use client";

import { motion } from "framer-motion";
import { EASE } from "../kit";
import { Bar, CHARCOAL, CRIMSON, GREY, Glyph, LINE, OFF, TINT, Tick, WHITE, Word } from "./brand";

/**
 * One drawing per stage, on 480 x 360. Each is a one-shot entrance that replays whenever its
 * stage is shown. `still` shows the finished picture at once.
 */
type P = { still: boolean };

function In({ i = 0, x = 0, y = 14, still, children }: P & { i?: number; x?: number; y?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={still ? false : { opacity: 0, x, y }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 0.5, delay: i * 0.16, ease: EASE }}>
      {children}
    </motion.g>
  );
}

function Draw({ d, i, still, color = CRIMSON }: P & { d: string; i: number; color?: string }) {
  return <motion.path d={d} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: i * 0.16, ease: EASE }} />;
}

const Card = ({ x, y, w, h, r = 14, fill = WHITE, stroke = LINE }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth="1.5" />
);

/* a short conversation turns into a structured first draft */
function Capture({ still }: P) {
  return (
    <g>
      {[[16, 40, 176, CHARCOAL], [48, 112, 164, WHITE], [16, 184, 150, CHARCOAL]].map(([x, y, w, fill], i) => (
        <In key={i} i={i} x={-16} y={0} still={still}>
          <Card x={Number(x)} y={Number(y)} w={Number(w)} h={54} r={18} fill={String(fill)} stroke={fill === WHITE ? LINE : CHARCOAL} />
          <Bar x={Number(x) + 18} y={Number(y) + 17} w={Number(w) - 56} fill={fill === WHITE ? GREY : WHITE} />
          <Bar x={Number(x) + 18} y={Number(y) + 31} w={Number(w) - 90} fill={GREY} />
        </In>
      ))}
      <Draw d="M214 140H254" i={3} still={still} />
      <In i={4} x={18} y={0} still={still}>
        <Card x={262} y={34} w={202} h={286} stroke={CHARCOAL} />
        <Word x={282} y={68} size={17}>First draft</Word>
        <rect x="282" y="80" width="44" height="4" rx="2" fill={CRIMSON} />
        {[104, 164, 224].map((y) => (
          <g key={y}>
            <Bar x={282} y={y} w={72} h={9} fill={CHARCOAL} />
            <Bar x={282} y={y + 18} w={160} />
            <Bar x={282} y={y + 32} w={118} />
          </g>
        ))}
      </In>
    </g>
  );
}

/* three checks run at the same time, each returning findings with their sources */
function Compare({ still }: P) {
  return (
    <g>
      <In still={still}>
        <Card x={14} y={142} w={92} h={76} stroke={CHARCOAL} />
        <Glyph name="docs" x={60} y={168} s={30} />
        <Word x={60} y={204} anchor="middle" size={15}>Draft</Word>
      </In>
      {["Internal", "External", "Strategy"].map((name, i) => {
        const y = 62 + i * 118;
        return (
          <g key={name}>
            <Draw d={`M106 180C140 180 130 ${y} 164 ${y}`} i={1} still={still} />
            <In i={3} still={still}>
              <Card x={164} y={y - 28} w={116} h={56} r={28} fill={CHARCOAL} stroke={CHARCOAL} />
              <Word x={222} y={y + 6} anchor="middle" color={WHITE}>{name}</Word>
            </In>
            <Draw d={`M280 ${y}H318`} i={4 + i * 0.5} still={still} />
            <In i={6 + i} x={14} y={0} still={still}>
              <Card x={318} y={y - 38} w={148} h={76} />
              <Bar x={334} y={y - 22} w={112} fill={CHARCOAL} />
              <Bar x={334} y={y - 8} w={86} />
              <rect x="334" y={y + 8} width="76" height="20" rx="10" fill={TINT} />
              <Word x={372} y={y + 22} anchor="middle" size={12} color={CRIMSON}>Source</Word>
            </In>
          </g>
        );
      })}
    </g>
  );
}

/* one summary, a verdict and four scores */
function Synthesize({ still }: P) {
  return (
    <g>
      <In still={still}>
        <Card x={20} y={16} w={440} h={102} stroke={CHARCOAL} />
        <Word x={42} y={48} size={17}>Summary</Word>
        <Bar x={42} y={64} w={250} />
        <Bar x={42} y={80} w={216} />
        <Bar x={42} y={96} w={238} />
      </In>
      <In i={2} x={16} y={0} still={still}>
        <rect x="312" y="40" width="130" height="54" rx="12" fill={CRIMSON} />
        <Word x={377} y={63} anchor="middle" size={13} color={WHITE} weight={500}>Novelty</Word>
        <Word x={377} y={82} anchor="middle" size={15} color={WHITE}>verdict</Word>
      </In>
      {["Originality", "Internal overlap", "Strategy fit", "Timing"].map((s, i) => {
        const x = 20 + (i % 2) * 226;
        const y = 136 + Math.floor(i / 2) * 106;
        return (
          <In key={s} i={4 + i} still={still}>
            <Card x={x} y={y} w={214} h={92} />
            <Word x={x + 18} y={y + 30}>{s}</Word>
            <Bar x={x + 18} y={y + 46} w={150} />
            <Bar x={x + 18} y={y + 62} w={112} />
            <circle cx={x + 190} cy={y + 24} r="7" fill={CRIMSON} />
          </In>
        );
      })}
    </g>
  );
}

/* the biggest gaps come back as questions, each with its evidence */
function CloseGaps({ still }: P) {
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const y = 24 + i * 110;
        return (
          <g key={i}>
            <In i={i} x={-16} y={0} still={still}>
              <rect x="16" y={y} width="108" height="90" rx="14" fill={OFF} stroke={CRIMSON} strokeWidth="1.8" strokeDasharray="6 6" />
              <Word x={70} y={y + 51} anchor="middle" color={CRIMSON}>Gap</Word>
            </In>
            <Draw d={`M124 ${y + 45}H164`} i={i + 1.5} still={still} />
            <In i={i + 2.5} x={16} y={0} still={still}>
              <Card x={164} y={y} w={300} h={90} stroke={CHARCOAL} />
              <circle cx="196" cy={y + 30} r="16" fill={CHARCOAL} />
              <Word x={196} y={y + 37} anchor="middle" size={18} color={WHITE}>?</Word>
              <Bar x={224} y={y + 20} w={[212, 184, 202][i]} fill={CHARCOAL} />
              <Bar x={224} y={y + 35} w={[150, 188, 122][i]} fill={GREY} />
              <rect x="224" y={y + 56} width="96" height="22" rx="11" fill={TINT} />
              <Word x={272} y={y + 71} anchor="middle" size={12} color={CRIMSON}>Evidence</Word>
            </In>
          </g>
        );
      })}
    </g>
  );
}

/* a second draft, with the changes marked, and the contributor's approval */
function Regenerate({ still }: P) {
  const page = (x: number, title: string, second: boolean) => (
    <g>
      <Card x={x} y={30} w={196} h={262} stroke={second ? CHARCOAL : LINE} />
      <Word x={x + 18} y={62} size={16}>{title}</Word>
      {[82, 102, 122, 142, 162, 182, 202, 222, 242].map((y, k) => {
        const changed = second && [1, 4, 5, 7].includes(k);
        return <Bar key={y} x={x + 18} y={y} w={[150, 124, 158, 98, 144, 116, 156, 132, 86][k]} h={changed ? 10 : 7} fill={changed ? CRIMSON : LINE} />;
      })}
    </g>
  );
  return (
    <g>
      <In still={still}>{page(16, "First draft", false)}</In>
      <Draw d="M218 161H258M248 151l10 10-10 10" i={2} still={still} />
      <In i={3} x={16} y={0} still={still}>{page(268, "Second draft", true)}</In>
      <In i={6} still={still}>
        <rect x="294" y="306" width="144" height="42" rx="21" fill={CHARCOAL} />
        <Tick x={318} y={327} r={12} />
        <Word x={340} y={333} color={WHITE}>Approved</Word>
      </In>
    </g>
  );
}

/* the dossier goes to the reviewer as Word and PowerPoint files */
function HandOff({ still }: P) {
  return (
    <g>
      <In still={still}>
        <Card x={16} y={70} w={142} h={200} stroke={CHARCOAL} />
        <path d="M16 84a14 14 0 0114-14h114a14 14 0 0114 14v24H16z" fill={CHARCOAL} />
        <Word x={87} y={96} anchor="middle" color={WHITE}>Dossier</Word>
        {[128, 150, 172, 194, 216, 238].map((y, k) => <Bar key={y} x={34} y={y} w={[104, 84, 98, 70, 106, 62][k]} />)}
      </In>
      {[["Word", 96], ["PowerPoint", 236]].map(([name, y], i) => (
        <g key={name}>
          <Draw d={`M158 170C188 170 180 ${Number(y)} 204 ${Number(y)}`} i={2 + i} still={still} />
          <In i={3 + i} still={still}>
            <Card x={204} y={Number(y) - 34} w={132} h={68} />
            <rect x="204" y={Number(y) - 34} width="9" height="68" rx="4" fill={CRIMSON} />
            <Word x={274} y={Number(y) + 6} anchor="middle" size={15}>{name}</Word>
          </In>
          <Draw d={`M336 ${Number(y)}C364 ${Number(y)} 354 170 380 170`} i={5 + i} still={still} />
        </g>
      ))}
      <In i={7} still={still}>
        <circle cx="422" cy="170" r="42" fill={CRIMSON} />
        <Glyph name="human" x={422} y={170} s={46} color={WHITE} />
        <Word x={422} y={236} anchor="middle">Reviewer</Word>
      </In>
    </g>
  );
}

export const STAGE_ART = [Capture, Compare, Synthesize, CloseGaps, Regenerate, HandOff];
