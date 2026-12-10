"use client";

import { motion } from "framer-motion";
import { Ico, loop, originBottom, originCenter, originLeft } from "../kit";
import { AMBER, BR, DEEP, GREEN, INK, LINE } from "./palette";

/** One small scene for each kind of application AuGENT runs. 320 x 180, text-free. */
function Card({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="10" fill={DEEP} opacity="0.1" />
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#fff" stroke={LINE} />
    </g>
  );
}
const Glyph = ({ name, x, y, s = 26, color = "#fff" }: { name: string; x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x - s / 2} ${y - s / 2})`} color={color}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
);

const SCENES: Record<string, (play: boolean) => React.ReactNode> = {
  document: (play) => (
    <g>
      <Card x={22} y={24} w={96} h={134} />
      {[44, 60, 76, 92, 108, 124].map((y, i) => <rect key={y} x="36" y={y} width={[60, 68, 44, 66, 52, 62][i]} height="6" rx="3" fill={i === 0 ? DEEP : LINE} />)}
      <motion.g {...loop(play, { y: [0, 90, 0] }, { y: 38 }, { duration: 2.8 })}><rect x="28" y="40" width="84" height="16" fill={BR} opacity="0.18" /><rect x="24" y="56" width="92" height="2.500" fill={BR} /></motion.g>
      <path d="M128 91h42" stroke={BR} strokeWidth="2.600" strokeDasharray="3 7" strokeLinecap="round" />
      <Card x={182} y={34} w={118} h={116} />
      <rect x="182" y="34" width="118" height="26" rx="10" fill={INK} />
      {[0, 1, 2].map((i) => (
        <motion.g key={i} style={originLeft} {...loop(play, { scaleX: [0, 1, 1] }, { scaleX: 1 }, { duration: 2.8, delay: 0.3 + i * 0.28, times: [0, 0.35, 1] })}>
          <rect x="194" y={74 + i * 24} width="32" height="7" rx="3.500" fill={INK} opacity="0.5" />
          <rect x="236" y={74 + i * 24} width={[50, 38, 46][i]} height="7" rx="3.500" fill={BR} />
        </motion.g>
      ))}
      <circle cx="298" cy="148" r="15" fill={GREEN} /><path d="M291 148l5 5 9-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  analytics: (play) => (
    <g>
      <rect x="24" y="22" width="168" height="34" rx="17" fill={INK} />
      <rect x="40" y="36" width="108" height="6" rx="3" fill="#fff" opacity="0.85" />
      <motion.rect x="154" y="31" width="3" height="16" fill="#fff" {...loop(play, { opacity: [1, 0, 1] }, { opacity: 1 }, { duration: 0.9 })} />
      <Card x={62} y={68} w={236} h={94} />
      <path d="M78 146h204" stroke={LINE} />
      {[30, 46, 38, 62, 54, 72].map((h, i) => <motion.rect key={i} x={86 + i * 32} y={146 - h} width="18" height={h} rx="4" fill={i === 5 ? INK : BR} opacity={0.45 + i * 0.1} style={originBottom} {...loop(play, { scaleY: [0.15, 1, 1, 0.15] }, { scaleY: 1 }, { duration: 4, delay: i * 0.1, times: [0, 0.3, 0.88, 1] })} />)}
      <circle cx="278" cy="40" r="20" fill={BR} /><Glyph name="scope" x={278} y={40} />
    </g>
  ),
  knowledge: (play) => (
    <g>
      {[["docs", 44, 40], ["flow", 44, 92], ["eye", 44, 144], ["volume", 110, 92]].map(([n, x, y], i) => (
        <g key={String(n)}>
          <path d={`M${x} ${y}C150 ${y} 150 92 196 92`} fill="none" stroke={BR} strokeOpacity="0.35" />
          <motion.circle r="3.500" fill={BR} {...loop(play, { cx: [Number(x), 192], cy: [Number(y), 92], opacity: [0, 1, 0] }, { cx: 150, cy: 92, opacity: 0 }, { duration: 1.8, delay: i * 0.4 })} />
          <circle cx={Number(x)} cy={Number(y)} r="19" fill="#fff" stroke={LINE} /><Glyph name={String(n)} x={Number(x)} y={Number(y)} s={22} color={INK} />
        </g>
      ))}
      <Card x={190} y={50} w={110} h={84} />
      {[66, 80, 94].map((y, i) => <rect key={y} x="204" y={y} width={[80, 66, 72][i]} height="6" rx="3" fill={LINE} />)}
      <rect x="204" y="110" width="38" height="13" rx="6.500" fill={BR} /><rect x="248" y="110" width="30" height="13" rx="6.500" fill={INK} />
    </g>
  ),
  agents: (play) => (
    <g>
      <path d="M48 90H272" stroke={BR} strokeOpacity="0.25" strokeWidth="8" strokeLinecap="round" />
      <motion.path d="M48 90H272" stroke={BR} strokeWidth="2.400" strokeDasharray="4 8" {...loop(play, { strokeDashoffset: [0, -36] }, { strokeDashoffset: 0 }, { duration: 1.3, ease: "linear" })} />
      {[[48, "target"], [123, "tool"], [197, "human"], [272, "check"]].map(([x, n], i) => (
        <motion.g key={String(n)} style={originCenter} {...loop(play, { scale: [1, 1.18, 1, 1] }, { scale: 1 }, { duration: 3.2, delay: i * 0.55, times: [0, 0.12, 0.26, 1] })}>
          <circle cx={Number(x)} cy="90" r="25" fill={n === "human" ? AMBER : INK} />
          <Glyph name={String(n)} x={Number(x)} y={90} color={n === "human" ? DEEP : "#fff"} />
        </motion.g>
      ))}
      <rect x="168" y="134" width="58" height="20" rx="10" fill={AMBER} opacity="0.22" /><path d="M197 118v14" stroke={AMBER} strokeWidth="2" strokeDasharray="3 4" />
    </g>
  ),
  research: (play) => (
    <g>
      <circle cx="68" cy="82" r="32" fill="#fff" stroke={LINE} /><Glyph name="human" x={68} y={82} s={36} color={INK} />
      <path d="M108 82h66" stroke={BR} strokeWidth="2.600" strokeDasharray="3 7" strokeLinecap="round" />
      <circle cx="141" cy="82" r="21" fill={INK} />
      <motion.path d="M141 82V68" stroke="#fff" strokeWidth="3" strokeLinecap="round" style={{ transformOrigin: "141px 82px", transformBox: "view-box" as const }} {...loop(play, { rotate: [0, 360] }, { rotate: 40 }, { duration: 2.4, ease: "linear" })} />
      <path d="M141 82h9" stroke={BR} strokeWidth="3" strokeLinecap="round" />
      <Card x={184} y={28} w={112} h={128} />
      <rect x="198" y="44" width="62" height="8" rx="4" fill={DEEP} />
      {[66, 82, 98, 114, 130].map((y, i) => <motion.rect key={y} x="198" y={y} width={[84, 70, 80, 60, 74][i]} height="6" rx="3" fill={i % 2 ? LINE : BR} style={originLeft} {...loop(play, { scaleX: [0, 1, 1] }, { scaleX: 1 }, { duration: 3.4, delay: i * 0.22, times: [0, 0.28, 1] })} />)}
    </g>
  ),
  ideas: (play) => (
    <g>
      {[[52, 52], [38, 104], [72, 144]].map(([x, y], i) => (
        <motion.g key={x} {...loop(play, { y: [0, -7, 0] }, { y: 0 }, { duration: 2.6, delay: i * 0.45 })}>
          <circle cx={x} cy={y} r="18" fill="#fff" stroke={LINE} /><Glyph name="spark" x={x} y={y} s={21} color={INK} />
        </motion.g>
      ))}
      <path d="M108 40h46l-14 56v34l-18-10V96z" fill={INK} />
      <path d="M160 94h30" stroke={BR} strokeWidth="2.600" strokeDasharray="3 7" strokeLinecap="round" />
      <Card x={198} y={40} w={98} h={110} />
      {[62, 88, 114].map((y, i) => (
        <g key={y}>
          <motion.g style={originCenter} {...loop(play, { scale: [0, 0, 1.2, 1, 1] }, { scale: 1 }, { duration: 3.2, delay: i * 0.3, times: [0, 0.2, 0.34, 0.44, 1] })}>
            <circle cx="216" cy={y + 4} r="9" fill={GREEN} /><path d={`M211.500 ${y + 4}l3.500 3.500 5.500-6.500`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          </motion.g>
          <rect x="232" y={y + 1} width={[48, 38, 52][i]} height="6" rx="3" fill={LINE} />
        </g>
      ))}
    </g>
  ),
};

export function AppArt({ name, play, className }: { name: string; play: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 320 180" className={className}>
      {SCENES[name](play)}
    </svg>
  );
}
