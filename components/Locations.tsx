"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ROWS, STEP } from "./officeLand";

/* the part of the world with the offices, flat, one unit per degree */
const WEST = -105;
const NORTH = 64;
const W = 205;
const H = 72;
const x = (lon: number) => lon - WEST;
const y = (lat: number) => NORTH - lat;

const DOTS = ROWS.flatMap((row, r) =>
  [...row].flatMap((cell, c) => (cell === "#" ? [`M${((c + 0.5) * STEP).toFixed(2)} ${((r + 0.5) * STEP).toFixed(2)}h0`] : [])),
).join("");

/* Each pin's point is the city's true latitude and longitude. `label` is where the name sits, in pixels
   from that point, and `side` which edge of the name is anchored there; names in the Gulf are pulled
   apart with a leader line because the places are close together. The first entry is the headquarters. */
type Place = { name: string; lat: number; lon: number; side: "left" | "right" | "top"; label: [number, number]; leader?: boolean };
const PLACES: Place[] = [
  { name: "Detroit, Michigan (HQ)", lat: 42.33, lon: -83.05, side: "right", label: [18, -18] },
  { name: "UAE", lat: 24.45, lon: 54.38, side: "right", label: [18, -18] },
  { name: "Bahrain", lat: 26.23, lon: 50.58, side: "top", label: [0, -62], leader: true },
  { name: "Saudi Arabia & Bahrain", lat: 24.71, lon: 46.68, side: "left", label: [-30, 26], leader: true },
  { name: "Hyderabad, India", lat: 17.39, lon: 78.49, side: "right", label: [18, -18] },
];
const [HQ, ...REST] = PLACES;

/** A route from headquarters, bowed towards the pole. */
const arc = (lat: number, lon: number) => {
  const [ax, ay, bx, by] = [x(HQ.lon), y(HQ.lat), x(lon), y(lat)];
  return `M${ax} ${ay}Q${(ax + bx) / 2} ${Math.min(ay, by) - Math.abs(bx - ax) * 0.2} ${bx} ${by}`;
};

/**
 * Office locations on a dotted world. The map moves with the scroll: a glow slides behind it,
 * it tips up flat as it arrives, and the pins drop onto it. All of it holds still for
 * visitors who ask for reduced motion.
 */
export function Locations() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const tilt = useTransform(scrollYProgress, [0, 0.5], [32, 0]);
  const nearY = useTransform(scrollYProgress, [0, 0.5], [60, 0]);
  const glowX = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);

  return (
    <section ref={ref} aria-labelledby="offices-title" className="relative isolate overflow-hidden bg-coal py-16 text-white lg:py-24">
      <h2 id="offices-title" className="sr-only">Our locations</h2>

      <motion.div aria-hidden style={reduce ? undefined : { x: glowX }} className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_50%_55%,rgb(0_180_216/0.16),transparent_100%)]" />

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 [perspective:1200px]">
        <motion.div aria-hidden style={reduce ? undefined : { rotateX: tilt, y: nearY }} className="relative origin-bottom" >
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible [&>path:first-child]:[mask-image:linear-gradient(90deg,transparent,#000_7%,#000_96%,transparent)]">
            <path d={DOTS} fill="none" stroke="var(--color-brand-100)" strokeOpacity="0.62" strokeWidth="0.48" strokeLinecap="round" />
            {REST.map((p, i) => (
              <motion.path
                key={p.name}
                d={arc(p.lat, p.lon)}
                fill="none"
                stroke="var(--color-brand)"
                strokeWidth={active === p.name ? 0.6 : 0.25}
                strokeOpacity={active === p.name ? 1 : 0.55}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: [0.77, 0, 0.175, 1] }}
              />
            ))}
          </svg>

          {PLACES.map((p, i) => (
            <div key={p.name} className="absolute" style={{ left: `${(x(p.lon) / W) * 100}%`, top: `${(y(p.lat) / H) * 100}%`, zIndex: active === p.name ? 20 : 10 }}>
              <motion.div
                initial={reduce ? false : { opacity: 0, transform: "translateY(-28px)" }}
                whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                viewport={{ once: true }}
                transition={{ type: "spring", duration: 0.6, bounce: 0.25, delay: 0.15 + i * 0.08 }}
                onPointerEnter={() => setActive(p.name)}
                onPointerLeave={() => setActive(null)}
              >
                <svg viewBox="0 0 24 32" className={cn("absolute bottom-0 left-0 w-2.5 origin-bottom -translate-x-1/2 drop-shadow-[0_6px_10px_rgb(0_180_216/0.55)] transition-transform duration-200 ease-out lg:w-5", active === p.name && "scale-125")}>
                  <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20 12 32 12 32s12-12 12-20.300C24 5.2 18.600 0 12 0Z" fill="var(--color-brand)" />
                  <circle cx="12" cy="11.500" r="4.500" fill="white" />
                </svg>
                {p.leader && (
                  <svg className="pointer-events-none absolute left-0 top-0 hidden size-px overflow-visible lg:block">
                    <path d={p.side === "top" ? `M0 -26V${p.label[1]}` : `M0 0L${p.label[0]} ${p.label[1]}`} stroke="var(--color-brand-300)" strokeWidth="1.5" />
                  </svg>
                )}
                <span
                  style={{ left: p.label[0], top: p.label[1] }}
                  className={cn(
                    "absolute hidden whitespace-nowrap rounded-[8px] border px-3 py-1.5 text-[13px] font-semibold backdrop-blur-md transition-colors duration-200 lg:block xl:text-[14px]",
                    p.side === "left" && "-translate-x-full -translate-y-1/2",
                    p.side === "right" && "-translate-y-1/2",
                    p.side === "top" && "-translate-x-1/2 -translate-y-full",
                    active === p.name ? "border-brand bg-brand text-ink" : "border-brand-300/30 bg-abyss/85 text-white",
                  )}
                >
                  {p.name}
                </span>
              </motion.div>
            </div>
          ))}
        </motion.div>

        {/* the names as text: shown under the map on small screens, read aloud on large ones */}
        <ul className="mt-8 grid gap-x-6 sm:grid-cols-2 lg:sr-only">
          {PLACES.map((p) => (
            <li key={p.name} className="flex items-center gap-3 border-t border-white/10 py-3 text-[15px] font-medium">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-brand" />
              {p.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
