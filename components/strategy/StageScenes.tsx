"use client";

import { motion, type Transition } from "framer-motion";

/**
 * One illustration per delivery stage, animated with Motion. Each draws what the stage does:
 * opportunities scored, data feeding a model, a copilot inside a workflow, agents completing
 * steps, and usage climbing while the service lines hold steady.
 *
 * `play` runs the loop (the stage in focus). Otherwise the scene rests on a complete frame,
 * which is also what reduced-motion visitors see.
 */
export type SceneName = "discover" | "build" | "deploy" | "automate" | "scale";

const BR = "#00b4d8";
const CY = "#6fdcf0";
const INK = "#0f5568";
const DEEP = "#0a3342";
const PALE = "#d9f5fb";
const LINE = "#cfe3e9";
const EASE = [0.23, 1, 0.32, 1] as const;

/** Keyframes while playing, a fixed resting value otherwise. */
function loop<T extends Record<string, unknown>>(play: boolean, keyframes: Record<string, unknown>, rest: T, transition: Transition = {}) {
  return {
    initial: false as const,
    animate: (play ? keyframes : rest) as never,
    transition: play ? ({ repeat: Infinity, duration: 3, ease: "easeInOut", ...transition } as Transition) : { duration: 0.35, ease: EASE },
  };
}

const origin = { transformBox: "fill-box" as const, transformOrigin: "center" };
const fromBottom = { transformBox: "fill-box" as const, transformOrigin: "bottom" };
const fromLeft = { transformBox: "fill-box" as const, transformOrigin: "left" };

function Shadow({ cx = 100, w = 74 }: { cx?: number; w?: number }) {
  return <ellipse cx={cx} cy="139" rx={w} ry="6" fill={DEEP} opacity="0.1" />;
}

function Card({ x, y, w, h, r = 9 }: { x: number; y: number; w: number; h: number; r?: number }) {
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx={r} fill={DEEP} opacity="0.1" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#sc-paper)" stroke={LINE} />
    </g>
  );
}

/* Discover: ideas plotted and scored, the best one picked out. */
function Discover({ play }: { play: boolean }) {
  const dots: [number, number, number][] = [[42, 98, 5], [58, 78, 4], [70, 104, 6], [86, 68, 5], [54, 56, 4]];
  const bars = [46, 34, 40];
  return (
    <g>
      <Shadow />
      <Card x={22} y={22} w={110} h={108} />
      <path d="M34 36v80h86" fill="none" stroke={LINE} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M78 36v80M34 76h86" stroke={LINE} strokeDasharray="2 5" />
      <rect x="80" y="37" width="40" height="37" rx="4" fill={BR} opacity="0.1" />
      {dots.map(([x, y, r], i) => (
        <motion.circle key={x} cx={x} cy={y} r={r} fill={INK} style={origin}
          {...loop(play, { opacity: [0.2, 0.55, 0.2], scale: [0.85, 1.12, 0.85] }, { opacity: 0.32, scale: 1 }, { delay: i * 0.25 })} />
      ))}
      <motion.circle cx="101" cy="54" r="11" fill="none" stroke={BR} strokeWidth="1.6" style={origin}
        {...loop(play, { scale: [0.8, 1.5], opacity: [0.9, 0] }, { scale: 1.1, opacity: 0.45 }, { duration: 1.8, ease: "easeOut" })} />
      <circle cx="101" cy="54" r="7" fill="url(#sc-cyan)" stroke="#fff" strokeWidth="2" />
      {/* the lens travels over the candidates and settles on the winner */}
      <motion.g {...loop(play, { x: [-46, -18, -34, 0, 0], y: [38, 6, -2, 0, 0] }, { x: 0, y: 0 }, { duration: 4.2, times: [0, 0.25, 0.45, 0.72, 1] })}>
        <circle cx="101" cy="54" r="16" fill="#fff" fillOpacity="0.14" stroke={DEEP} strokeWidth="3" />
        <path d="M113 66l12 12" stroke={DEEP} strokeWidth="5" strokeLinecap="round" />
      </motion.g>
      {/* the three scores */}
      <Card x={138} y={44} w={46} h={72} r={8} />
      {bars.map((h, i) => (
        <g key={h}>
          <rect x={146 + i * 11} y="56" width="7" height="48" rx="3.5" fill={PALE} />
          <motion.rect x={146 + i * 11} y={104 - h} width="7" height={h} rx="3.5" fill="url(#sc-cyan)" style={fromBottom}
            {...loop(play, { scaleY: [0.25, 1, 1, 0.25] }, { scaleY: 1 }, { duration: 4.2, delay: i * 0.18, times: [0, 0.4, 0.85, 1] })} />
        </g>
      ))}
    </g>
  );
}

