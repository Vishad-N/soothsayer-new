"use client";

import { motion } from "framer-motion";
import { AMBER, BR, CY, PALE, loop, originCenter } from "../kit";

/** One breath of the hero: the prism rises and the wires and beams follow it on the same clock. */
export const BREATH = 5;
export const LIFT = -9;
const SWAY = { duration: BREATH, repeat: Infinity, ease: "easeInOut" } as const;

type Pt = [number, number];

/**
 * A living cable from `a` to `b`: it sways, carries a stream of small data beads and one bright
 * pulse. The end at `b` is plugged into the prism, so it rises and falls with it.
 */
export function Wire({ a, b, i, play, color = CY }: { a: Pt; b: Pt; i: number; play: boolean; color?: string }) {
  const mid = (a[0] + b[0]) / 2;
  const d = (s: number, lift: number) =>
    `M${a[0]} ${a[1]}C${mid} ${a[1] + s} ${mid - 20} ${b[1] + lift - s} ${b[0]} ${b[1] + lift}`;
  const s = (i % 2 ? -1 : 1) * (16 + (i % 3) * 7);
  const shape = play ? [d(0, 0), d(s, LIFT), d(0, 0), d(-s, LIFT / 2), d(0, 0)] : d(0, 0);
  const sway = { ...SWAY, duration: BREATH * 2 };
  const run = (duration: number, delay = 0) => ({ d: sway, strokeDashoffset: { duration, delay, repeat: Infinity, ease: "linear" as const } });
  return (
    <g fill="none" strokeLinecap="round">
      <motion.path initial={false} animate={{ d: shape }} transition={sway} stroke={color} strokeOpacity="0.28" strokeWidth="1.6" />
      <motion.path stroke={color} strokeOpacity="0.75" strokeWidth="3" strokeDasharray="1 15" initial={{ d: d(0, 0), strokeDashoffset: 0 }}
        animate={{ d: shape, strokeDashoffset: play ? -64 : 0 }} transition={play ? run(1.6) : { duration: 0 }} />
      {play && (
        <>
          <motion.path stroke={color} strokeOpacity="0.3" strokeWidth="9" pathLength={1} strokeDasharray="0.14 1" initial={{ d: d(0, 0), strokeDashoffset: 0.14 }}
            animate={{ d: shape, strokeDashoffset: -1 }} transition={run(2, i * 0.33)} />
          <motion.path stroke="#fff" strokeWidth="3" pathLength={1} strokeDasharray="0.07 1" initial={{ d: d(0, 0), strokeDashoffset: 0.07 }}
            animate={{ d: shape, strokeDashoffset: -1.07 }} transition={run(2, i * 0.33)} />
        </>
      )}
    </g>
  );
}

/** A verdict beam: its narrow end leaves the prism and follows it; light pulses run down its middle. */
export function Beam({ from, to, i, play, color, fill }: { from: Pt; to: Pt; i: number; play: boolean; color: string; fill: string }) {
  const [x, y] = from;
  const [tx, ty] = to;
  const cone = (l: number, w: number) => `M${x} ${y + l - 6}L${tx} ${ty - w}L${tx} ${ty + w}L${x} ${y + l + 8}Z`;
  const ray = (l: number) => `M${x} ${y + l}L${tx} ${ty}`;
  const rays = play ? [ray(0), ray(LIFT), ray(0)] : ray(0);
  return (
    <g>
      <motion.path fill={fill} initial={{ d: cone(0, 30), opacity: 0.7 }} animate={{ d: play ? [cone(0, 24), cone(LIFT, 34), cone(0, 24)] : cone(0, 30), opacity: play ? [0.6, 1, 0.6] : 0.7 }}
        transition={play ? { ...SWAY, delay: i * 0.25 } : { duration: 0 }} />
      {[["#fff", 2.4, "0.09 1", 0], [color, 6, "0.04 1", 0.7]].map(([stroke, width, dash, wait]) => (
        <motion.path key={stroke as string} fill="none" stroke={stroke as string} strokeWidth={width as number} strokeLinecap="round" pathLength={1} strokeDasharray={dash as string}
          initial={{ d: ray(0), strokeDashoffset: 0.1 }} animate={{ d: rays, strokeDashoffset: play ? -1.1 : -0.55 }}
          transition={play ? { d: SWAY, strokeDashoffset: { duration: 1.4, delay: i * 0.3 + (wait as number), repeat: Infinity, ease: "linear" } } : { duration: 0 }} />
      ))}
    </g>
  );
}

