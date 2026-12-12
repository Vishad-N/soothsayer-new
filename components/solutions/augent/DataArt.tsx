"use client";

import { motion } from "framer-motion";
import { EASE, Ico, loop, useStage } from "../kit";
import { PALE } from "./palette";

const GOLD = "#ebbd68";

/**
 * The four hero figures, each drawn as the thing it counts: a ring nine tenths full, sixteen
 * marks for sixteen industries, three providers that trade places, two minutes on a clock face.
 */
export function StatArt({ i, color, seen, play }: { i: number; color: string; seen: boolean; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className="size-16 shrink-0">
      {i === 0 && (
        <g transform="rotate(-90 32 32)" fill="none" strokeWidth="9">
          <circle cx="32" cy="32" r="25" stroke={color} strokeOpacity="0.14" />
          <motion.circle cx="32" cy="32" r="25" stroke={color} strokeLinecap="round" initial={{ pathLength: 0 }} animate={seen ? { pathLength: 0.9 } : undefined} transition={{ duration: 1.4, delay: 0.5, ease: EASE }} />
        </g>
      )}
      {i === 1 && Array.from({ length: 16 }, (_, k) => (
        <motion.rect key={k} x={5 + (k % 4) * 14.5} y={5 + Math.floor(k / 4) * 14.5} width="10.5" height="10.5" rx="3" fill={color}
          initial={{ opacity: 0.12 }} animate={seen ? { opacity: 1 } : undefined} transition={{ duration: 0.25, delay: 0.5 + k * 0.06 }} />
      ))}
      {i === 2 && (
        <g>
          <circle cx="32" cy="34" r="21" fill="none" stroke={color} strokeOpacity="0.3" strokeWidth="2" strokeDasharray="3 5" />
          {[[32, 13], [50.2, 44.5], [13.8, 44.5]].map(([x, y], k) => (
            <g key={k}>
              <circle cx={x} cy={y} r="10" fill="#fff" stroke={color} strokeWidth="2.5" />
              <motion.circle cx={x} cy={y} r="5.5" fill={color} {...loop(play, { opacity: k === 0 ? [1, 0.15, 0.15, 1] : k === 1 ? [0.15, 1, 0.15, 0.15] : [0.15, 0.15, 1, 0.15] }, { opacity: k === 0 ? 1 : 0.15 }, { duration: 3.6 })} />
            </g>
          ))}
        </g>
      )}
      {i === 3 && (
        <g>
          <circle cx="32" cy="32" r="27" fill="none" stroke={color} strokeOpacity="0.3" strokeWidth="2.5" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d="M32 9v4" stroke={color} strokeOpacity="0.55" strokeWidth="2" transform={`rotate(${k * 30} 32 32)`} />)}
          {/* two of the sixty minutes */}
          <motion.path d="M32 32V8A24 24 0 0 1 36.99 8.52Z" fill={color} initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : undefined} transition={{ duration: 0.4, delay: 0.9 }} />
          <path d="M32 32l5.6-21" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3.5" fill={color} />
        </g>
      )}
    </svg>
  );
}

/** Ten documents: nine go through on their own, one waits for the optional human review. */
export function IdpResult({ text }: { text: string }) {
  const { ref, seen, running } = useStage(0.4);
  return (
    <div ref={ref} className="au-dark mt-10 grid items-center gap-8 overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,#561f6d,#22022d)] p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div>
        <p aria-hidden className="font-display text-[68px] font-semibold leading-none tracking-[-0.03em] text-brand-300 sm:text-[92px]">90%</p>
        <p className="mt-5 max-w-[440px] text-[18px] leading-[1.6] text-white sm:text-[20px]">{text}</p>
      </div>
      <svg aria-hidden viewBox="0 0 500 236" className="h-auto w-full">
        {Array.from({ length: 10 }, (_, k) => {
          const x = 12 + (k % 5) * 100;
          const y = 10 + Math.floor(k / 5) * 118;
          const manual = k === 9;
          return (
            <motion.g key={k} initial={{ opacity: 0, y: 14 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.45, delay: k * 0.07, ease: EASE }}>
              <path d={`M${x + 8} ${y}h42l20 20v70a8 8 0 01-8 8H${x + 8}a8 8 0 01-8-8V${y + 8}a8 8 0 018-8z`} fill={manual ? "none" : "#fff"} fillOpacity="0.1" stroke={manual ? PALE : GOLD} strokeWidth={manual ? 1.8 : 1.4} strokeDasharray={manual ? "5 5" : undefined} />
              {[30, 43, 56].map((dy) => <rect key={dy} x={x + 12} y={y + dy} width={dy === 56 ? 26 : 44} height="5" rx="2.5" fill={PALE} opacity="0.4" />)}
              {manual ? (
                <motion.g color={PALE} {...loop(running, { opacity: [0.55, 1, 0.55] }, { opacity: 1 }, { duration: 2.4 })}>
                  <g transform={`translate(${x + 42} ${y + 66})`}><svg width="30" height="30"><Ico name="human" className="size-full" /></svg></g>
                </motion.g>
              ) : (
                <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={seen ? { opacity: 1, scale: 1 } : undefined} transition={{ type: "spring", duration: 0.5, bounce: 0.35, delay: 0.8 + k * 0.12 }}
                  style={{ transformOrigin: `${x + 56}px ${y + 80}px`, transformBox: "view-box" }}>
                  <circle cx={x + 56} cy={y + 80} r="13" fill={GOLD} />
                  <path d={`M${x + 50} ${y + 80}l4 4 8-9`} fill="none" stroke="#2e013c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                </motion.g>
              )}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
