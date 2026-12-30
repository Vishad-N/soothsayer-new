"use client";

import Image from "next/image";
import { createContext, useContext } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { CoverMotif, Webinar } from "@/data/webinars";
import { cn } from "@/lib/cn";

/**
 * The picture for a webinar: its own cover image where the old site had one, otherwise a designed
 * 16:9 cover. The covers each say something about their topic: a radar sweep for continuous
 * cyber defense, a layered control plane for architecting AI at scale, a climbing path for making
 * a transformation work, a brief turning into a built block, and an agent that clicks, calls and buys. Motion is transform / opacity only and is skipped for reduced-motion users.
 */
const BR = "#00b4d8";
const CY = "#6fdcf0";
const PALE = "#d9f5fb";
const DEEP = "#0b2f38";
const SMOOTH = [0.45, 0, 0.25, 1] as const;

/** Set where the cover is a small picture in a tool page and should not keep moving. */
const Still = createContext(false);

function useLoop() {
  const reduce = useReducedMotion();
  const still = useContext(Still);
  return (animate: Record<string, unknown>, transition: Record<string, unknown> = {}): object =>
    reduce || still ? {} : { animate, transition: { repeat: Infinity, ease: SMOOTH, ...transition } };
}

/** With no `label` the drawing is decorative. */
function Stage({ id, label, children }: { id: string; label?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 800 450" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`${id}-bg`} cx="62%" cy="45%" r="85%">
          <stop offset="0" stopColor="#0e4a58" /><stop offset="0.6" stopColor="#07262e" /><stop offset="1" stopColor="#04141a" />
        </radialGradient>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={BR} /><stop offset="1" stopColor={CY} /></linearGradient>
        <pattern id={`${id}-dots`} width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" opacity="0.14" /></pattern>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="800" height="450" fill={`url(#${id}-bg)`} />
      <rect width="800" height="450" fill={`url(#${id}-dots)`} />
      {children}
    </svg>
  );
}

function Radar() {
  const loop = useLoop();
  const blips: [number, number][] = [[470, 150], [560, 250], [330, 300], [610, 170]];
  return (
    <Stage id="cv-r" label="A radar sweep over a shield, for continuous cyber defense">
      {[60, 110, 160, 210].map((r) => <circle key={r} cx="400" cy="225" r={r} fill="none" stroke={CY} strokeOpacity="0.2" />)}
      <path d="M190 225H610M400 15V435" stroke={CY} strokeOpacity="0.14" />
      <motion.g {...loop({ rotate: 360 }, { duration: 7, ease: "linear" })}>
        <circle cx="400" cy="225" r="210" fill="none" stroke="none" />
        <path d="M400 225L610 225A210 210 0 0 0 549 76.500Z" fill="url(#cv-r-g)" opacity="0.28" />
        <path d="M400 225H610" stroke={CY} strokeWidth="2.5" />
      </motion.g>
      {blips.map(([x, y], i) => (
        <g key={i}>
          <motion.circle cx={x} cy={y} r="8" fill="#f5b942" initial={{ opacity: 0.3 }} {...loop({ scale: [0.6, 2.2], opacity: [0.7, 0] }, { duration: 2.4, delay: i * 0.9, ease: "easeOut" })} />
          <circle cx={x} cy={y} r="4.500" fill="#f5b942" />
        </g>
      ))}
      <path d="M400 190l32 11v22c0 20-14 34-32 41-18-7-32-21-32-41v-22z" fill={DEEP} stroke={CY} strokeWidth="3" filter="url(#cv-r-glow)" />
      <path d="M386 224l10 10 20-22" fill="none" stroke={CY} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Stage>
  );
}

