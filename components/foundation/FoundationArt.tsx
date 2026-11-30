"use client";

import { motion, useAnimationFrame } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { EASE, useCycle, useStage } from "../solutions/kit";
import { LAND } from "./land";

/**
 * Hero art for the Foundation page: a dotted Earth that slowly turns, with a beacon on Livonia,
 * Michigan, where the Foundation is based, and the three causes it supports around it. The causes
 * take turns: the active card lifts and the globe's rim takes its colour.
 *
 * The globe is an orthographic projection written straight into SVG paths through refs. It swings
 * rather than spins, so home stays in view.
 */
const CX = 300;
const CY = 300;
const R = 196;
const RAD = Math.PI / 180;
const VIEW_LAT = 18 * RAD;
const HOME = { lat: 42.37 * RAD, lon: -83.35 * RAD };
/* the globe swings this far either side of its middle longitude */
const MID_LON = -52;
const SWING = 48;

const COLORS = ["#ecd28c", "#6fdcf0", "#7ff0c4"];
/* where each cause card sits from the sm breakpoint up */
const SEATS = ["sm:left-[-5%] sm:top-[3%]", "sm:right-[-4%] sm:top-[43%]", "sm:left-[3%] sm:bottom-[7%]"];

const n = (v: number) => v.toFixed(1);

function project(lat: number, lon: number, lon0: number) {
  const d = lon - lon0;
  const c = Math.cos(lat);
  const z = Math.sin(VIEW_LAT) * Math.sin(lat) + Math.cos(VIEW_LAT) * c * Math.cos(d);
  return {
    x: CX + R * c * Math.sin(d),
    y: CY - R * (Math.cos(VIEW_LAT) * Math.sin(lat) - Math.sin(VIEW_LAT) * c * Math.cos(d)),
    z,
  };
}

/* graticule: meridians every 30 degrees, parallels every 30 degrees */
const LINES: [number, number][][] = [
  ...Array.from({ length: 12 }, (_, i) => Array.from({ length: 33 }, (_, k) => [(-80 + k * 5) * RAD, (i * 30 - 180) * RAD] as [number, number])),
  ...[-60, -30, 0, 30, 60].map((lat) => Array.from({ length: 73 }, (_, k) => [lat * RAD, (k * 5 - 180) * RAD] as [number, number])),
];

/* the orbit ring, split so that half passes behind the globe and half in front */
const ORBIT_BACK = "M28 300A272 92 0 0 1 572 300";
const ORBIT_FRONT = "M572 300A272 92 0 0 1 28 300";

