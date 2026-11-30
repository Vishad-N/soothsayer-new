"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { IMAGES } from "@/data/images";
import { EASE, Ico } from "../kit";

/**
 * "We build it and we run it": a loop that never closes. A comet runs the track from Deploy
 * to Build to Run and improve and round again, over one AuGENT foundation. Each time it
 * reaches Build, another use case docks onto that same foundation.
 */
const CX = 300;
const CY = 258;
const RX = 232;
const RY = 168;
const STATIONS = [
  { label: "Deploy", icon: "deploy", deg: -90 },
  { label: "Build", icon: "build", deg: 30 },
  { label: "Run and improve", icon: "gauge", deg: 150 },
];
/* where docked use cases sit, on a tighter orbit around the foundation */
const DOCKS = [-148, -32, 90, -90, 150, 30];
const DOCK_ICONS = ["docs", "gauge", "spark", "agent", "eye", "bank"];

const n = (v: number) => v.toFixed(1);
const on = (deg: number, k = 1) => {
  const a = (deg * Math.PI) / 180;
  return { x: +n(CX + Math.cos(a) * RX * k), y: +n(CY + Math.sin(a) * RY * k) };
};
const arc = (from: number, to: number) => {
  let d = "";
  for (let i = 0; i <= 24; i++) {
    const p = on(from + ((to - from) * i) / 24);
    d += `${i ? "L" : "M"}${p.x} ${p.y}`;
  }
  return d;
};