/* Build: records flow from the company's systems into a model. */
function Build({ play }: { play: boolean }) {
  const feeds = ["M70 52C96 52 94 76 120 76", "M70 80H120", "M70 108C96 108 94 84 120 84"];
  return (
    <g>
      <Shadow />
      {[96, 68, 40].map((y, i) => (
        <motion.g key={y} {...loop(play, { y: [0, -2.5, 0] }, { y: 0 }, { delay: i * 0.22, duration: 2.4 })}>
          <path d={`M24 ${y}v16c0 4.500 10.300 8 23 8s23-3.500 23-8V${y}`} fill="url(#sc-ink)" />
          <ellipse cx="47" cy={y} rx="23" ry="8" fill="#2b7f95" stroke={PALE} strokeOpacity="0.6" />
          <circle cx="60" cy={y + 14} r="2.4" fill={CY} />
        </motion.g>
      ))}
      {feeds.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke={BR} strokeOpacity="0.3" strokeWidth="1.8" />
          <motion.path d={d} fill="none" stroke={BR} strokeWidth="3" strokeLinecap="round" pathLength={1} strokeDasharray="0.14 1"
            {...loop(play, { strokeDashoffset: [0.14, -1] }, { strokeDashoffset: -0.45 }, { duration: 1.5, delay: i * 0.35, ease: "linear" })} />
        </g>
      ))}
      {/* the model: an isometric cube */}
      <motion.circle cx="149" cy="80" r="38" fill="url(#sc-halo)" style={origin}
        {...loop(play, { scale: [0.9, 1.15, 0.9], opacity: [0.6, 1, 0.6] }, { scale: 1, opacity: 0.8 })} />
      <motion.g {...loop(play, { y: [0, -5, 0] }, { y: 0 })}>
        <g stroke={PALE} strokeWidth="1.2" strokeLinejoin="round">
          <path d="M149 50l28 15-28 15-28-15z" fill="url(#sc-lit)" />
          <path d="M121 65l28 15v32l-28-15z" fill="#0a8fb0" />
          <path d="M177 65l-28 15v32l28-15z" fill="#056c87" />
        </g>
        <path d="M139 65l10-5.500 10 5.500-10 5.500z" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="149" cy="65" r="2.600" fill="#fff" />
      </motion.g>
    </g>
  );
}

/* Deploy: a copilot answering inside the application a team already uses. */
function Deploy({ play }: { play: boolean }) {
  const times = [0, 0.18, 0.88, 1];
  return (
    <g>
      <Shadow w={84} />
      <Card x={18} y={26} w={164} h={106} />
      <path d="M18 35a9 9 0 019-9h146a9 9 0 019 9v8H18z" fill={DEEP} />
      {[28, 37, 46].map((x) => <circle key={x} cx={x} cy="34.500" r="2.600" fill={CY} opacity="0.8" />)}
      {/* the existing workflow */}
      {[54, 72, 90, 108].map((y, i) => (
        <g key={y}>
          <rect x="28" y={y} width="12" height="12" rx="3" fill={PALE} />
          <path d={`M31 ${y + 6}l2.500 2.500 4-4.500`} fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
          <rect x="46" y={y + 3.5} width={[42, 34, 46, 28][i]} height="5" rx="2.500" fill={LINE} />
        </g>
      ))}
      {/* the copilot panel */}
      <rect x="104" y="50" width="70" height="74" rx="8" fill="#eef9fb" stroke={BR} strokeOpacity="0.5" />
      <motion.g style={origin} {...loop(play, { opacity: [0, 1, 1, 0], y: [6, 0, 0, 0] }, { opacity: 1, y: 0 }, { duration: 4, times })}>
        <rect x="118" y="57" width="50" height="17" rx="6" fill="#fff" stroke={LINE} />
        <rect x="124" y="63" width="36" height="4" rx="2" fill="#9cc4cf" />
      </motion.g>
      <motion.g {...loop(play, { opacity: [0, 0, 1, 1, 0], y: [6, 6, 0, 0, 0] }, { opacity: 1, y: 0 }, { duration: 4, times: [0, 0.26, 0.42, 0.88, 1] })}>
        <rect x="110" y="79" width="54" height="28" rx="7" fill="url(#sc-cyan)" />
        <rect x="117" y="86" width="38" height="4" rx="2" fill="#fff" />
        <rect x="117" y="95" width="28" height="4" rx="2" fill="#fff" opacity="0.75" />
      </motion.g>
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx={117 + i * 9} cy="115" r="2.600" fill={INK}
          {...loop(play, { opacity: [0.25, 1, 0.25] }, { opacity: 0.45 }, { duration: 0.9, delay: i * 0.15 })} />
      ))}
      <motion.path d="M176 40l3.500 8.500 8.500 3.500-8.500 3.500L176 64l-3.500-8.500L164 52l8.500-3.500z" fill={BR} stroke="#fff" strokeWidth="1.5" style={origin}
        {...loop(play, { scale: [0.8, 1.15, 0.8], rotate: [0, 20, 0] }, { scale: 1, rotate: 0 }, { duration: 2.6 })} />
    </g>
  );
}

