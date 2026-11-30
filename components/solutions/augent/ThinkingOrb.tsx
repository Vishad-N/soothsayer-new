"use client";

import { useAnimationFrame } from "framer-motion";
import { useCallback, useEffect, useId, useRef } from "react";

/**
 * A "thinking" orb: a sphere of connected points that turns in 3D while ripples cross its
 * surface, inside a glass body with a soft inner light. Plain SVG; each frame rewrites four
 * path strings through refs, so React never re-renders.
 *
 * Geometry is drawn only in the browser (server and client trigonometry can round
 * differently), and a still frame is what reduced-motion visitors see.
 */
type V = [number, number, number];

const COUNT = 130;
/* points spread evenly over a sphere (Fibonacci lattice) */
const POINTS: V[] = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
/* each point is wired to its near neighbours */
const LINKS: [number, number][] = [];
for (let i = 0; i < COUNT; i++) {
  for (let j = i + 1; j < COUNT; j++) {
    const d = Math.hypot(POINTS[i][0] - POINTS[j][0], POINTS[i][1] - POINTS[j][1], POINTS[i][2] - POINTS[j][2]);
    if (d < 0.37) LINKS.push([i, j]);
  }
}

const n = (v: number) => v.toFixed(1);
const dot = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0`;

export function ThinkingOrb({ cx, cy, r, play, energy = 1 }: {
  cx: number; cy: number; r: number; play: boolean;
  /** 1 is calm; higher turns and ripples harder, for "deciding" moments. */
  energy?: number;
}) {
  const id = useId().replace(/:/g, "");
  const refs = useRef<(SVGPathElement | null)[]>([]);
  const phase = useRef({ spin: 0.6, wave: 0, level: 1 });

  const draw = useCallback(() => {
    const { spin, wave, level } = phase.current;
    const ct = Math.cos(0.42), st = Math.sin(0.42);
    const cs = Math.cos(spin), ss = Math.sin(spin);
    const screen = POINTS.map(([x, y, z]) => {
      // two travelling waves make the surface "think"
      const swell = 1 + 0.085 * level * Math.sin(3.2 * y + wave * 2.1) * Math.cos(2.4 * x - wave * 1.4);
      const x1 = x * cs + z * ss;
      const z1 = -x * ss + z * cs;
      const y2 = y * ct - z1 * st;
      const z2 = y * st + z1 * ct;
      return [cx + x1 * r * swell, cy + y2 * r * swell, z2] as V;
    });
    let back = "", front = "", bright = "", wires = "";
    screen.forEach(([x, y, z], i) => {
      const hot = Math.sin(wave * 3 + i * 1.7) > 0.93;
      if (hot && z > -0.2) bright += dot(x, y, r * 0.032);
      else if (z < 0) back += dot(x, y, r * (0.008 + 0.006 * (1 + z)));
      else front += dot(x, y, r * (0.012 + 0.011 * z));
    });
    for (const [a, b] of LINKS) {
      if (screen[a][2] + screen[b][2] > 0.1) wires += `M${n(screen[a][0])} ${n(screen[a][1])}L${n(screen[b][0])} ${n(screen[b][1])}`;
    }
    [wires, back, front, bright].forEach((d, i) => refs.current[i]?.setAttribute("d", d));
  }, [cx, cy, r]);

  useEffect(() => { draw(); }, [draw]);

  useAnimationFrame((_, delta) => {
    if (!play) return;
    const dt = Math.min(delta, 50) / 1000;
    const p = phase.current;
    p.level += (energy - p.level) * Math.min(1, dt * 3); // ease between calm and busy
    p.spin += dt * 0.34 * p.level;
    p.wave += dt * (0.6 + 0.7 * p.level);
    draw();
  });

  const set = (i: number) => (el: SVGPathElement | null) => { refs.current[i] = el; };

  return (
    <g>
      <defs>
        <radialGradient id={`${id}-aura`}>
          <stop offset="0.45" stopColor="#00b4d8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#00b4d8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-body`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#1d8ba6" />
          <stop offset="0.55" stopColor="#0a4557" />
          <stop offset="1" stopColor="#041b24" />
        </radialGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0" stopColor="#d9f5fb" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#6fdcf0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#6fdcf0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-mint`}>
          <stop offset="0" stopColor="#7ff0c4" stopOpacity="0.7" />
          <stop offset="1" stopColor="#7ff0c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9f5fb" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#6fdcf0" stopOpacity="0.15" />
          <stop offset="1" stopColor="#7ff0c4" stopOpacity="0.75" />
        </linearGradient>
        <clipPath id={`${id}-clip`}><circle cx={cx} cy={cy} r={r * 1.04} /></clipPath>
      </defs>

      <circle cx={cx} cy={cy} r={r * 1.75} fill={`url(#${id}-aura)`} />
      <circle cx={cx} cy={cy} r={r * 1.08} fill={`url(#${id}-body)`} />

      {/* inner light: three soft clouds circling at different speeds */}
      <g clipPath={`url(#${id}-clip)`}>
        {[[0.42, 0.72, 9, `${id}-core`], [0.5, 0.6, 14, `${id}-mint`], [0.34, 0.5, 11, `${id}-core`]].map(([off, size, dur, fill], i) => (
          <g key={i} className={play ? "animate-orb-cloud" : undefined} style={{ transformOrigin: `${cx}px ${cy}px`, animationDuration: `${dur}s`, animationDirection: i % 2 ? "reverse" : "normal", rotate: `${i * 120}deg` }}>
            <circle cx={cx + r * (off as number)} cy={cy} r={r * (size as number)} fill={`url(#${fill})`} opacity={i === 1 ? 0.8 : 0.65} />
          </g>
        ))}
        <circle cx={cx} cy={cy} r={r * 0.42} fill={`url(#${id}-core)`} className={play ? "animate-glow" : undefined} />
      </g>

      <path ref={set(0)} fill="none" stroke="#8fe8f8" strokeOpacity="0.3" strokeWidth={r * 0.0075} />
      <path ref={set(1)} fill="#6fdcf0" fillOpacity="0.45" />
      <path ref={set(2)} fill="#d9f5fb" fillOpacity="0.95" />
      <path ref={set(3)} fill="#ffffff" />

      <circle cx={cx} cy={cy} r={r * 1.08} fill="none" stroke={`url(#${id}-rim)`} strokeWidth={r * 0.022} />
      <ellipse cx={cx - r * 0.38} cy={cy - r * 0.62} rx={r * 0.4} ry={r * 0.17} fill="#fff" opacity="0.16" transform={`rotate(-28 ${cx - r * 0.38} ${cy - r * 0.62})`} />
    </g>
  );
}
