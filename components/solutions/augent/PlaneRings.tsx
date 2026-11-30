"use client";

import { useAnimationFrame } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { Ico } from "../kit";
import { ThinkingOrb } from "./ThinkingOrb";

/**
 * The three planes as a gyroscope: three rings around one core, each turning on its own axis,
 * never touching. The plane being read swings round to face the visitor, names its parts and
 * thickens; the other two fall back. Kept apart on purpose, made literal.
 *
 * True 3D projection written straight to the SVG through refs; React renders it once.
 */
const CX = 340;
const CY = 300;

const RINGS = [
  { r: 150, color: "#6fdcf0", parts: [["spark", "Hybrid search"], ["model", "Reasoning"], ["prompt", "Generation"], ["agent", "Agents and tools"]], rest: { tilt: 1.22, yaw: 0.5, drift: 0.34 } },
  { r: 193, color: "#7ff0c4", parts: [["audit", "Validation"], ["filter", "Policy rules"], ["shield", "Groundedness checks"], ["human", "Human review"]], rest: { tilt: 1.3, yaw: -0.85, drift: -0.26 } },
  { r: 236, color: "#ecd28c", parts: [["identity", "Identity"], ["lock", "Security"], ["eye", "Observability"], ["swap", "Lifecycle"]], rest: { tilt: 1.36, yaw: 2.05, drift: 0.19 } },
] as const;

/* where the four parts sit when their ring faces the visitor: top, right, bottom, left */
const SEATS = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
const FACE = { tilt: 0.34, yaw: 0 };

type State = { tilt: number; yaw: number; roll: number; focus: number };
const n = (v: number) => v.toFixed(1);

/** A point at angle `a` on a ring of radius `r`: tilted about x, then swung about y. */
function project(r: number, a: number, s: State) {
  const x = Math.cos(a) * r;
  const flat = Math.sin(a) * r;
  const y = flat * Math.cos(s.tilt);
  const z0 = flat * Math.sin(s.tilt);
  const xx = x * Math.cos(s.yaw) + z0 * Math.sin(s.yaw);
  const z = -x * Math.sin(s.yaw) + z0 * Math.cos(s.yaw);
  const k = 900 / (900 - z); // gentle perspective
  return { x: CX + xx * k, y: CY + y * k, z, k };
}