/* Automate: agents hand a process along, each step ticking off in turn. */
function Automate({ play }: { play: boolean }) {
  const agents: [number, number][] = [[46, 46], [154, 46], [154, 110], [46, 110]];
  const route = "M46 46H154V110H46Z";
  return (
    <g>
      <Shadow />
      <path d={route} fill="none" stroke={BR} strokeOpacity="0.22" strokeWidth="9" strokeLinejoin="round" />
      <motion.path d={route} fill="none" stroke={BR} strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round"
        {...loop(play, { strokeDashoffset: [0, -40] }, { strokeDashoffset: 0 }, { duration: 1.6, ease: "linear" })} />
      {agents.map(([x, y]) => <path key={`${x}-${y}`} d={`M100 78L${x} ${y}`} stroke={LINE} strokeWidth="1.4" />)}
      {agents.map(([x, y], i) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y + 3} r="17" fill={DEEP} opacity="0.14" />
          <circle cx={x} cy={y} r="17" fill="url(#sc-paper)" stroke={LINE} />
          <rect x={x - 8} y={y - 6} width="16" height="13" rx="4.500" fill="url(#sc-ink)" />
          <path d={`M${x} ${y - 6}v-4`} stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx={x} cy={y - 11} r="1.800" fill={BR} />
          <circle cx={x - 3.5} cy={y} r="1.800" fill={CY} />
          <circle cx={x + 3.5} cy={y} r="1.800" fill={CY} />
          <motion.g style={origin} {...loop(play, { opacity: [0, 0, 1, 1, 0], scale: [0.6, 0.6, 1, 1, 0.9] }, { opacity: 1, scale: 1 },
            { duration: 4.4, times: [0, 0.08 + i * 0.18, 0.18 + i * 0.18, 0.92, 1], ease: "easeOut" })}>
            <circle cx={x + 13} cy={y - 12} r="7" fill="#0e9f79" stroke="#fff" strokeWidth="1.6" />
            <path d={`M${x + 10} ${y - 12}l2.200 2.200 3.800-4`} fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </g>
      ))}
      {/* the orchestrator */}
      <motion.circle cx="100" cy="78" r="24" fill="none" stroke={BR} strokeWidth="1.4" strokeDasharray="4 5" style={origin}
        {...loop(play, { rotate: [0, 360] }, { rotate: 0 }, { duration: 12, ease: "linear" })} />
      <circle cx="100" cy="78" r="17" fill="url(#sc-lit)" stroke="#fff" strokeWidth="2.400" />
      <path d="M103 68l-9 12h6l-3 9 10-13h-6z" fill="#fff" />
    </g>
  );
}