export function FoundationArt({ causes, className }: { causes: { title: string; icon: React.ReactNode }[]; className?: string }) {
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.2);
  const { active, setActive, hold } = useCycle(causes.length, running, 3200);
  const grid = useRef<SVGPathElement>(null);
  const dots = useRef<(SVGPathElement | null)[]>([]);
  const home = useRef<SVGGElement>(null);
  const clock = useRef(0);

  const draw = useCallback(() => {
    // start with Michigan close to the middle, then drift east and back
    const lon0 = (MID_LON - SWING * 0.6 * Math.cos(clock.current * 0.2)) * RAD;

    // three depth bands: dots shrink and fade towards the rim
    const bands = ["", "", ""];
    for (const [lat, lon] of LAND) {
      const p = project(lat, lon, lon0);
      if (p.z <= 0.04) continue;
      bands[p.z > 0.72 ? 2 : p.z > 0.4 ? 1 : 0] += `M${n(p.x)} ${n(p.y)}h0`;
    }
    bands.forEach((d, i) => dots.current[i]?.setAttribute("d", d));

    let lines = "";
    for (const line of LINES) {
      let pen = false;
      for (const [lat, lon] of line) {
        const p = project(lat, lon, lon0);
        if (p.z <= 0) { pen = false; continue; }
        lines += `${pen ? "L" : "M"}${n(p.x)} ${n(p.y)}`;
        pen = true;
      }
    }
    grid.current?.setAttribute("d", lines);

    const h = project(HOME.lat, HOME.lon, lon0);
    home.current?.setAttribute("transform", `translate(${n(h.x)} ${n(h.y)})`);
    if (home.current) home.current.style.opacity = h.z > 0.12 ? "1" : "0";
  }, []);

  // geometry is drawn in the browser only; this is also the still frame for reduced motion
  useEffect(() => { draw(); }, [draw]);
  useAnimationFrame((_, delta) => {
    if (!running) return;
    clock.current += Math.min(delta, 50) / 1000;
    draw();
  });

  const glide = { duration: 0.6, ease: EASE };

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={seen ? { opacity: 1, scale: 1 } : undefined} transition={reduce ? { duration: 0 } : { duration: 1, ease: EASE }}>
        <svg viewBox="0 0 600 600" className="h-auto w-full overflow-visible" role="img" aria-label="A turning globe with a light on Livonia, Michigan, where the Foundation is based">
          <defs>
            <radialGradient id="fd-air">
              <stop offset="0.62" stopColor="#00b4d8" stopOpacity="0.55" />
              <stop offset="0.72" stopColor="#00b4d8" stopOpacity="0.18" />
              <stop offset="1" stopColor="#00b4d8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="fd-sea" cx="0.34" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#17718a" />
              <stop offset="0.5" stopColor="#0a4253" />
              <stop offset="1" stopColor="#031820" />
            </radialGradient>
            <radialGradient id="fd-shade" cx="0.36" cy="0.32" r="0.72">
              <stop offset="0.62" stopColor="#020d12" stopOpacity="0" />
              <stop offset="1" stopColor="#020d12" stopOpacity="0.62" />
            </radialGradient>
            <linearGradient id="fd-orbit" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#6fdcf0" stopOpacity="0.15" />
              <stop offset="0.5" stopColor="#d9f5fb" stopOpacity="0.8" />
              <stop offset="1" stopColor="#6fdcf0" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          <circle cx={CX} cy={CY} r={R * 1.46} fill="url(#fd-air)" />
          <circle cx={CX} cy={CY} r="288" fill="none" stroke="#6fdcf0" strokeOpacity="0.14" strokeDasharray="2 10" />
          <path d={ORBIT_BACK} transform={`rotate(-18 ${CX} ${CY})`} fill="none" stroke="#6fdcf0" strokeOpacity="0.28" strokeWidth="1.4" />

          <circle cx={CX} cy={CY} r={R} fill="url(#fd-sea)" />
          <path ref={grid} fill="none" stroke="#9beefb" strokeOpacity="0.13" />
          {[[2.4, 0.35], [3.4, 0.62], [4.4, 0.95]].map(([w, o], i) => (
            <path key={w} ref={(el) => { dots.current[i] = el; }} fill="none" stroke="#a6f1ff" strokeOpacity={o} strokeWidth={w} strokeLinecap="round" />
          ))}
          <circle cx={CX} cy={CY} r={R} fill="url(#fd-shade)" />
          <motion.circle cx={CX} cy={CY} r={R} fill="none" strokeWidth="2.5" initial={false} animate={{ stroke: COLORS[active] }} transition={{ duration: 0.6 }} />

          {/* home */}
          <g ref={home} style={{ opacity: 0, transition: "opacity 300ms" }}>
            {[0, 1].map((i) => (
              <circle key={i} r="9" fill="none" stroke="#ffffff" strokeWidth="1.8" className="fd-ping" style={{ animationDelay: `${i * 1.2}s` }} />
            ))}
            <circle r="11" fill="#ffffff" opacity="0.22" />
            <circle r="5" fill="#ffffff" />
            <path d="M0 -8V-40" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.4" />
            <g transform="translate(0 -55)">
              <rect x="-76" y="-15" width="152" height="30" rx="15" fill="#ffffff" />
              <text textAnchor="middle" y="5" fontSize="14" fontWeight="600" fill="#0c2631" fontFamily="var(--font-sans)">Livonia, Michigan</text>
            </g>
          </g>

          <path d={ORBIT_FRONT} transform={`rotate(-18 ${CX} ${CY})`} fill="none" stroke="url(#fd-orbit)" strokeWidth="1.8" />
          {running && (
            <g transform={`rotate(-18 ${CX} ${CY})`}>
              <circle r="9" fill={COLORS[active]} opacity="0.3"><animateMotion dur="14s" repeatCount="indefinite" path="M28 300a272 92 0 1 0 544 0a272 92 0 1 0 -544 0" /></circle>
              <circle r="4" fill="#ffffff"><animateMotion dur="14s" repeatCount="indefinite" path="M28 300a272 92 0 1 0 544 0a272 92 0 1 0 -544 0" /></circle>
            </g>
          )}
        </svg>
      </motion.div>

      {/* the three causes: cards around the globe, a plain list under it on phones */}
      <ul {...hold} className="mt-2 grid gap-2.5 sm:mt-0 sm:contents">
        {causes.map((c, i) => {
          const on = i === active;
          return (
            <motion.li key={c.title} className={cn("sm:absolute", SEATS[i])} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              initial={{ opacity: 0, y: 18 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={reduce ? { duration: 0 } : { ...glide, delay: 0.5 + i * 0.14 }}>
              <motion.div initial={false} animate={{ scale: on ? 1.06 : 1, y: on ? -4 : 0 }} transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.55, bounce: 0.25 }}
                className={cn("flex items-center gap-3 rounded-[16px] border py-3 pl-3 pr-5 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
                  on ? "border-transparent bg-white text-ink shadow-[0_24px_44px_-18px_rgb(0_0_0/0.65)]" : "border-white/15 bg-[#0a2a35]/80 text-white shadow-[0_18px_32px_-20px_rgb(0_0_0/0.7)]")}>
                <span className="grid size-11 shrink-0 place-items-center rounded-[12px] transition-colors duration-300" style={{ background: on ? "#0c2631" : `${COLORS[i]}22`, color: COLORS[i] }}>
                  <svg aria-hidden viewBox="-16 -16 32 32" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{c.icon}</svg>
                </span>
                <span className="text-[15px] font-semibold leading-snug sm:max-w-[132px]">{c.title}</span>
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
