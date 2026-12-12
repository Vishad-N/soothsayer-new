"use client";

import { cn } from "@/lib/cn";
import { ThemeColorsContext, type ThemeColors } from "../../ui/ThemeColors";
import { Ico } from "../kit";

/** The brand palette, as the tokens declared on `.af` in globals.css. Nothing else is used. */
export const CRIMSON = "var(--af-crimson)";
export const CHARCOAL = "var(--af-charcoal)";
export const GREY = "var(--af-grey)";
export const OFF = "var(--af-off)";
export const WHITE = "var(--af-white)";
export const TINT = "var(--af-tint)";
export const LINE = "var(--af-line)";

/* the keycap button and the helix paint from JavaScript, so they are given the same four colours */
const COLORS: ThemeColors = {
  keycap: { cap: "#a62646", light: "#a62646", lightA: "#a62646", lightC: "#a8a9ad", label: "#ffffff" },
  helix: { far: "#2b2d30", cyan: "#a8a9ad", warm: "#a62646", hot: "#faf9f9", strand: "#a62646", halo: "#a62646", haze: "#2b2d30" },
};

export function ArcFoliosTheme({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <ThemeColorsContext.Provider value={COLORS}>
      <div className={cn("af", className)}>{children}</div>
    </ThemeColorsContext.Provider>
  );
}

/** The supplied artwork, never retyped, recoloured or stretched. Keep it at least 120px wide. */
export function Logo({ reverse, className }: { reverse?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={reverse ? "/images/solutions/arcfolios-logo-reverse.svg" : "/images/solutions/arcfolios-logo.svg"} alt="ArcFolios" width={2252} height={527} className={cn("block h-auto", className)} />
  );
}

/* ------------------------------------------------------ svg pieces --- */

export function Word({ x, y, children, size = 16, color = CHARCOAL, anchor = "start", weight = 600 }: {
  x: number; y: number; children: React.ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number;
}) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} style={{ fontFamily: "var(--font-sans)" }}>{children}</text>;
}

export const Glyph = ({ name, x, y, s = 24, color = CRIMSON }: { name: string; x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x - s / 2} ${y - s / 2})`} style={{ color }}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
);

/** A line of text that has not been written out: the drawings show shape, not invented wording. */
export const Bar = ({ x, y, w, h = 7, fill = LINE }: { x: number; y: number; w: number; h?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
);

export const Tick = ({ x, y, r = 11, fill = CRIMSON }: { x: number; y: number; r?: number; fill?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={fill} />
    <path d={`M${x - r * 0.45} ${y}l${r * 0.32} ${r * 0.32} ${r * 0.58} -${r * 0.66}`} fill="none" stroke={WHITE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
