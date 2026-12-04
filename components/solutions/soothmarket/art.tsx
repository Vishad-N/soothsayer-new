"use client";

import { motion } from "framer-motion";
import { AMBER, EASE, GREEN, INK, Ico, LINE, PALE, BR } from "../kit";

/**
 * Drawing pieces for the SoothMarket scenes. Every word inside a drawing comes from the client's
 * document; screens are otherwise shapes, with no invented figures, dates or names.
 */
export const CHANNEL = { Instagram: "#c93b82", Facebook: "#2563d9", LinkedIn: "#0a6fb3", YouTube: "#d93a32" } as const;
export type Channel = keyof typeof CHANNEL;

export function Icon({ name, x, y, s = 22, color = INK }: { name: string; x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x - s / 2} ${y - s / 2})`} color={color}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
  );
}

export function Word({ x, y, children, size = 13, color = INK, anchor = "middle", weight = 600 }: {
  x: number; y: number; children: React.ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number;
}) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily="var(--font-sans)">{children}</text>;
}

/** A simple mark for each network, centred on x,y inside a square of side s. */
export function Mark({ name, x, y, s = 40 }: { name: Channel; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x - s / 2} ${y - s / 2}) scale(${s / 40})`}>
      <rect width="40" height="40" rx="11" fill={CHANNEL[name]} />
      <rect x="0.750" y="0.750" width="38.500" height="38.500" rx="10.500" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.500" />
      {name === "Instagram" && <g fill="none" stroke="#fff" strokeWidth="2.600"><rect x="10" y="10" width="20" height="20" rx="6" /><circle cx="20" cy="20" r="4.800" /><circle cx="25.800" cy="14.200" r="0.800" fill="#fff" /></g>}
      {name === "Facebook" && <path d="M24.500 11.500h-2.700c-2.600 0-4 1.600-4 4.200V31M13.800 21h9.700" fill="none" stroke="#fff" strokeWidth="3.600" strokeLinecap="round" />}
      {name === "LinkedIn" && <g stroke="#fff" strokeWidth="3.600" strokeLinecap="round" fill="none"><path d="M13 18v11M20 29V18M20 22.500c0-6 8-6 8 0V29" /><path d="M13 11.500h.01" strokeWidth="4.600" /></g>}
      {name === "YouTube" && <><rect x="8" y="11.500" width="24" height="17" rx="5" fill="#fff" /><path d="M17.500 16l7 4-7 4z" fill={CHANNEL.YouTube} /></>}
    </g>
  );
}

/** A tick that lands with a small spring. */
export function Tick({ x, y, r = 11, delay = 0, instant }: { x: number; y: number; r?: number; delay?: number; instant: boolean }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={instant ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.3, delay }}
      style={{ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" }}>
      <circle cx={x} cy={y} r={r} fill={GREEN} />
      <path d={`M${x - r * 0.45} ${y}l${r * 0.32} ${r * 0.32} ${r * 0.56} ${-r * 0.64}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>
  );
}

/** Rise and fade into place. */
export function In({ children, i = 0, x = 0, y = 14, instant }: { children: React.ReactNode; i?: number; x?: number; y?: number; instant: boolean }) {
  return (
    <motion.g initial={{ opacity: 0, x, y }} animate={{ opacity: 1, x: 0, y: 0 }} transition={instant ? { duration: 0 } : { duration: 0.55, delay: i * 0.09, ease: EASE }}>
      {children}
    </motion.g>
  );
}

/** A creative: a picture with a sun and hills, optionally with a play button. */
export function Creative({ x, y, w, h, play, r = 10, tone = "teal" }: { x: number; y: number; w: number; h: number; play?: boolean; r?: number; tone?: "teal" | "amber" }) {
  const warm = tone === "amber";
  const m = Math.min(w, h);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={warm ? "#8a4b12" : INK} />
      <circle cx={x + w * 0.74} cy={y + h * 0.28} r={m * 0.13} fill={warm ? "#ffd98a" : PALE} />
      <path d={`M${x} ${y + h * 0.78}L${x + w * 0.32} ${y + h * 0.46}L${x + w * 0.55} ${y + h * 0.68}L${x + w * 0.72} ${y + h * 0.54}L${x + w} ${y + h * 0.8}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}Z`} fill={warm ? AMBER : BR} opacity="0.75" />
      {play && (
        <>
          <circle cx={x + w / 2} cy={y + h / 2} r={m * 0.17} fill="#fff" fillOpacity="0.94" />
          <path d={`M${x + w / 2 - m * 0.05} ${y + h / 2 - m * 0.09}l${m * 0.15} ${m * 0.09} ${-m * 0.15} ${m * 0.09}z`} fill={INK} />
        </>
      )}
    </g>
  );
}

/** Text lines standing in for copy. */
export function Lines({ x, y, widths, gap = 11, color = LINE, h = 5 }: { x: number; y: number; widths: number[]; gap?: number; color?: string; h?: number }) {
  return <g>{widths.map((w, i) => <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} />)}</g>;
}
