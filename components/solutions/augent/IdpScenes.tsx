"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE, Ico, loop, originCenter, originLeft } from "../kit";
import { ThinkingOrb } from "./ThinkingOrb";

/**
 * The five IDP steps, 560 x 400, on a dark stage. The same thinking orb does the work in
 * every one, so the eye follows a single agent from inbox to system of record.
 */
const CY = "#6fdcf0";
const MINT = "#7ff0c4";
const PALE = "#d9f5fb";
const TYPES = ["#6fdcf0", "#7ff0c4", "#ecd28c"];

function Label({ x, y, children, size = 14, color = PALE, anchor = "middle", weight = 600 }: {
  x: number; y: number; children: React.ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number;
}) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily="var(--font-sans)">{children}</text>;
}

function Glass({ x, y, w, h, r = 14, stroke = CY, op = 0.4 }: { x: number; y: number; w: number; h: number; r?: number; stroke?: string; op?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#idp-glass)" stroke={stroke} strokeOpacity={op} />;
}

const Icon = ({ name, x, y, s = 26, color = PALE }: { name: string; x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x - s / 2} ${y - s / 2})`} color={color}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
);

/** A small white document with a coloured type band. */
function Sheet({ w = 46, h = 58, tag = "#00b4d8" }: { w?: number; h?: number; tag?: string }) {
  return (
    <g transform={`translate(${-w / 2} ${-h / 2})`}>
      <path d={`M5 0h${w - 17}l12 12v${h - 17}a5 5 0 01-5 5H5a5 5 0 01-5-5V5a5 5 0 015-5z`} fill="#f4fbfd" />
      <path d={`M${w - 12} 0v8a4 4 0 004 4h8z`} fill="#bfe6ef" />
      <rect x="7" y="9" width={w * 0.42} height="5" rx="2.500" fill={tag} />
      {[23, 31, 39].map((v, i) => <rect key={v} x="7" y={v * (h / 58)} width={(w - 14) * [1, 0.72, 0.88][i]} height="3.500" rx="1.750" fill="#9fbcc6" />)}
    </g>
  );
}

/** A stream: faint guide plus a light running along it. */
function Stream({ d, play, delay = 0, color = CY, dur = 1.8 }: { d: string; play: boolean; delay?: number; color?: string; dur?: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={color} strokeOpacity="0.2" strokeWidth="1.6" />
      <motion.path d={d} stroke={color} strokeWidth="3" pathLength={1} strokeDasharray="0.16 1"
        {...loop(play, { strokeDashoffset: [0.16, -1] }, { strokeDashoffset: -0.5 }, { duration: dur, delay, ease: "linear" })} />
    </g>
  );
}

/* 1 · agents watch inboxes, cloud storage and drop points */
function Ingest({ play }: { play: boolean }) {
  const sources = [["mail", "Inboxes", 82], ["deploy", "Cloud storage", 200], ["tray", "Drop points", 318]] as const;
  return (
    <g>
      {sources.map(([icon, name, y], i) => {
        const d = `M168 ${y}C262 ${y} 270 200 352 200`;
        return (
          <g key={name}>
            <Glass x={26} y={y - 38} w={142} h={76} />
            <Icon name={icon} x={97} y={y - 9} s={30} />
            <Label x={97} y={y + 24} size={13}>{name}</Label>
            <motion.circle cx="156" cy={y - 26} r="4.500" fill={MINT} {...loop(play, { opacity: [0.25, 1, 0.25] }, { opacity: 1 }, { duration: 1.4, delay: i * 0.4 })} />
            <Stream d={d} play={play} delay={i * 0.45} />
            <motion.g {...loop(play,
              { x: [188, 250, 330, 374], y: [y, y + (200 - y) * 0.3, y + (200 - y) * 0.9, 200], scale: [0.9, 0.9, 0.55, 0.15], opacity: [0, 1, 1, 0] },
              { x: 232, y: y + (200 - y) * 0.2, scale: 0.8, opacity: 1 },
              { duration: 2.4, delay: i * 0.75, ease: "easeInOut" })}>
              <Sheet tag={TYPES[i]} />
            </motion.g>
          </g>
        );
      })}
      <ThinkingOrb cx={432} cy={200} r={66} play={play} energy={1.3} />
      <Label x={432} y={318} size={13} color="#9fd7e4">Real time or batches</Label>
    </g>
  );
}

/* 2 · each document is typed from its layout and content */
function Classify({ play }: { play: boolean }) {
  const bins = [["Purchase orders", 100], ["Lab results", 280], ["Loan files", 460]] as const;
  return (
    <g>
      <ThinkingOrb cx={280} cy={84} r={48} play={play} energy={1.6} />
      {bins.map(([name, x], i) => (
        <g key={name}>
          <Stream d={`M280 138C280 210 ${x} 190 ${x} 262`} play={play} delay={i * 0.5} color={TYPES[i]} dur={2} />
          <Glass x={x - 76} y={272} w={152} h={96} stroke={TYPES[i]} op={0.75} />
          {[-14, 0, 14].map((o, k) => <rect key={o} x={x - 32 + o * 0.6} y={292 - k * 6} width="62" height="34" rx="6" fill="#f4fbfd" opacity={0.28 + k * 0.3} />)}
          <rect x={x - 22} y={290} width="34" height="5" rx="2.500" fill={TYPES[i]} />
          <Label x={x} y={352} size={13.5}>{name}</Label>
          <motion.g {...loop(play,
            { x: [280, 280, x, x], y: [140, 168, 292, 296], scale: [0.2, 1, 0.8, 0.6], opacity: [0, 1, 1, 0] },
            { x: 280 + (x - 280) * 0.55, y: 226, scale: 0.8, opacity: 1 },
            { duration: 3, delay: i * 0.9, times: [0, 0.2, 0.78, 1] })}>
            <Sheet tag={TYPES[i]} />
          </motion.g>
        </g>
      ))}
    </g>
  );
}

/* 3 · fields are lifted out and checked against three sources of truth */
function Extract({ play }: { play: boolean }) {
  const checks = ["Business rules", "Master data", "Regulations"];
  return (
    <g>
      <rect x="30" y="80" width="150" height="236" rx="14" fill="#f4fbfd" />
      <rect x="48" y="102" width="72" height="9" rx="4.500" fill="#0a3342" />
      {[130, 148, 166, 214, 232, 280, 296].map((v, i) => <rect key={v} x="48" y={v} width={[112, 96, 104, 110, 78, 100, 86][i]} height="6" rx="3" fill="#bcd3da" />)}
      {[186, 252].map((v, i) => (
        <motion.rect key={v} x="42" y={v} width="126" height="18" rx="5" fill="#00b4d8" fillOpacity="0.2" stroke="#00b4d8" strokeWidth="1.6"
          {...loop(play, { opacity: [0.3, 1, 0.3] }, { opacity: 1 }, { duration: 1.8, delay: i * 0.6 })} />
      ))}
      <motion.g {...loop(play, { y: [0, 190, 0] }, { y: 70 }, { duration: 3.4 })}><rect x="30" y="94" width="150" height="22" fill="#00b4d8" opacity="0.16" /><rect x="24" y="115" width="162" height="2.500" fill="#00b4d8" /></motion.g>
      <Stream d="M168 195C214 195 206 198 234 198" play={play} dur={1.1} />
      <Stream d="M168 261C214 261 206 204 234 204" play={play} delay={0.5} dur={1.1} />
      <ThinkingOrb cx={290} cy={200} r={50} play={play} energy={1.8} />
      {checks.map((name, i) => {
        const y = 100 + i * 100;
        return (
          <g key={name}>
            <Stream d={`M346 200C370 200 366 ${y} 392 ${y}`} play={play} delay={i * 0.35} color={MINT} dur={1.3} />
            <Glass x={392} y={y - 30} w={150} h={60} stroke={MINT} op={0.55} />
            <motion.g style={originCenter} {...loop(play, { scale: [0.4, 0.4, 1.18, 1, 1], opacity: [0.25, 0.25, 1, 1, 1] }, { scale: 1, opacity: 1 }, { duration: 3.4, delay: i * 0.45, times: [0, 0.18, 0.3, 0.4, 1] })}>
              <circle cx="416" cy={y} r="13" fill="#0e9f79" />
              <path d={`M409.500 ${y}l4.500 4.500 8-9`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>
            <Label x={437} y={y + 5} size={13} anchor="start">{name}</Label>
          </g>
        );
      })}
    </g>
  );
}

/* 4 · loose values leave the orb already shaped to your schema */
function Shape({ play }: { play: boolean }) {
  const loose = [[52, 92, 76, -14], [108, 156, 58, 10], [40, 214, 90, 6], [96, 276, 66, -9], [58, 326, 54, 12]];
  return (
    <g>
      {loose.map(([x, y, w, a], i) => (
        <motion.g key={y} {...loop(play,
          { x: [0, 0, 218 - x], y: [0, -6, 200 - y], scale: [1, 1, 0.2], opacity: [0, 1, 0] },
          { x: 0, y: 0, scale: 1, opacity: 1 }, { duration: 2.8, delay: i * 0.45, times: [0, 0.4, 1] })} style={originCenter}>
          <g transform={`rotate(${a} ${x + w / 2} ${y})`}>
            <rect x={x} y={y - 14} width={w} height="28" rx="9" fill="url(#idp-glass)" stroke={CY} strokeOpacity="0.6" />
            <rect x={x + 11} y={y - 3} width={w - 26} height="6" rx="3" fill={PALE} opacity="0.75" />
          </g>
        </motion.g>
      ))}
      <ThinkingOrb cx={236} cy={200} r={54} play={play} energy={2} />
      <Stream d="M300 200H344" play={play} dur={0.8} color={MINT} />
      <Glass x={346} y={78} w={188} h={244} stroke={MINT} op={0.65} />
      <path d="M346 126h188" stroke={MINT} strokeOpacity="0.5" />
      <Label x={440} y={108} size={13.5}>Your schema</Label>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <path d={`M346 ${165 + i * 39}h188`} stroke={CY} strokeOpacity={i === 4 ? 0 : 0.16} />
          <rect x="362" y={142 + i * 39} width="46" height="8" rx="4" fill={PALE} opacity="0.4" />
          <motion.rect x="428" y={142 + i * 39} width={[86, 62, 78, 52, 70][i]} height="8" rx="4" fill={MINT} style={originLeft}
            {...loop(play, { scaleX: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] }, { scaleX: 1, opacity: 1 }, { duration: 4.2, delay: i * 0.32, times: [0, 0.12, 0.28, 0.9, 1] })} />
        </g>
      ))}
    </g>
  );
}

/* 5 · delivered through a secure gate into the systems of record */
function Integrate({ play }: { play: boolean }) {
  const systems = ["SAP", "Oracle", "Microsoft Dynamics"];
  return (
    <g>
      <ThinkingOrb cx={104} cy={200} r={52} play={play} />
      <Stream d="M168 200H222" play={play} dur={0.9} />
      {/* the secure gate */}
      <motion.circle cx="268" cy="200" r="58" fill="none" stroke={CY} strokeOpacity="0.55" strokeDasharray="5 9" style={originCenter} {...loop(play, { rotate: [0, 360] }, { rotate: 0 }, { duration: 16, ease: "linear" })} />
      <path d="M268 160l34 13v26c0 22-13 37-34 45-21-8-34-23-34-45v-26z" fill="#0b4252" stroke={PALE} strokeWidth="2.200" strokeLinejoin="round" />
      <Icon name="lock" x={268} y={199} s={32} />
      {systems.map((name, i) => {
        const y = 88 + i * 112;
        const d = `M318 ${200 + (i - 1) * 16}C362 ${200 + (i - 1) * 40} 352 ${y} 384 ${y}`;
        return (
          <g key={name}>
            <Stream d={d} play={play} delay={i * 0.4} color={MINT} dur={1.4} />
            <motion.g {...loop(play, { scale: [1, 1, 1.05, 1] }, { scale: 1 }, { duration: 1.4, delay: i * 0.4 + 0.7, times: [0, 0.4, 0.6, 1] })} style={originCenter}>
              <Glass x={384} y={y - 34} w={158} h={68} stroke={MINT} op={0.7} />
              <Label x={463} y={y + 5} size={name.length > 10 ? 13.5 : 17}>{name}</Label>
              <circle cx="528" cy={y - 22} r="4" fill={MINT} />
            </motion.g>
          </g>
        );
      })}
    </g>
  );
}

const SCENES = [Ingest, Classify, Extract, Shape, Integrate];

/**
 * A scene mounts at rest and starts playing one frame later. loop() only starts a loop when
 * `play` changes; an element that mounts already playing would jump to its last keyframe.
 */
function Live({ step, play }: { step: number; play: boolean }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setArmed(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const Scene = SCENES[step];
  return <Scene play={play && armed} />;
}

export function IdpStage({ step, play }: { step: number; play: boolean }) {
  return (
    <svg viewBox="0 0 560 400" className="h-auto w-full" aria-hidden>
      <defs>
        <linearGradient id="idp-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.13" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.035" />
        </linearGradient>
        <pattern id="idp-dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#fff" opacity="0.09" /></pattern>
      </defs>
      <rect width="560" height="400" fill="url(#idp-dots)" />
      <motion.g key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
        <Live step={step} play={play} />
      </motion.g>
    </svg>
  );
}