function StackCover() {
  const loop = useLoop();
  const layers = [150, 215, 280];
  return (
    <Stage id="cv-s" label="Three layers of a control plane with signals rising through them, for architecting AI at scale">
      {layers.map((y, i) => (
        <g key={y}>
          <path d={`M400 ${y - 56}L610 ${y}L400 ${y + 56}L190 ${y}Z`} fill={DEEP} fillOpacity={0.55 + i * 0.12} stroke={CY} strokeOpacity={0.45 + i * 0.15} strokeWidth="2" />
          <path d={`M190 ${y}L400 ${y + 56}L610 ${y}`} fill="none" stroke={CY} strokeOpacity="0.25" />
          {[[320, y - 4], [400, y + 20], [480, y - 4], [400, y - 30]].map(([x, yy], k) => (
            <motion.circle key={k} cx={x} cy={yy} r="5" fill={i === 0 ? PALE : CY} initial={{ opacity: 0.4 }}
              {...loop({ opacity: [0.35, 1, 0.35], scale: [1, 1.5, 1] }, { duration: 2.6, delay: i * 0.5 + k * 0.3 })} />
          ))}
        </g>
      ))}
      {[340, 400, 460].map((x, i) => (
        <motion.circle key={x} cx={x} cy="330" r="5" fill={PALE} filter="url(#cv-s-glow)" initial={{ opacity: 0 }}
          {...loop({ y: [0, -230], opacity: [0, 1, 1, 0] }, { duration: 3.4, delay: i * 1.1, ease: "easeInOut" })} />
      ))}
      <path d="M340 330V120M400 360V80M460 330V120" stroke={CY} strokeOpacity="0.2" strokeDasharray="3 8" />
    </Stage>
  );
}

function Ascent() {
  const loop = useLoop();
  const path = "M90 360 C 190 360 210 300 290 290 S 390 230 450 200 S 560 120 700 90";
  const marks: [number, number][] = [[90, 360], [290, 290], [450, 200], [700, 90]];
  return (
    <Stage id="cv-a" label="A path climbing from a pilot to measurable value, for making AI transformation work">
      <path d={path} fill="none" stroke={CY} strokeOpacity="0.18" strokeWidth="14" strokeLinecap="round" />
      <motion.path d={path} fill="none" stroke="url(#cv-a-g)" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 1 }}
        {...loop({ pathLength: [0, 1, 1], opacity: [1, 1, 0.2] }, { duration: 6, times: [0, 0.7, 1] })} />
      {marks.map(([x, y], i) => (
        <g key={i}>
          <motion.circle cx={x} cy={y} r="22" fill="none" stroke={CY} strokeWidth="2" initial={{ opacity: 0.4 }}
            {...loop({ scale: [1, 1.5], opacity: [0.7, 0] }, { duration: 2, delay: 0.6 + i * 1, repeatDelay: 2, ease: "easeOut" })} />
          <circle cx={x} cy={y} r="14" fill={DEEP} stroke={BR} strokeWidth="2.5" />
          <circle cx={x} cy={y} r="5" fill={i === marks.length - 1 ? PALE : CY} />
        </g>
      ))}
      {[150, 330, 500, 640].map((x, i) => (
        <motion.rect key={x} x={x} y={400 - (i + 1) * 28} width="26" height={(i + 1) * 28} rx="5" fill={CY} fillOpacity={0.18 + i * 0.08}
          style={{ originX: 0.5, originY: 1 }} {...loop({ scaleY: [0, 1, 1, 0] }, { duration: 6, times: [i * 0.12, i * 0.12 + 0.15, 0.9, 1] })} />
      ))}
      <path d="M700 64V26l34 12-34 12" fill={PALE} stroke={PALE} strokeLinejoin="round" />
    </Stage>
  );
}

/** A point of the block's isometric grid: i runs down to the right, j down to the left, k up. */
const iso = (i: number, j: number, k: number) => `${600 + (i - j) * 60},${223 + (i + j) * 35 - k * 68}`;

function Cube({ i, j, k }: { i: number; j: number; k: number }) {
  const face = (...points: string[]) => points.join(" ");
  return (
    <g stroke={PALE} strokeWidth="3" strokeLinejoin="round">
      <polygon points={face(iso(i, j + 1, k), iso(i + 1, j + 1, k), iso(i + 1, j + 1, k + 1), iso(i, j + 1, k + 1))} fill="#0f7287" />
      <polygon points={face(iso(i + 1, j, k), iso(i + 1, j + 1, k), iso(i + 1, j + 1, k + 1), iso(i + 1, j, k + 1))} fill="#0b4c5c" />
      <polygon points={face(iso(i, j, k + 1), iso(i + 1, j, k + 1), iso(i + 1, j + 1, k + 1), iso(i, j + 1, k + 1))} fill={k ? CY : BR} />
    </g>
  );
}

