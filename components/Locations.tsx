"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { LAND } from "./foundation/land";

const W = 360;
const H = 142;
/* flat map in degrees: x runs east from 180°W, y runs south from 84°N */
const x = (lon: number) => lon + 180;
const y = (lat: number) => 84 - lat;

const DOTS = LAND.map(([lat, lon]) => [(lat * 180) / Math.PI, (lon * 180) / Math.PI])
  .filter(([lat]) => lat > -58)
  .map(([lat, lon]) => `M${x(lon).toFixed(1)} ${y(lat).toFixed(1)}h0`)
  .join("");

/* Pins are spread apart where cities sit too close to label, so the map is schematic.
   `side` is where the name sits beside its pin. The first entry is the headquarters. */
const PLACES = [
  { name: "Detroit, Michigan (HQ)", lat: 45, lon: -83, side: "right" },
  { name: "Toronto & Windsor, Canada", lat: 51, lon: -98, side: "left" },
  { name: "Columbus, Ohio", lat: 33, lon: -93, side: "left" },
  { name: "UAE", lat: 35, lon: 48, side: "left" },
  { name: "Bahrain", lat: 28, lon: 62, side: "right" },
  { name: "Saudi Arabia & Bahrain", lat: 16, lon: 45, side: "left" },
  { name: "Hyderabad, India", lat: 13, lon: 79, side: "right" },
];
const [HQ, ...REST] = PLACES;

/** A route from headquarters, bowed towards the pole. */
const arc = (lat: number, lon: number) => {
  const [ax, ay, bx, by] = [x(HQ.lon), y(HQ.lat), x(lon), y(lat)];
  return `M${ax} ${ay}Q${(ax + bx) / 2} ${Math.min(ay, by) - Math.abs(bx - ax) * 0.2} ${bx} ${by}`;
};

/**
 * Office locations on a dotted world. Three depths move with the scroll: a faint far map drifts,
 * the near map tips up flat as it arrives, and the pins drop onto it. All of it holds still for
 * visitors who ask for reduced motion.
 */
export function Locations() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const farY = useTransform(scrollYProgress, [0, 1], [-70, 70]);
  const tilt = useTransform(scrollYProgress, [0, 0.5], [32, 0]);
  const nearY = useTransform(scrollYProgress, [0, 0.5], [60, 0]);
  const glowX = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);

  return (
    <section ref={ref} aria-labelledby="offices-title" className="relative isolate overflow-hidden bg-coal py-16 text-white lg:py-24">
      <h2 id="offices-title" className="sr-only">Our locations</h2>

      <motion.div aria-hidden style={reduce ? undefined : { x: glowX }} className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_50%_55%,rgb(0_180_216/0.16),transparent_100%)]" />
      <motion.svg aria-hidden viewBox={`0 0 ${W} ${H}`} style={reduce ? undefined : { y: farY }} className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[170%] -translate-x-1/2 -translate-y-1/2 opacity-[0.08]">
        <path d={DOTS} fill="none" stroke="var(--color-brand-300)" strokeWidth="0.8" strokeLinecap="round" />
      </motion.svg>

      <div className="container-page [perspective:1200px]">
        <motion.div aria-hidden style={reduce ? undefined : { rotateX: tilt, y: nearY }} className="relative origin-bottom" >
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible">
            <path d={DOTS} fill="none" stroke="var(--color-brand-100)" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            {REST.map((p, i) => (
              <motion.path
                key={p.name}
                d={arc(p.lat, p.lon)}
                fill="none"
                stroke="var(--color-brand)"
                strokeWidth={active === p.name ? 1 : 0.4}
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
                <svg viewBox="0 0 24 32" className={cn("absolute bottom-0 left-0 w-3.5 origin-bottom -translate-x-1/2 drop-shadow-[0_6px_10px_rgb(0_180_216/0.55)] transition-transform duration-200 ease-out lg:w-7", active === p.name && "scale-125")}>
                  <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20 12 32 12 32s12-12 12-20.300C24 5.2 18.600 0 12 0Z" fill="var(--color-brand)" />
                  <circle cx="12" cy="11.500" r="4.500" fill="white" />
                </svg>
                <span
                  className={cn(
                    "absolute bottom-3 hidden whitespace-nowrap rounded-[8px] border px-3 py-1.5 text-[13px] font-semibold backdrop-blur-md transition-colors duration-200 lg:block xl:text-[14px]",
                    p.side === "left" ? "right-5" : "left-5",
                    active === p.name ? "border-brand bg-brand text-ink" : "border-brand-300/30 bg-abyss/80 text-white",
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
