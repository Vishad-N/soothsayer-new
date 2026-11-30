"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Seen } from "../Seen";
import { CompetencyIcon, type IconName } from "./icons";

/** Clockwise from the top of the wheel. */
const ITEMS: { icon: IconName; label: string }[] = [
  { icon: "training", label: "Training staff to maintain & evolve AI Models" },
  { icon: "knowledge", label: "Codifying governance policies & knowledge sharing systems" },
  { icon: "solutions", label: "Building Bespoke End-to-End AI Solutions" },
  { icon: "innovation", label: "Standing up internal innovation teams" },
  { icon: "growth", label: "Designing structured career growth for digital roles" },
];

/* ---------------------------------------------------------- geometry --- */

const C = 300;
const OUTER = 262;
const INNER = 150;
const ROUND = 11; // corner radius, drawn as a round-joined stroke
const GAP = 16; // constant width between neighbours, in viewBox units
const SWEEP = 360 / ITEMS.length;

// rounded so the server and client render identical strings
const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [+(C + r * Math.cos(a)).toFixed(2), +(C + r * Math.sin(a)).toFixed(2)] as const;
};

/** Annular sector with parallel-sided gaps: the inner arc is trimmed by a wider angle than the outer. */
function sector(mid: number) {
  const outer = OUTER - ROUND;
  const inner = INNER + ROUND;
  const half = (r: number) => SWEEP / 2 - (Math.asin((GAP / 2 + ROUND) / r) * 180) / Math.PI;
  const o = half(outer);
  const i = half(inner);
  return `M${at(outer, mid - o)}A${outer} ${outer} 0 0 1 ${at(outer, mid + o)}L${at(inner, mid + i)}A${inner} ${inner} 0 0 0 ${at(inner, mid - i)}Z`;
}

const SECTORS = ITEMS.map((_, n) => {
  const mid = -90 + n * SWEEP;
  const [ix, iy] = at((OUTER + INNER) / 2, mid);
  const [dx, dy] = at(10, mid);
  return { mid, d: sector(mid), ix, iy, push: `translate(${(dx - C).toFixed(2)}px, ${(dy - C).toFixed(2)}px)` };
});

/* -------------------------------------------------------------- view --- */

function Wheel({ active, onPick }: { active: number; onPick: (n: number) => void }) {
  return (
    <svg aria-hidden viewBox="0 0 600 600" className="mx-auto h-auto w-full max-w-[560px] overflow-visible">
      <defs>
        <linearGradient id="dc-seg-on" gradientUnits="userSpaceOnUse" x1="120" y1="40" x2="480" y2="560">
          <stop offset="0" stopColor="#12617a" />
          <stop offset="1" stopColor="#0a3544" />
        </linearGradient>
        <linearGradient id="dc-seg-off" gradientUnits="userSpaceOnUse" x1="120" y1="40" x2="480" y2="560">
          <stop offset="0" stopColor="#f4fcfe" />
          <stop offset="1" stopColor="#e2f5fa" />
        </linearGradient>
        <radialGradient id="dc-core-glow">
          <stop offset="0.45" stopColor="#00b4d8" stopOpacity="0.22" />
          <stop offset="1" stopColor="#00b4d8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={C} cy={C} r="292" fill="none" stroke="#00b4d8" strokeOpacity="0.28" strokeDasharray="1.5 7" />
      <circle cx={C} cy={C} r="132" fill="url(#dc-core-glow)" />
      <circle cx={C} cy={C} r="118" fill="#fff" stroke="#dfe6e9" />

      {SECTORS.map((s, n) => {
        const on = n === active;
        return (
          <g key={s.mid} className="dc-seg" style={{ "--i": n } as React.CSSProperties}>
            <g
              onPointerEnter={(e) => e.pointerType === "mouse" && onPick(n)}
              onClick={() => onPick(n)}
              className="cursor-pointer transition-transform duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
              style={{ transform: on ? s.push : "translate(0px, 0px)" }}
            >
              <path d={s.d} fill="url(#dc-seg-off)" stroke="url(#dc-seg-off)" strokeWidth={ROUND * 2} strokeLinejoin="round" />
              {/* the selected fill cross-fades over the resting one, since gradients cannot transition */}
              <path
                d={s.d}
                fill="url(#dc-seg-on)"
                stroke="url(#dc-seg-on)"
                strokeWidth={ROUND * 2}
                strokeLinejoin="round"
                className="transition-opacity duration-200 ease-out"
                opacity={on ? 1 : 0}
              />
              <CompetencyIcon
                name={ITEMS[n].icon}
                x={s.ix - 33}
                y={s.iy - 42}
                size={66}
                strokeWidth="1.9"
                className={cn("transition-colors duration-200", on ? "text-white" : "text-[#0f5568]")}
              />
              <text
                x={s.ix}
                y={s.iy + 48}
                textAnchor="middle"
                className={cn("font-mono text-[17px] font-medium tracking-[0.12em] transition-[fill] duration-200", on ? "fill-brand-300" : "fill-[#007a96]")}
              >
                {String(n + 1).padStart(2, "0")}
              </text>
            </g>
          </g>
        );
      })}

      {/* the Soothsayer mark at the centre */}
      <ellipse cx={C} cy="387" rx="56" ry="7" fill="#0c2631" opacity="0.09" />
      <image href="/favicon/android-chrome-512x512.png" x="213" y="212" width="174" height="174" />
    </svg>
  );
}

/**
 * "This includes:": the five items as a readable list, tied to a five-part wheel.
 * Pointing at, focusing or tapping either one highlights its partner.
 */
export function SelfReliance({ intro }: { intro: React.ReactNode }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        {intro}
        <ul className="mt-5 space-y-1.5">
          {ITEMS.map((it, n) => {
            const on = n === active;
            return (
              <li key={it.label}>
                <button
                  type="button"
                  aria-pressed={on}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(n)}
                  onFocus={() => setActive(n)}
                  onClick={() => setActive(n)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-[12px] border p-3 text-left transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out active:scale-[0.985]",
                    on ? "border-brand/35 bg-white shadow-card" : "border-transparent",
                  )}
                >
                  <span className={cn("grid size-11 shrink-0 place-items-center rounded-[10px] transition-colors duration-200", on ? "bg-[#0f5568] text-white" : "bg-brand-50 text-[#0f5568]")}>
                    <CompetencyIcon name={it.icon} size={26} strokeWidth="2.4" />
                  </span>
                  <span className="min-w-0 flex-1 text-[16px] font-medium leading-snug text-ink sm:text-[17px]">{it.label}</span>
                  <span aria-hidden className="font-mono text-xs tracking-widest text-[#007a96]">{String(n + 1).padStart(2, "0")}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <Seen className="w-full">
        <Wheel active={active} onPick={setActive} />
      </Seen>
    </div>
  );
}