function Brief() {
  const loop = useLoop();
  const rows = [200, 250, 300, 350];
  const flows = ["M322 200C400 200 410 180 482 180", "M322 250C400 250 410 215 482 215", "M322 300C400 300 410 250 482 250", "M322 350C400 350 410 285 482 285"];
  // back to front, floor first; the last one settles into place
  const cubes: [number, number, number][] = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1]];
  return (
    <Stage id="cv-b">
      {/* the brief */}
      <path d="M62 40H292L348 96V398a14 14 0 01-14 14H62a14 14 0 01-14-14V54a14 14 0 0114-14Z" fill="#0c4152" stroke={CY} strokeWidth="4" strokeLinejoin="round" />
      <path d="M292 40V82a14 14 0 0014 14h42Z" fill={CY} fillOpacity="0.55" />
      <path d="M48 130H348M48 180H348M48 230H348M48 280H348M48 330H348M48 380H348M98 40V412M198 40V412M298 96V412" stroke={CY} strokeOpacity="0.1" strokeWidth="2" />
      <rect x="76" y="68" width="170" height="24" rx="12" fill={PALE} />
      <rect x="76" y="108" width="236" height="15" rx="7.5" fill={CY} fillOpacity="0.8" />
      <rect x="76" y="137" width="190" height="15" rx="7.5" fill={CY} fillOpacity="0.5" />
      {rows.map((y, i) => (
        <g key={y}>
          <circle cx="92" cy={y} r="18" fill={BR} />
          <path d={`M83 ${y}l7 7 12-14`} fill="none" stroke="#04141a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="124" y={y - 8} width={[198, 170, 188, 150][i]} height="16" rx="8" fill={PALE} fillOpacity="0.75" />
        </g>
      ))}
      {/* its lines running into the build */}
      {flows.map((d, i) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} stroke={BR} strokeOpacity="0.55" strokeWidth="7" />
          <motion.path d={d} stroke={PALE} strokeWidth="7" filter="url(#cv-b-glow)" initial={{ pathLength: 0.2, pathOffset: 0.55, opacity: 0.9 }}
            {...loop({ pathOffset: [0, 0.8] }, { duration: 2.2, delay: i * 0.35, ease: "linear" })} />
        </g>
      ))}
      <ellipse cx="600" cy="372" rx="160" ry="38" fill={BR} opacity="0.28" filter="url(#cv-b-glow)" />
      {cubes.map(([i, j, k]) => <Cube key={`${i}${j}${k}`} i={i} j={j} k={k} />)}
      <motion.g initial={{ y: 0 }} {...loop({ y: [-34, 0, 0, -34] }, { duration: 5, times: [0, 0.25, 0.8, 1] })}>
        <Cube i={1} j={1} k={1} />
      </motion.g>
    </Stage>
  );
}

