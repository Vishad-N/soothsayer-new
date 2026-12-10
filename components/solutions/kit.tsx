"use client";

import { motion, useInView, useReducedMotion, type Transition } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** Shared motion and drawing helpers for the Solutions pages. */
export const EASE = [0.23, 1, 0.32, 1] as const;
export const BR = "#00b4d8";
export const CY = "#6fdcf0";
export const PALE = "#d9f5fb";
export const INK = "#0f5568";
export const DEEP = "#0a3342";
export const AMBER = "#f5b942";
export const GREEN = "#0e9f79";
export const LINE = "#cfe3e9";

/**
 * `seen` flips once when the block first scrolls in (entrances); `running` is true only while
 * it is on screen (loops). Reduced-motion visitors get the finished picture and no loops.
 */
export function useStage<T extends Element = HTMLDivElement>(amount = 0.25) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount });
  const once = useInView(ref, { once: true, amount: Math.min(amount, 0.2) });
  const reduce = !!useReducedMotion();
  return { ref, seen: reduce || once, running: inView && !reduce, reduce };
}

/** Steps through 0..count-1 while on screen; pauses while the visitor is holding it. */
export function useCycle(count: number, running: boolean, ms = 2800) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!running || held) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % count), ms);
    return () => clearTimeout(t);
  }, [active, running, held, count, ms]);
  const hold = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(false),
    onFocusCapture: () => setHeld(true),
    onBlurCapture: () => setHeld(false),
  };
  return { active, setActive, hold };
}

