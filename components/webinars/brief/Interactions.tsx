"use client";

/**
 * Interactive parts of "The missing AI brief" below the hero: the tangle that a brief straightens out,
 * and the start time in the visitor's own time zone. Nothing is sent or stored.
 */

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

/* Four threads from the ambition to the solution. Both sets use the same commands, so they morph. */
const TANGLED = [
  "M20 50 C260 330 330 -40 500 190 C670 420 740 30 980 250",
  "M20 117 C210 -70 390 390 500 110 C610 -90 790 350 980 50",
  "M20 183 C300 370 260 10 500 250 C740 410 700 -60 980 183",
  "M20 250 C250 20 420 260 500 50 C580 -30 760 330 980 117",
];
const STRAIGHT = [
  "M20 50 C260 50 330 50 500 50 C670 50 740 50 980 50",
  "M20 117 C210 117 390 117 500 117 C610 117 790 117 980 117",
  "M20 183 C300 183 260 183 500 183 C740 183 700 183 980 183",
  "M20 250 C250 250 420 250 500 250 C580 250 760 250 980 250",
];
const LANES = [50, 117, 183, 250];
const GAPS = ["Changing requirements", "Scope expansion", "Delivery delays", "Disappointing adoption"];

export function Tangle() {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.6, once: true });
  const [brief, setBrief] = useState(false);
  const touched = useRef(false);

  // show the point once without asking for a click
  useEffect(() => {
    if (!inView || reduce !== false) return;
    const id = window.setTimeout(() => { if (!touched.current) setBrief(true); }, 2600);
    return () => window.clearTimeout(id);
  }, [inView, reduce]);

  return (
    <div ref={root} className="relative isolate overflow-hidden rounded-[20px] bg-abyss p-4 text-white shadow-[0_30px_60px_-34px_rgb(6_26_32/0.7)] sm:p-6">
      <div aria-hidden className={cn("absolute inset-0 -z-10 bg-[radial-gradient(75%_65%_at_50%_55%,rgb(0_180_216/0.22),transparent_75%)] transition-opacity duration-700", brief ? "opacity-100" : "opacity-25")} />
      <div role="group" aria-label="Compare" className="relative mx-auto grid max-w-[340px] grid-cols-2 rounded-full border border-white/15 bg-white/[0.04] p-1">
        <span aria-hidden className={cn("absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-brand transition-transform duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none", brief && "translate-x-full")} />
        {["Without a brief", "With a brief"].map((label, i) => {
          const on = brief === Boolean(i);
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => { touched.current = true; setBrief(Boolean(i)); }}
              className={cn("relative min-h-11 whitespace-nowrap rounded-full px-2 text-[13px] font-medium transition-[color,transform] duration-200 active:scale-[0.97] xs:text-[14px]", on ? "text-on-brand" : "text-white/70 hover:text-white")}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex justify-between text-[12px] text-white/60">
        <span>Business ambition</span>
        <span>Buildable AI</span>
      </div>

      {/* the four risks sit on the four threads, so one drawing says both things */}
      <div className="relative mt-1 h-[220px]">
        <svg aria-hidden viewBox="0 8 1000 284" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" strokeLinecap="round">
          {TANGLED.map((d, i) => (
            <motion.path
              key={i}
              initial={false}
              animate={{ d: brief ? STRAIGHT[i] : TANGLED[i] }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : i * 0.05, ease: [0.77, 0, 0.175, 1] }}
              d={d}
              stroke={brief ? "var(--color-brand-300)" : "var(--color-gold-light)"}
              strokeOpacity={brief ? 0.9 : 0.6}
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
              className="transition-[stroke,stroke-opacity] duration-500"
            />
          ))}
          {LANES.map((y) => (
            <path key={y} d={`M20 ${y}h.01M980 ${y}h.01`} stroke="var(--color-brand-100)" strokeWidth="8" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <ul className="pointer-events-none absolute inset-0">
          {GAPS.map((g, i) => (
            <li
              key={g}
              style={{ top: `${((LANES[i] - 8) / 284) * 100}%`, transitionDelay: reduce ? undefined : `${i * 50}ms` }}
              className={cn(
                "absolute left-1/2 flex min-h-9 -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border pl-2 pr-3.5 text-[12.5px] font-medium transition-[border-color,background-color,color] duration-300 ease-out sm:text-[13.5px]",
                brief ? "border-brand-300/35 bg-[#062028] text-white/65" : "border-gold-light/45 bg-[#171b14] text-gold-light",
              )}
            >
              <span aria-hidden className={cn("grid size-5 place-items-center rounded-full transition-colors duration-300", brief ? "bg-brand text-on-brand" : "bg-gold-light/15")}>
                <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d={brief ? "M5 12.500l4.500 4.500L19 7.500" : "M12 6v7M12 18h.01"} />
                </svg>
              </span>
              <span className={cn(brief && "line-through decoration-brand-300/70")}>{g}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const never = () => () => {};
function localStart(iso: string) {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (["America/New_York", "America/Detroit", "America/Toronto"].includes(zone)) return "";
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date(iso));
}

/** The start time where the visitor is. Empty on the server, and for visitors already on Eastern time. */
export function LocalTime({ iso, className }: { iso: string; className?: string }) {
  const text = useSyncExternalStore(never, () => localStart(iso), () => "");
  if (!text) return null;
  return <p className={className}>Your time: {text}</p>;
}