function Agent() {
  const loop = useLoop();
  // the second is slightly curved: a glow filter draws nothing on a line with no width
  const routes = ["M322 296C450 296 456 122 566 122", "M646 202C658 218 634 232 646 248"];
  return (
    <Stage id="cv-g">
      {/* click: a window with a button being pressed */}
      <rect x="40" y="56" width="420" height="338" rx="20" fill="#0c4152" stroke={CY} strokeWidth="4" />
      <path d="M40 108V76a20 20 0 0120-20h380a20 20 0 0120 20v32Z" fill={CY} fillOpacity="0.28" />
      {[70, 96, 122].map((x, i) => <circle key={x} cx={x} cy="82" r="9" fill={i === 0 ? PALE : CY} />)}
      <rect x="152" y="71" width="276" height="22" rx="11" fill="#04141a" fillOpacity="0.6" />
      <rect x="68" y="134" width="132" height="100" rx="12" fill={BR} fillOpacity="0.45" />
      <path d="M80 220l34-42 26 28 18-20 30 34Z" fill={PALE} fillOpacity="0.7" />
      <rect x="220" y="140" width="208" height="20" rx="10" fill={PALE} fillOpacity="0.85" />
      <rect x="220" y="174" width="176" height="15" rx="7.5" fill={CY} fillOpacity="0.55" />
      <rect x="220" y="202" width="192" height="15" rx="7.5" fill={CY} fillOpacity="0.4" />
      <rect x="140" y="262" width="182" height="68" rx="34" fill="url(#cv-g-g)" filter="url(#cv-g-glow)" />
      <rect x="180" y="289" width="102" height="14" rx="7" fill="#04141a" fillOpacity="0.75" />
      {[0, 0.5].map((delay) => (
        <motion.circle key={delay} cx="284" cy="308" r="30" fill="none" stroke={PALE} strokeWidth="4" initial={{ opacity: 0.35, scale: 1 }}
          {...loop({ scale: [0.4, 1.8], opacity: [0.9, 0] }, { duration: 1.6, delay, repeatDelay: 1, ease: "easeOut" })} />
      ))}
      <motion.path d="M284 308l88 34-37 12 25 34-22 16-25-35-24 29Z" fill="#fff" stroke="#04141a" strokeWidth="6" strokeLinejoin="round"
        {...loop({ x: [14, 0, 0, 14], y: [10, 0, 0, 10] }, { duration: 2.6, times: [0, 0.3, 0.7, 1] })} />

      {/* the route: click, then call, then buy */}
      {routes.map((d, i) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} stroke={BR} strokeOpacity="0.35" strokeWidth="10" />
          <motion.path d={d} stroke={PALE} strokeWidth="6" filter="url(#cv-g-glow)" initial={{ pathLength: 1 }}
            {...loop({ pathLength: [0, 1, 1], opacity: [1, 1, 0] }, { duration: 4, delay: i * 1.2, times: [0, 0.3, 1] })} />
        </g>
      ))}

      {/* call */}
      <circle cx="646" cy="122" r="80" fill="#0f5c6e" stroke={CY} strokeWidth="4" />
      <path transform="translate(598 74) scale(4)" fill={PALE} d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
      <motion.path d="M740 82a104 104 0 010 80M762 66a134 134 0 010 112" fill="none" stroke={CY} strokeWidth="6" strokeLinecap="round" initial={{ opacity: 0.8 }}
        {...loop({ opacity: [0.2, 1, 0.2] }, { duration: 1.8 })} />

      {/* buy */}
      <circle cx="646" cy="330" r="80" fill="#0f5c6e" stroke={CY} strokeWidth="4" />
      <path d="M596 290h18l18 58h58l16-42h-82" fill="none" stroke={PALE} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="638" cy="376" r="11" fill={PALE} />
      <circle cx="684" cy="376" r="11" fill={PALE} />
      <g transform="rotate(-10 746 397)">
        <rect x="702" y="368" width="88" height="58" rx="9" fill={BR} stroke={PALE} strokeWidth="3" />
        <rect x="702" y="380" width="88" height="12" fill="#04141a" fillOpacity="0.7" />
        <rect x="712" y="404" width="22" height="13" rx="3" fill={PALE} />
      </g>
    </Stage>
  );
}

const COVERS: Record<CoverMotif, () => React.ReactElement> = { radar: Radar, stack: StackCover, ascent: Ascent, brief: Brief, agent: Agent };

/** The designed cover on its own, to fill a positioned 16:9 box. */
export function CoverArt({ motif, still = false }: { motif: CoverMotif; still?: boolean }) {
  const Cover = COVERS[motif];
  return <Still.Provider value={still}><Cover /></Still.Provider>;
}

/** A 16:9 frame holding the cover image or the designed cover. `priority` is for the hero image only. */
export function WebinarCover({ webinar, className, priority, sizes = "(min-width: 1024px) 560px, 100vw" }: {
  webinar: Pick<Webinar, "hero" | "cover" | "title">; className?: string; priority?: boolean; sizes?: string;
}) {
  const Cover = webinar.cover ? COVERS[webinar.cover] : null;
  return (
    <div className={cn("relative aspect-video overflow-hidden bg-deep", className)}>
      {webinar.hero ? (
        <Image src={webinar.hero} alt={`Cover image for the webinar ${webinar.title}`} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : Cover ? (
        <Cover />
      ) : null}
    </div>
  );
}
