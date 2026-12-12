"use client";

import Link from "next/link";
import type { ProductKey, productFit } from "@/data/productPages";
import { cn } from "@/lib/cn";
import { Heading } from "../page/Shared";
import { ArrowRight } from "../ui/Icons";
import { Flow, Ico, Rise, useStage } from "./kit";

/**
 * "Which product fits": the three products side by side, each drawn as who does the work.
 * Every colour is a theme token, so the strip wears the palette of the page it is on.
 */
const BRAND = "var(--color-brand)";
const SOFT = "var(--color-brand-50)";
const LINE = "var(--color-line)";
const INK = "var(--color-ink)";

const Glyph = ({ name, x, y, s = 24, color }: { name: string; x: number; y: number; s?: number; color: string }) => (
  <g transform={`translate(${x - s / 2} ${y - s / 2})`} style={{ color }}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
);

const Node = ({ x, y, icon, solid, r = 23 }: { x: number; y: number; icon: string; solid?: boolean; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} style={{ fill: solid ? BRAND : "#fff", stroke: BRAND }} strokeWidth="2" />
    <Glyph name={icon} x={x} y={y} color={solid ? "#fff" : BRAND} s={r * 1.15} />
  </g>
);

function Art({ name, play }: { name: ProductKey; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 300 140" className="mx-auto h-auto w-full max-w-[320px]">
      {name === "augent" && (
        // one team carries it round: deploy, build, run
        <>
          <path d="M60 78C60 20 240 20 240 78" fill="none" style={{ stroke: LINE }} strokeWidth="2" />
          <Flow d="M60 78C60 20 240 20 240 78" play={play} color={BRAND} dur={2.6} />
          <rect x="30" y="104" width="240" height="24" rx="8" style={{ fill: INK }} />
          <rect x="54" y="113" width="192" height="6" rx="3" fill="#fff" opacity="0.35" />
          <Node x={60} y={78} icon="deploy" />
          <Node x={150} y={36} icon="build" solid />
          <Node x={240} y={78} icon="gauge" />
        </>
      )}
      {name === "avantiq" && (
        // your developers stack their own applications on one foundation
        <>
          <Node x={42} y={44} icon="code" solid />
          <Flow d="M66 44C92 44 90 62 108 66" play={play} color={BRAND} dur={1.4} />
          {[108, 168, 228].map((x, i) => (
            <g key={x}>
              <rect x={x} y={[52, 30, 60][i]} width="50" height={[46, 68, 38][i]} rx="9" style={{ fill: i === 1 ? SOFT : "#fff", stroke: BRAND }} strokeWidth="2" />
              <Glyph name="agent" x={x + 25} y={[75, 64, 79][i]} color={BRAND} />
              <path d={`M${x + 25} 98v8`} style={{ stroke: BRAND }} strokeWidth="3" />
            </g>
          ))}
          <rect x="30" y="104" width="256" height="24" rx="8" style={{ fill: INK }} />
          <Glyph name="key" x={158} y={116} s={18} color="#fff" />
        </>
      )}
      {name === "arcfolios" && (
        // one idea goes through three checks and comes out as a case
        <>
          <Node x={34} y={70} icon="spark" />
          {[28, 70, 112].map((y, i) => (
            <g key={y}>
              <Flow d={`M58 70C80 70 80 ${y} 104 ${y}H150C172 ${y} 172 70 194 70`} play={play} color={BRAND} delay={i * 0.25} dur={2.2} />
              <circle cx="127" cy={y} r="8" style={{ fill: SOFT, stroke: BRAND }} strokeWidth="2" />
            </g>
          ))}
          <rect x="194" y="20" width="84" height="104" rx="10" fill="#fff" style={{ stroke: INK }} strokeWidth="2" />
          <rect x="208" y="34" width="40" height="7" rx="3.5" style={{ fill: BRAND }} />
          {[54, 72, 90].map((y) => (
            <g key={y}>
              <circle cx="214" cy={y + 3} r="5" style={{ fill: BRAND }} />
              <rect x="226" y={y} width="38" height="6" rx="3" style={{ fill: LINE }} />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

export function ProductFit({ d, current }: { d: ReturnType<typeof productFit>; current: ProductKey }) {
  const { ref, seen, running } = useStage(0.2);
  return (
    <div ref={ref}>
      <Heading center>{d.heading}</Heading>
      <ul className="mt-10 grid gap-5 lg:grid-cols-3">
        {d.items.map((it, i) => {
          const on = it.key === current;
          return (
            <Rise as="li" key={it.key} seen={seen} i={i} className="flex">
              <Link href={it.href} aria-current={on ? "page" : undefined}
                className={cn("group flex w-full flex-col overflow-hidden rounded-[20px] border-2 bg-white transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-1 hover:shadow-lift", on ? "border-brand shadow-lift" : "border-line hover:border-brand/50")}>
                <span className={cn("block px-5 pb-4 pt-6", on ? "bg-brand-50" : "bg-mist")}>
                  <Art name={it.key} play={running && on} />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="flex items-center justify-between gap-4 font-display text-[22px] font-semibold text-ink">
                    {it.name}
                    <ArrowRight className="size-5 shrink-0 text-brand transition-transform duration-200 ease-out group-hover:translate-x-1" />
                  </span>
                  <span className="mt-3 text-[16px] leading-[1.65] text-ink-soft">{it.text}</span>
                </span>
                <span aria-hidden className={cn("h-1.5", on ? "bg-brand" : "bg-transparent")} />
              </Link>
            </Rise>
          );
        })}
      </ul>
    </div>
  );
}