export function RunLoop({ active, play, onPick }: { active: number; play: boolean; onPick: (i: number) => void }) {
  const reduce = useReducedMotion();
  const angle = useMotionValue(STATIONS[0].deg);
  const head = useRef<SVGGElement>(null);
  const trail = useRef<(SVGPathElement | null)[]>([]);
  const [docked, setDocked] = useState(2);
  const previous = useRef(active);

  useMotionValueEvent(angle, "change", (deg) => {
    const p = on(deg);
    head.current?.setAttribute("transform", `translate(${p.x} ${p.y})`);
    [96, 58, 26].forEach((len, i) => trail.current[i]?.setAttribute("d", arc(deg - len, deg)));
  });

  // the comet only ever travels forwards, so the loop reads as continuous
  useEffect(() => {
    const now = angle.get();
    let target = STATIONS[active].deg;
    while (target < now - 1) target += 360;
    if (active === 1 && previous.current !== 1) setDocked((c) => (c >= DOCKS.length ? 2 : c + 1));
    previous.current = active;
    const run = animate(angle, target, reduce ? { duration: 0 } : { duration: 1.25, ease: [0.65, 0, 0.35, 1] });
    return () => run.stop();
  }, [active, angle, reduce]);

  const start = on(STATIONS[0].deg);

  return (
    <svg viewBox="0 0 600 530" className="h-auto w-full" aria-hidden>
      <defs>
        <radialGradient id="rl-glow"><stop offset="0" stopColor="#00b4d8" stopOpacity="0.4" /><stop offset="1" stopColor="#00b4d8" stopOpacity="0" /></radialGradient>
        <linearGradient id="rl-card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#155c6e" /><stop offset="1" stopColor="#0a303c" /></linearGradient>
        <linearGradient id="rl-lit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#24c4e4" /><stop offset="1" stopColor="#007f9e" /></linearGradient>
        <radialGradient id="rl-core" cx="0.4" cy="0.32" r="0.75"><stop offset="0" stopColor="#12586c" /><stop offset="1" stopColor="#061e27" /></radialGradient>
        <pattern id="rl-dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#fff" opacity="0.09" /></pattern>
      </defs>
      <rect width="600" height="530" fill="url(#rl-dots)" />
      <ellipse cx={CX} cy={CY} rx="190" ry="150" fill="url(#rl-glow)" />

      {/* the track */}
      <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#6fdcf0" strokeOpacity="0.14" strokeWidth="16" />
      <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#6fdcf0" strokeOpacity="0.55" strokeWidth="1.600" strokeDasharray="3 9" className={play ? "animate-dash" : undefined} />
      {/* comet: three overlapping tails, brightest at the head */}
      {[[3, 0.28], [5, 0.55], [7, 1]].map(([w, o], i) => (
        <path key={w} ref={(el) => { trail.current[i] = el; }} d={arc(STATIONS[0].deg - [96, 58, 26][i], STATIONS[0].deg)} fill="none" stroke="#8fe8f8" strokeWidth={w} strokeOpacity={o} strokeLinecap="round" />
      ))}
      <g ref={head} transform={`translate(${start.x} ${start.y})`}>
        <circle r="17" fill="#8fe8f8" opacity="0.3" />
        <circle r="7.500" fill="#fff" />
      </g>

      {/* one foundation */}
      <circle cx={CX} cy={CY} r="88" fill="url(#rl-core)" stroke="#6fdcf0" strokeOpacity="0.65" strokeWidth="2" />
      <motion.circle cx={CX} cy={CY} r="88" fill="none" stroke="#6fdcf0" strokeWidth="2" style={{ transformOrigin: `${CX}px ${CY}px`, transformBox: "view-box" }}
        initial={false} animate={play ? { scale: [1, 1.14], opacity: [0.6, 0] } : { opacity: 0 }} transition={play ? { duration: 2.4, repeat: Infinity, ease: "easeOut" } : { duration: 0.2 }} />
      <image href={IMAGES.augentLogo} x={CX - 75} y={CY - 18} width="150" height="35" />

      {/* use cases docking onto it */}
      {DOCKS.map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        const x = +n(CX + Math.cos(a) * 118);
        const y = +n(CY + Math.sin(a) * 104);
        const shown = i < docked;
        return (
          <motion.g key={deg} initial={false} animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }} transition={{ type: "spring", duration: 0.7, bounce: 0.3, delay: shown && i === docked - 1 ? 0.9 : 0 }}
            style={{ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" }}>
            <rect x={x - 19} y={y - 19} width="38" height="38" rx="11" fill="#0d4150" stroke="#7ff0c4" strokeWidth="1.600" />
            <g transform={`translate(${x - 11} ${y - 11})`} color="#d9f5fb"><svg width="22" height="22"><Ico name={DOCK_ICONS[i]} className="size-full" /></svg></g>
          </motion.g>
        );
      })}

      {STATIONS.map((s, i) => {
        const p = on(s.deg);
        const lit = i === active;
        return (
          <motion.g key={s.label} onClick={() => onPick(i)} onPointerEnter={(e) => e.pointerType === "mouse" && onPick(i)} className="cursor-pointer"
            animate={{ scale: lit ? 1.08 : 1 }} transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.55, bounce: 0.25, delay: lit ? 0.85 : 0 }}
            style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "view-box" }}>
            <rect x={p.x - 74} y={p.y - 42} width="148" height="86" rx="20" fill="#04151b" opacity="0.45" transform="translate(0 8)" />
            <rect x={p.x - 74} y={p.y - 42} width="148" height="86" rx="20" fill="url(#rl-card)" stroke="#6fdcf0" strokeOpacity="0.45" />
            <motion.rect x={p.x - 74} y={p.y - 42} width="148" height="86" rx="20" fill="url(#rl-lit)" stroke="#d9f5fb" strokeWidth="1.600" initial={false} animate={{ opacity: lit ? 1 : 0 }} transition={{ duration: 0.35, delay: lit ? 0.85 : 0, ease: EASE }} />
            <g transform={`translate(${p.x - 17} ${p.y - 32})`} color="#fff"><svg width="34" height="34"><Ico name={s.icon} className="size-full" /></svg></g>
            <text x={p.x} y={p.y + 28} textAnchor="middle" fontSize="15" fontWeight="600" fill="#fff" fontFamily="var(--font-sans)" className="max-sm:text-[18px]">{s.label}</text>
          </motion.g>
        );
      })}
    </svg>
  );
}