/** Entrance that renders the same starting markup on the server and in the browser. */
export function Rise({ children, seen, i = 0, className, as = "div", y = 20 }: {
  children: React.ReactNode; seen: boolean; i?: number; className?: string; as?: "div" | "li"; y?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      animate={seen ? { opacity: 1, y: 0 } : undefined}
      transition={reduce ? { duration: 0 } : { duration: 0.55, delay: i * 0.07, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/** Keyframes while playing, a fixed resting value otherwise. */
export function loop(play: boolean, keyframes: Record<string, unknown>, rest: Record<string, unknown>, transition: Transition = {}) {
  return {
    initial: false as const,
    animate: (play ? keyframes : rest) as never,
    transition: (play ? { repeat: Infinity, duration: 3, ease: "easeInOut", ...transition } : { duration: 0.3 }) as Transition,
  };
}

/** A light travelling along a path. */
export function Flow({ d, play, delay = 0, color = CY, dur = 1.8, w = 3 }: { d: string; play: boolean; delay?: number; color?: string; dur?: number; w?: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={color} strokeOpacity="0.25" strokeWidth="1.6" />
      <motion.path d={d} stroke={color} strokeWidth={w} pathLength={1} strokeDasharray="0.13 1"
        {...loop(play, { strokeDashoffset: [0.13, -1] }, { strokeDashoffset: -0.5 }, { duration: dur, delay, ease: "linear" })} />
    </g>
  );
}

export const originCenter = { transformBox: "fill-box" as const, transformOrigin: "center" };
export const originBottom = { transformBox: "fill-box" as const, transformOrigin: "bottom" };
export const originLeft = { transformBox: "fill-box" as const, transformOrigin: "left" };

/* ------------------------------------------------------------- icons --- */

const A = { fill: "currentColor", fillOpacity: 0.2 };

const ICONS: Record<string, React.ReactNode> = {
  docs: <><path d="M14 8h16l8 8v20a4 4 0 01-4 4H14a4 4 0 01-4-4V12a4 4 0 014-4z" {...A} /><path d="M30 8v8h8M17 24h14M17 31h10" /></>,
  globe: <><circle cx="24" cy="24" r="17" {...A} /><path d="M7 24h34M24 7c11 10 11 24 0 34M24 7c-11 10-11 24 0 34" /></>,
  swap: <><path d="M8 17h28l-7-7M40 31H12l7 7" /><circle cx="12" cy="31" r="3" {...A} /><circle cx="36" cy="17" r="3" {...A} /></>,
  clock: <><circle cx="24" cy="25" r="16" {...A} /><path d="M24 15v11l8 5M18 5h12" /></>,
  template: <><rect x="9" y="9" width="30" height="30" rx="5" strokeDasharray="5 5" /><path d="M18 24l5 5 9-11" /></>,
  volume: <><path d="M24 6l17 8-17 8-17-8z" {...A} /><path d="M7 24l17 8 17-8M7 34l17 8 17-8" /></>,
  audit: <><path d="M12 7h18l8 8v26H12z" {...A} /><path d="M18 29l5 5 10-11" /></>,
  human: <><circle cx="24" cy="15" r="7" {...A} /><path d="M10 41c0-9 6-14 14-14s14 5 14 14" /><path d="M32 22l4 4 7-8" /></>,
  factory: <><path d="M7 41V22l11 7v-7l11 7V10h12v31z" {...A} /><path d="M14 35h4M24 35h4M34 35h3" /></>,
  health: <><rect x="8" y="8" width="32" height="32" rx="8" {...A} /><path d="M24 15v18M15 24h18" /></>,
  bank: <><path d="M6 18L24 8l18 10z" {...A} /><path d="M11 22v14M20 22v14M28 22v14M37 22v14M7 41h34" /></>,
  cart: <><path d="M6 9h6l5 22h20l5-15H14" /><circle cx="19" cy="39" r="3" {...A} /><circle cx="35" cy="39" r="3" {...A} /></>,
  deploy: <><path d="M14 33h21a8 8 0 001-16 12 12 0 00-23-2 9 9 0 001 18z" {...A} /><path d="M24 42V24M18 30l6-6 6 6" /></>,
  teams: <><rect x="7" y="9" width="14" height="14" rx="3" {...A} /><rect x="27" y="9" width="14" height="14" rx="3" {...A} /><rect x="17" y="27" width="14" height="14" rx="3" {...A} /></>,
  gauge: <><path d="M8 34a16 16 0 1132 0" {...A} /><path d="M24 34l9-11M7 40h34" /></>,
  seat: <><circle cx="19" cy="15" r="6" {...A} /><path d="M8 39c0-8 5-13 11-13 3 0 6 1 8 4M7 7l34 34" /></>,
  plug: <><path d="M17 6v9M31 6v9M12 15h24v7a12 12 0 01-24 0z" {...A} /><path d="M24 34v9" /></>,
  build: <><path d="M24 5l17 9v20l-17 9-17-9V14z" {...A} /><path d="M7 14l17 9 17-9M24 23v20" /></>,
  shield: <><path d="M24 5l15 6v12c0 10-6 17-15 20-9-3-15-10-15-20V11z" {...A} /><path d="M17 24l5 5 10-11" /></>,
  bolt: <path d="M27 4L10 27h12l-2 17 18-24H26z" {...A} />,
  contract: <><path d="M12 6h24v36H12z" {...A} /><path d="M18 15h12M18 22h12M18 29h7M30 33l3 3 6-7" /></>,
  eye: <><path d="M4 24c5-9 12-14 20-14s15 5 20 14c-5 9-12 14-20 14S9 33 4 24z" {...A} /><circle cx="24" cy="24" r="6" /></>,
  target: <><circle cx="24" cy="24" r="17" /><circle cx="24" cy="24" r="9" {...A} /><circle cx="24" cy="24" r="2" /></>,
  spark: <><path d="M22 7l4 13 13 4-13 4-4 13-4-13-13-4 13-4z" {...A} /><path d="M38 6v9M33.500 10.500h9" /></>,
  code: <><path d="M16 14L6 24l10 10M32 14l10 10-10 10M28 9l-8 30" /></>,
  agent: <><rect x="10" y="16" width="28" height="22" rx="8" {...A} /><path d="M24 16V8M18 27h.01M30 27h.01M19 33h10" /><circle cx="24" cy="7" r="2" /></>,
  tool: <><path d="M31 7a10 10 0 00-9 14L8 35a4 4 0 106 6l14-14a10 10 0 0013-13l-7 7-6-2-2-6z" {...A} /></>,
  prompt: <><rect x="6" y="9" width="36" height="28" rx="6" {...A} /><path d="M14 19l6 5-6 5M24 30h10" /></>,
  flow: <><rect x="6" y="19" width="10" height="10" rx="3" {...A} /><rect x="32" y="7" width="10" height="10" rx="3" {...A} /><rect x="32" y="31" width="10" height="10" rx="3" {...A} /><path d="M16 24h8V12h8M24 24v12h8" /></>,
  model: <><circle cx="24" cy="24" r="7" {...A} /><circle cx="9" cy="11" r="4" /><circle cx="39" cy="11" r="4" /><circle cx="9" cy="37" r="4" /><circle cx="39" cy="37" r="4" /><path d="M12 14l7 6M36 14l-7 6M12 34l7-6M36 34l-7-6" /></>,
  identity: <><rect x="6" y="10" width="36" height="28" rx="5" {...A} /><circle cx="17" cy="21" r="5" /><path d="M10 33c1-5 4-7 7-7s6 2 7 7M30 19h7M30 27h7" /></>,
  scope: <><ellipse cx="24" cy="12" rx="13" ry="5" {...A} /><path d="M11 12v22c0 3 6 5 13 5s13-2 13-5V12M11 23c0 3 6 5 13 5s13-2 13-5" /></>,
  filter: <><path d="M7 10h34L29 25v14l-10-5v-9z" {...A} /></>,
  trace: <><circle cx="10" cy="36" r="5" {...A} /><circle cx="24" cy="14" r="5" {...A} /><circle cx="38" cy="30" r="5" {...A} /><path d="M13 32l8-14M28 17l7 9" /></>,
  lock: <><rect x="10" y="21" width="28" height="21" rx="5" {...A} /><path d="M16 21v-6a8 8 0 0116 0v6M24 29v6" /></>,
  key: <><circle cx="16" cy="30" r="10" {...A} /><path d="M23 23L40 6M33 13l6 6M28 18l5 5" /></>,
  text: <><path d="M9 11h30M9 20h30M9 29h22M9 38h16" /></>,
  table: <><rect x="7" y="9" width="34" height="30" rx="4" /><path d="M7 19h34M7 29h34M19 19v20M30 19v20" /><path d="M7 13a4 4 0 014-4h26a4 4 0 014 4v6H7z" {...A} stroke="none" /></>,
  image: <><rect x="7" y="9" width="34" height="30" rx="5" /><circle cx="17" cy="19" r="4" {...A} /><path d="M9 35l10-10 8 8 5-5 9 9" /></>,
  audio: <><path d="M8 20v8M16 13v22M24 7v34M32 15v18M40 21v6" strokeWidth="3.400" /></>,
  mail: <><rect x="6" y="11" width="36" height="27" rx="5" {...A} /><path d="M8 15l16 13 16-13" /></>,
  tray: <><path d="M7 28h10l3 6h8l3-6h10v9a4 4 0 01-4 4H11a4 4 0 01-4-4z" {...A} /><path d="M7 28l6-17h22l6 17M24 8v14M18 17l6 6 6-6" /></>,
  check: <path d="M10 25l10 10 19-21" />,
  cross: <path d="M13 13l22 22M35 13L13 35" />,
  calendar: <><rect x="7" y="10" width="34" height="31" rx="6" {...A} /><path d="M7 20h34M16 6v9M32 6v9M15 28h4M24 28h4M33 28h1M15 35h4M24 35h4" /></>,
};

export function Ico({ name, className = "size-6" }: { name: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {ICONS[name] ?? ICONS.spark}
    </svg>
  );
}

/** An icon on a raised, lit tile. */
export function Tile({ name, className }: { name: string; className?: string }) {
  return (
    <span data-tile className={cn("grid size-14 shrink-0 place-items-center rounded-[16px] bg-[linear-gradient(150deg,#17667c,#0a3342)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_5px_0_#06232e,0_16px_22px_-12px_rgb(12_38_49/0.5)]", className)}>
      <Ico name={name} className="size-8" />
    </span>
  );
}