export function PlaneRings({ active, play, onPick }: { active: number; play: boolean; onPick: (i: number) => void }) {
  const states = useRef<State[]>(RINGS.map((g, i) => ({ ...g.rest, roll: i * 1.3, focus: i === 0 ? 1 : 0 })));
  const backs = useRef<(SVGPathElement | null)[]>([]);
  const fronts = useRef<(SVGPathElement | null)[]>([]);
  const hits = useRef<(SVGPathElement | null)[]>([]);
  const nodes = useRef<(SVGGElement | null)[]>([]);
  const labels = useRef<(SVGGElement | null)[]>([]);
  const clock = useRef(0);

  /** Moves every ring a step towards its pose (k = 1 jumps there) and redraws. */
  const step = useCallback((k: number, dt: number) => {
    RINGS.forEach((ring, i) => {
      const s = states.current[i];
      const on = i === active;
      const target = on ? FACE : { tilt: ring.rest.tilt + Math.sin(clock.current * 0.5 + i * 2) * 0.1, yaw: ring.rest.yaw + clock.current * ring.rest.drift };
      s.focus += ((on ? 1 : 0) - s.focus) * k;
      s.tilt += (target.tilt - s.tilt) * k;
      // take the short way round, however far the ring has drifted
      const turn = Math.atan2(Math.sin(target.yaw - s.yaw), Math.cos(target.yaw - s.yaw));
      s.yaw += turn * k;
      if (on) s.roll += Math.atan2(Math.sin(-s.roll), Math.cos(-s.roll)) * k;
      else s.roll += dt * ring.rest.drift * 1.6;

      let back = "", front = "", all = "";
      let prev = project(ring.r, 0, s);
      for (let j = 1; j <= 90; j++) {
        const p = project(ring.r, (j / 90) * Math.PI * 2, s);
        const seg = `M${n(prev.x)} ${n(prev.y)}L${n(p.x)} ${n(p.y)}`;
        if (p.z + prev.z < 0) back += seg;
        else front += seg;
        all += j === 1 ? seg : `L${n(p.x)} ${n(p.y)}`;
        prev = p;
      }
      backs.current[i]?.setAttribute("d", back);
      fronts.current[i]?.setAttribute("d", front);
      hits.current[i]?.setAttribute("d", all);
      backs.current[i]?.setAttribute("stroke-width", n(1.4 + s.focus * 3.6));
      fronts.current[i]?.setAttribute("stroke-width", n(2 + s.focus * 5));
      backs.current[i]?.setAttribute("stroke-opacity", (0.18 + s.focus * 0.7).toFixed(2));
      fronts.current[i]?.setAttribute("stroke-opacity", (0.45 + s.focus * 0.55).toFixed(2));

      ring.parts.forEach((_, j) => {
        const el = nodes.current[i * 4 + j];
        if (!el) return;
        const p = project(ring.r, SEATS[j] + s.roll, s);
        el.setAttribute("transform", `translate(${n(p.x)} ${n(p.y)}) scale(${(p.k * (0.5 + 0.5 * s.focus)).toFixed(3)})`);
        el.style.opacity = String(s.focus > 0.5 ? 1 : p.z < 0 ? 0.28 : 0.6);
        labels.current[i * 4 + j]?.setAttribute("transform", el.getAttribute("transform") ?? "");
      });
    });
  }, [active]);

  // first paint, and the still pose for reduced motion
  useEffect(() => { if (!play) step(1, 0); }, [play, step]);
  useAnimationFrame((_, delta) => {
    if (!play) return;
    const dt = Math.min(delta, 50) / 1000;
    clock.current += dt;
    step(1 - Math.pow(0.0025, dt), dt);
  });

  return (
    <svg viewBox="0 0 680 600" className="mx-auto h-auto w-full max-w-[640px]" aria-hidden>
      <defs>
        <radialGradient id="pr-glow"><stop offset="0" stopColor="#00b4d8" stopOpacity="0.22" /><stop offset="1" stopColor="#00b4d8" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx={CX} cy={CY} r="290" fill="url(#pr-glow)" />
      {RINGS.map((g, i) => <path key={g.color} ref={(el) => { backs.current[i] = el; }} fill="none" stroke={g.color} strokeLinecap="round" />)}
      <ThinkingOrb cx={CX} cy={CY} r={66} play={play} />
      {RINGS.map((g, i) => <path key={g.color} ref={(el) => { fronts.current[i] = el; }} fill="none" stroke={g.color} strokeLinecap="round" />)}
      {/* wide invisible strokes make the rings easy to point at */}
      {RINGS.map((g, i) => (
        <path key={g.color} ref={(el) => { hits.current[i] = el; }} fill="none" stroke="transparent" strokeWidth="16" className="cursor-pointer"
          onClick={() => onPick(i)} onPointerEnter={(e) => e.pointerType === "mouse" && onPick(i)} />
      ))}
      {RINGS.map((g, i) =>
        g.parts.map(([icon, label], j) => {
          const on = i === active;
          return (
            <g key={label} ref={(el) => { nodes.current[i * 4 + j] = el; }}>
              <circle r="24" fill="#0a2a35" stroke={g.color} strokeWidth="2.200" />
              <g transform="translate(-14 -14)" color={on ? "#fff" : g.color}><svg width="28" height="28"><Ico name={icon} className="size-full" /></svg></g>
            </g>
          );
        }),
      )}
      {/* names sit on their own top layer so no other ring's icon can cover them */}
      {RINGS.map((g, i) =>
        g.parts.map(([, label], j) => (
          <g key={label} ref={(el) => { labels.current[i * 4 + j] = el; }} className="pointer-events-none">
            {/* above the top part, below the rest */}
            <text y={j === 0 ? -34 : 47} textAnchor="middle" fontSize="16" fontWeight="600" fill="#fff" fontFamily="var(--font-sans)" stroke="#0d2530" strokeWidth="5" paintOrder="stroke"
              className={cn("transition-opacity duration-300 max-sm:text-[23px]", i === active ? "opacity-100" : "opacity-0")}>{label}</text>
          </g>
        )),
      )}
    </svg>
  );
}