/* Scale: usage spreads team by team while accuracy, latency and cost stay level. */
function Scale({ play }: { play: boolean }) {
  /* a three by three floor of teams, drawn back to front; each row stands lower than the one behind */
  const blocks = [0, 1, 2, 3, 4].flatMap((d) =>
    [0, 1, 2].filter((c) => d - c >= 0 && d - c <= 2).map((c) => ({ d, x: 70 + (2 * c - d) * 19, y: 80 + d * 11, h: 46 - d * 9 })),
  );
  const gauges = [
    /* accuracy */ <g key="a"><circle r="6.500" /><circle r="2" fill={INK} stroke="none" /></g>,
    /* latency */ <g key="l"><circle r="6.500" /><path d="M0-3.500V0l3 2" /></g>,
    /* cost */ <g key="c"><ellipse cy="-3" rx="6" ry="2.600" /><path d="M-6-3v6c0 1.400 2.700 2.600 6 2.600s6-1.200 6-2.600v-6M-6 0c0 1.400 2.700 2.600 6 2.600s6-1.200 6-2.600" /></g>,
  ];
  return (
    <g>
      <Shadow cx={70} w={56} />
      <circle cx="70" cy="86" r="58" fill="url(#sc-halo)" />
      {blocks.map(({ d, x, y, h }) => {
        /* usage starts at the front team and spreads backwards */
        const at = (4 - d) * 0.11;
        return (
          <motion.g key={`${x}-${y}`}
            {...loop(play, { y: [11, 11, 0, 0, 11] }, { y: 0 }, { duration: 4.8, times: [0, at, at + 0.16, 0.9, 1] })}>
            <g stroke={PALE} strokeWidth="1" strokeLinejoin="round">
              <path d={`M${x - 17} ${y - h}l17 10v${h}l-17-10z`} fill="#0a8fb0" />
              <path d={`M${x + 17} ${y - h}l-17 10v${h}l17-10z`} fill="#056c87" />
              <path d={`M${x} ${y - h - 10}l17 10-17 10-17-10z`} fill={d === 0 ? "#ffffff" : "url(#sc-lit)"} />
            </g>
            <circle cx={x} cy={y - h} r="2.400" fill={d === 0 ? BR : "#ffffff"} />
          </motion.g>
        );
      })}
      <motion.ellipse cx="70" cy="34" rx="17" ry="10" fill="none" stroke={BR} strokeWidth="1.4" style={origin}
        {...loop(play, { scale: [1, 1.7], opacity: [0.9, 0] }, { scale: 1.3, opacity: 0.45 }, { duration: 1.8, ease: "easeOut" })} />
      {/* the three service levels: each signal runs, none of them rises */}
      {gauges.map((icon, i) => {
        const y = 24 + i * 38;
        return (
          <g key={i}>
            <Card x={134} y={y} w={52} h={30} r={8} />
            <g transform={`translate(146 ${y + 15})`} fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round">{icon}</g>
            <path d={`M158 ${y + 15}h20`} stroke={PALE} strokeWidth="4" strokeLinecap="round" />
            <path d={`M158 ${y + 15}h20`} stroke={BR} strokeWidth="1.8" strokeLinecap="round" />
            <motion.circle cx="158" cy={y + 15} r="3.400" fill={BR} stroke="#fff" strokeWidth="1.4"
              {...loop(play, { x: [0, 20] }, { x: 20 }, { duration: 1.9, delay: i * 0.3, ease: "linear" })} />
          </g>
        );
      })}
    </g>
  );
}

const SCENES: Record<SceneName, (p: { play: boolean }) => React.ReactNode> = {
  discover: Discover,
  build: Build,
  deploy: Deploy,
  automate: Automate,
  scale: Scale,
};

/** Gradients shared by the five scenes; render once on the page. */
export function SceneDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="sc-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1fafc" />
        </linearGradient>
        <linearGradient id="sc-cyan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fd6ee" />
          <stop offset="1" stopColor="#0092b5" />
        </linearGradient>
        <linearGradient id="sc-ink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#17667c" />
          <stop offset="1" stopColor="#0a3342" />
        </linearGradient>
        <linearGradient id="sc-lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fe8f8" />
          <stop offset="1" stopColor="#00a6c9" />
        </linearGradient>
        <radialGradient id="sc-halo">
          <stop offset="0" stopColor="#00b4d8" stopOpacity="0.34" />
          <stop offset="1" stopColor="#00b4d8" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function StageScene({ name, play, className }: { name: SceneName; play: boolean; className?: string }) {
  const Scene = SCENES[name];
  return (
    <svg aria-hidden viewBox="10 14 180 134" className={className}>
      <Scene play={play} />
    </svg>
  );
}