/**
 * The investigating agent: a hovering robot that reads left (signals) then right (verdicts),
 * blinks, broadcasts from its antenna and sweeps a scan light over the prism.
 */
export function Agent({ x, y, play, lit }: { x: number; y: number; play: boolean; lit: boolean }) {
  const look = { duration: BREATH, repeat: Infinity, ease: "easeInOut" as const, times: [0, 0.15, 0.4, 0.6, 0.85, 1] };
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id="pr-shell" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#f4feff" /><stop offset="0.55" stopColor="#9fdfee" /><stop offset="1" stopColor="#3a9db5" /></linearGradient>
        <linearGradient id="pr-visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d3f4e" /><stop offset="1" stopColor="#020d12" /></linearGradient>
        <linearGradient id="pr-scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={CY} stopOpacity="0.6" /><stop offset="1" stopColor={CY} stopOpacity="0" /></linearGradient>
      </defs>
      <motion.g {...loop(play, { y: [0, -6, 0] }, { y: 0 }, { duration: BREATH / 2 })}>
        {/* scan light, hinged under the chin */}
        <g transform="translate(0 40)">
          <motion.path d="M-5 0L5 0L34 62L-34 62Z" fill="url(#pr-scan)" style={{ transformBox: "fill-box", transformOrigin: "top" }}
            {...loop(play, { rotate: [-16, 16, -16], opacity: [0.5, 1, 0.5] }, { rotate: 0, opacity: 0.55 }, { duration: BREATH })} />
        </g>
        {/* antenna and its broadcast */}
        <path d="M0 -30V-42" stroke={PALE} strokeWidth="3" strokeLinecap="round" />
        <motion.circle cy="-46" r="5" fill={AMBER} {...loop(play, { opacity: [1, 0.35, 1] }, { opacity: 1 }, { duration: 1.2 })} />
        {play && [0, 0.7].map((delay) => (
          <motion.circle key={delay} cy="-46" r="6" fill="none" stroke={AMBER} strokeWidth="1.5" style={originCenter}
            animate={{ scale: [1, 2.6], opacity: [0.8, 0] }} transition={{ duration: 1.4, delay, repeat: Infinity, ease: "easeOut" }} />
        ))}
        {/* ear pods */}
        {[-1, 1].map((side) => (
          <g key={side}>
            <rect x={side * 40 - 6} y="-13" width="12" height="28" rx="6" fill="#17667c" stroke={CY} />
            <motion.circle cx={side * 40} cy="1" r="2.8" fill={PALE} {...loop(play, { opacity: [0.2, 1, 0.2] }, { opacity: 1 }, { duration: 1.6, delay: side > 0 ? 0.8 : 0 })} />
          </g>
        ))}
        {/* head and visor */}
        <rect x="-35" y="-31" width="70" height="60" rx="22" fill="url(#pr-shell)" stroke={lit ? "#fff" : CY} strokeWidth={lit ? 2.6 : 1.4} />
        <rect x="-27" y="-21" width="54" height="34" rx="14" fill="url(#pr-visor)" stroke={BR} />
        <path d="M-20 -17C-10 -20 8 -20 18 -17" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <motion.g initial={{ x: 0 }} animate={{ x: play ? [0, -7, -7, 7, 7, 0] : 0 }} transition={play ? look : { duration: 0 }}>
          {[-10, 10].map((cx) => (
            <motion.ellipse key={cx} cx={cx} cy="-5" rx="4.6" ry="6" fill={CY} style={originCenter}
              {...loop(play, { scaleY: [1, 1, 0.1, 1, 1] }, { scaleY: 1 }, { duration: 3.4, times: [0, 0.46, 0.5, 0.54, 1] })} />
          ))}
        </motion.g>
        {/* voice bars */}
        {[-8, -4, 0, 4, 8].map((bx, k) => (
          <motion.rect key={bx} x={bx - 1.2} y="3" width="2.4" height="6" rx="1.2" fill={PALE} style={originCenter}
            {...loop(play, { scaleY: [0.3, 1.2, 0.5, 1, 0.3] }, { scaleY: 0.6 }, { duration: 1.1, delay: k * 0.09 })} />
        ))}
        <path d="M-15 32H15L9 40H-9Z" fill="#17667c" stroke={CY} strokeLinejoin="round" />
      </motion.g>
    </g>
  );
}
