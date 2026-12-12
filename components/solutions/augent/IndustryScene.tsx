"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { NAV, isGroup } from "@/data/content";
import { cn, linkProps } from "@/lib/cn";
import { EASE, useCycle, useStage } from "../kit";

/**
 * The hero landscape: layered sunset hills, one landmark per industry, and the
 * clay robot walking the road in front. The robot walks to stand under the
 * cursor, and the landmark above that spot lights up.
 */

const ClayRobot = dynamic(() => import("./ClayRobot"), { ssr: false });

/**
 * The robot builds a large 3D shader, which would freeze the page while it is still loading. It is
 * fetched when the browser is idle after load; on touch screens, at the visitor's first scroll or tap.
 */
function useRobotReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    if (window.matchMedia("(pointer: coarse)").matches) {
      const events = ["scroll", "pointerdown", "keydown"] as const;
      events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
      return () => events.forEach((e) => window.removeEventListener(e, go));
    }
    let timer = 0;
    const afterLoad = () => (timer = window.setTimeout(go, 2500));
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    return () => {
      window.removeEventListener("load", afterLoad);
      window.clearTimeout(timer);
    };
  }, []);
  return ready;
}

/** Names and links come from the Industries menu, so the two cannot drift apart. */
const INDUSTRIES = NAV.filter(isGroup).find((g) => g.label === "Industries")?.items ?? [];

const INK = "#2e013c";
const CREAM = "#fff8ec";
const TEAL = "#6d2c87";
const TEAL_DEEP = "#451058";
const CORAL = "#c9984d";
const PINK = "#9b3d8f";
const GOLD = "#ebbd68";

type ArtProps = { on: boolean; play: boolean };

const glass = (on: boolean) => ({ fill: on ? "#ffd860" : "#d9c6e8", className: "transition-[fill] duration-300" });

function Wheel({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={INK} />
      <circle cx={x} cy={y} r={r * 0.4} fill={CREAM} />
    </>
  );
}

function Factory({ on, play }: ArtProps) {
  return (
    <>
      <rect x="132" y="30" width="15" height="70" rx="2" fill={CORAL} />
      <rect x="156" y="46" width="13" height="56" rx="2" fill={CORAL} />
      <path d="M132 42h15M156 57h13" stroke={CREAM} strokeWidth="5" />
      {[0, 1, 2].map((k) => (
        <motion.circle key={k} cx="140" cy="22" r="8" fill="#fff" opacity="0"
          animate={play ? { cx: [140, 156, 176], cy: [24, 10, 2], r: [4, 9, 12], opacity: [0, 0.9, 0] } : { opacity: 0 }}
          transition={play ? { duration: on ? 2 : 3.6, delay: k * (on ? 0.66 : 1.2), repeat: Infinity, ease: "linear" } : undefined} />
      ))}
      <path d="M26 140V82l34 18V82l34 18V82l34 18h48v40z" fill={TEAL} />
      <path d="M26 82l34 18M60 82l34 18M94 82l34 18" stroke={CREAM} strokeWidth="3" />
      {[40, 66, 92, 118, 144].map((x) => <rect key={x} x={x} y="110" width="16" height="14" rx="2" {...glass(on)} />)}
      {/* a finished car rolling off the line */}
      <motion.g animate={{ x: on ? 20 : 0 }} transition={{ duration: 0.7, ease: EASE }}>
        <path d="M8 134v-9l12-3 9-11h24l12 12 10 3v8z" fill={PINK} />
        <path d="M31 115h10v8H24zM45 115h7l8 8H45z" fill={CREAM} />
        <Wheel x={23} y={135} />
        <Wheel x={61} y={135} />
      </motion.g>
    </>
  );
}

function Retail({ on }: ArtProps) {
  return (
    <>
      <rect x="22" y="58" width="104" height="82" rx="4" fill={CREAM} />
      <rect x="30" y="42" width="88" height="20" rx="5" fill={TEAL_DEEP} />
      <path d="M46 52h56" stroke={CREAM} strokeWidth="4" strokeLinecap="round" strokeDasharray="10 5" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <path key={k} d={`M${16 + k * 19.4} 64h19.400v16a9.700 9.700 0 01-19.400 0z`} fill={k % 2 ? "#fff" : CORAL} />
      ))}
      <rect x="32" y="100" width="46" height="30" rx="3" {...glass(on)} />
      <rect x="90" y="100" width="24" height="40" rx="3" fill={TEAL} />
      {/* delivery truck */}
      <motion.g animate={{ x: on ? -10 : 0 }} transition={{ duration: 0.7, ease: EASE }}>
        <rect x="120" y="94" width="48" height="38" rx="3" fill={TEAL} />
        <path d="M168 106h16l12 15v11h-28z" fill={GOLD} />
        <path d="M172 111h10l7 9h-17z" fill={CREAM} />
        <rect x="132" y="104" width="22" height="18" rx="2" fill="#d6a758" />
        <path d="M143 104v18" stroke={CREAM} strokeWidth="3" />
        <Wheel x={135} y={134} />
        <Wheel x={182} y={134} />
      </motion.g>
    </>
  );
}

function Insurance({ on }: ArtProps) {
  return (
    <>
      <path d="M62 140V98l38-28 38 28v42z" fill={CREAM} />
      <path d="M54 102l46-34 46 34" fill="none" stroke={CORAL} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="90" y="112" width="20" height="28" rx="3" fill={TEAL_DEEP} />
      <rect x="68" y="108" width="15" height="15" rx="2" {...glass(on)} />
      <rect x="117" y="108" width="15" height="15" rx="2" {...glass(on)} />
      {/* the cover: an umbrella that settles over the house */}
      <motion.g animate={{ y: on ? 5 : -3 }} transition={{ type: "spring", duration: 0.7, bounce: 0.35 }}>
        <path d="M100 48v22" stroke={INK} strokeWidth="4" />
        <path d="M28 54C32 24 64 8 100 8s68 16 72 46c-8-9-22-9-29 0-7-9-21-9-28 0-7-9-23-9-30 0-7-9-21-9-28 0-7-9-21-9-29 0z" fill={PINK} />
        <path d="M100 8c-18 8-26 24-28 46 7-9 23-9 30 0V8zM100 8c18 8 28 24 28 46" fill="none" stroke={CREAM} strokeOpacity="0.6" strokeWidth="2.500" />
        <circle cx="100" cy="7" r="4" fill={INK} />
      </motion.g>
      <path d="M162 90l20 7v15c0 13-8 22-20 28-12-6-20-15-20-28V97z" fill={TEAL} stroke={CREAM} strokeWidth="3" />
      <path d="M153 113l7 7 12-13" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Turbine({ x, y, s, on, play }: ArtProps & { x: number; y: number; s: number }) {
  return (
    <g>
      <path d={`M${x - 3.5 * s} 140L${x - 1.5 * s} ${y}h${3 * s}L${x + 3.5 * s} 140z`} fill={CREAM} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <g>
          {[0, 120, 240].map((a) => <path key={a} d="M-3 0C-6-16-2-34 1-40c3 10 5 26 2 40z" fill="#fff" stroke={TEAL} strokeWidth="1" transform={`rotate(${a})`} />)}
          {/* `key` restarts the spin at its new speed */}
          {play && <animateTransform key={on ? "fast" : "slow"} attributeName="transform" type="rotate" from="0" to="360" dur={on ? "1.6s" : "6s"} repeatCount="indefinite" />}
        </g>
        <circle r="4.500" fill={CORAL} />
      </g>
    </g>
  );
}

function Energy({ on, play }: ArtProps) {
  return (
    <>
      <Turbine x={56} y={50} s={1.1} on={on} play={play} />
      <Turbine x={112} y={74} s={0.82} on={on} play={play} />
      {/* transmission pylon */}
      <path d="M146 140l16-82h6l16 82M153 106h24M149 124h32M155 106l26 18M175 106l-26 18M144 74h42M150 60h30" fill="none" stroke={INK} strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M144 74q-24 14-46 10M186 74q8 6 14 6" fill="none" stroke={INK} strokeWidth="1.500" />
      {/* solar panels */}
      {[14, 66].map((x) => (
        <g key={x}>
          <path d={`M${x + 8} 116h40l-8 20h-40z`} fill={on ? "#9b4fb8" : TEAL_DEEP} className="transition-[fill] duration-300" />
          <path d={`M${x + 4} 126h40M${x + 22} 116l-8 20M${x + 35} 116l-8 20`} stroke={CREAM} strokeWidth="1.500" />
        </g>
      ))}
      <motion.path d="M170 14l-13 20h9l-4 17 17-24h-10l6-13z" fill={GOLD} stroke={CREAM} strokeWidth="2" strokeLinejoin="round"
        animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.6 }} transition={{ duration: 0.3 }} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
    </>
  );
}

function Healthcare({ on, play }: ArtProps) {
  return (
    <>
      <rect x="58" y="44" width="84" height="96" rx="4" fill={CREAM} />
      <rect x="30" y="82" width="30" height="58" rx="3" fill="#f2e4cd" />
      <rect x="140" y="82" width="30" height="58" rx="3" fill="#f2e4cd" />
      <circle cx="100" cy="42" r="21" fill="#fff" stroke={TEAL} strokeWidth="3" />
      <path d="M95 29h10v8h8v10h-8v8H95v-8h-8V37h8z" fill={CORAL} />
      {[70, 92, 114].map((x) => [72, 94].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="16" height="13" rx="2" {...glass(on)} />))}
      {[37, 148].map((x) => [94, 114].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="15" height="11" rx="2" {...glass(on)} />))}
      <rect x="88" y="117" width="24" height="23" rx="3" fill={TEAL_DEEP} />
      {/* ambulance */}
      <motion.g animate={{ x: on ? -18 : 0 }} transition={{ duration: 0.7, ease: EASE }}>
        <path d="M138 134v-26h34l16 14v12z" fill="#fff" stroke={TEAL} strokeWidth="2" />
        <path d="M170 113l11 10h-11z" fill="#d9c6e8" />
        <path d="M151 113h6v5h5v6h-5v5h-6v-5h-5v-6h5z" fill={CORAL} />
        <rect x="158" y="102" width="10" height="6" rx="2" fill={on ? PINK : TEAL} />
        <Wheel x={150} y={135} />
        <Wheel x={177} y={135} />
      </motion.g>
      <motion.path d="M4 28h14l5-14 9 28 7-20 4 6h13" fill="none" stroke={PINK} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round"
        initial={false} animate={on && play ? { pathLength: [0, 1, 1], opacity: [1, 1, 0] } : { pathLength: 1, opacity: on ? 1 : 0 }}
        transition={on && play ? { duration: 1.7, times: [0, 0.7, 1], repeat: Infinity } : { duration: 0.3 }} />
    </>
  );
}

function Finance({ on }: ArtProps) {
  return (
    <>
      <path d="M40 66l60-34 60 34z" fill={TEAL} stroke={CREAM} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="100" cy="54" r="7" fill={GOLD} />
      <rect x="44" y="66" width="112" height="10" rx="2" fill={TEAL_DEEP} />
      <rect x="50" y="76" width="100" height="52" fill="#f2e4cd" />
      {[56, 80, 108, 132].map((x) => <rect key={x} x={x} y="76" width="12" height="52" rx="2" fill={CREAM} />)}
      {[94, 121].map((x) => <rect key={x} x={x - 25} y="90" width="9" height="24" rx="4" {...glass(on)} />)}
      <rect x="44" y="128" width="112" height="6" fill={CORAL} />
      <rect x="36" y="134" width="128" height="6" rx="1" fill={TEAL_DEEP} />
      {/* savings: a stack of coins that grows */}
      {[0, 1, 2, 3, 4].map((k) => (
        <motion.ellipse key={k} cx="174" cy={136 - k * 8} rx="17" ry="5.500" fill={GOLD} stroke={CORAL} strokeWidth="2"
          initial={false} animate={{ opacity: on || k < 3 ? 1 : 0 }} transition={{ duration: 0.3, delay: on ? (k - 3) * 0.15 : 0 }} />
      ))}
      <motion.path d="M8 112l18-18 12 9 24-30M50 73h12v12" fill="none" stroke={PINK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
        initial={false} animate={{ x: on ? 4 : 0, y: on ? -10 : 0 }} transition={{ duration: 0.6, ease: EASE }} />
    </>
  );
}

/** Keyed by the menu label; `accent` marks the sign and the glow behind the landmark. */
const ART: Record<string, { draw: (p: ArtProps) => React.ReactNode; accent: string }> = {
  "Manufacturing & Automotive": { draw: Factory, accent: "#8f2f6b" },
  "Supply Chain & Retail": { draw: Retail, accent: "#8d5a23" },
  Finance: { draw: Finance, accent: "#96561f" },
  Insurance: { draw: Insurance, accent: "#7a2e96" },
  "Energy / Utilities": { draw: Energy, accent: "#451058" },
  Healthcare: { draw: Healthcare, accent: "#4b3a9e" },
};

function Cloud({ className, play, dur }: { className: string; play: boolean; dur: number }) {
  return (
    <motion.svg aria-hidden viewBox="0 0 220 70" className={cn("absolute", className)}
      animate={play ? { x: [0, 36, 0] } : { x: 0 }} transition={play ? { duration: dur, repeat: Infinity, ease: "easeInOut" } : undefined}>
      <path d="M8 62c2-14 20-18 34-12 0-20 26-30 44-18 10-30 62-30 70 2 18-8 34 4 32 14 14-2 26 6 26 14z" fill="#fbf2e0" />
      <path d="M8 62c30-8 62 2 96-3s72-10 110 3z" fill="#f1dcae" />
    </motion.svg>
  );
}

/** Stretches to any width, so it holds only shapes that survive stretching. */
const LAND = "absolute inset-x-0 bottom-0 w-full";

export function IndustryScene() {
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.15);
  const robot = useRobotReady();
  const { active, setActive, hold } = useCycle(INDUSTRIES.length, running, 3200);

  // The landmark over the cursor is the one the robot is walking to.
  const pick = (e: React.PointerEvent<HTMLDivElement>) => {
    const gaps = [...e.currentTarget.querySelectorAll("li")].map((li) => {
      const r = li.getBoundingClientRect();
      return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
    });
    setActive(gaps.indexOf(Math.min(...gaps)));
  };

  return (
    <div ref={ref} {...hold}>
      <p id="hero-industries" className="container-page relative z-20 text-center font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-[#2e013c]">Industries we serve</p>

      {/* the content gives the landscape its height, so the landmarks can never ride up over one another */}
      <div onPointerMove={pick} onPointerDown={pick} className="relative flex min-h-[270px] flex-col justify-end pb-[128px] pt-3 sm:min-h-[340px] sm:pb-[142px] lg:min-h-[clamp(330px,calc(100svh-560px),440px)] lg:pb-[132px]">
        <Cloud play={running} dur={19} className="bottom-[46%] left-[3%] w-[170px] lg:w-[250px]" />
        <Cloud play={running} dur={25} className="bottom-[56%] left-[61%] w-[110px] opacity-90 lg:w-[160px]" />
        <Cloud play={running} dur={22} className="bottom-[43%] right-[2%] w-[150px] lg:w-[220px]" />

        {/* far mountains */}
        <svg aria-hidden viewBox="0 0 1440 400" preserveAspectRatio="none" className={cn(LAND, "h-[100%]")}>
          <path d="M0 210L90 168l80 26 130-86 74 52 60-22 150 82 110-48 96 30 150-98 108 74 90-34 128 66 94-46 80 34V400H0z" fill="#c3b0d8" />
          <path d="M0 252c130-52 220-8 330-34s190-4 300 18 220-62 350-26 270-18 460 6v184H0z" fill="#9a80b4" />
        </svg>
        {/* middle hills */}
        <svg aria-hidden viewBox="0 0 1440 260" preserveAspectRatio="none" className={cn(LAND, "h-[60%]")}>
          <path d="M0 92c170-66 300 22 470-6s260-60 430-18 330 4 540-52v244H0z" fill="#8e4aa3" />
          <path d="M940 128c150-4 300-92 500-110v242H900z" fill="#5f2677" />
          <path d="M0 124c120-18 250 12 380 44s260-30 400-14H0z" fill="#7a3a91" />
        </svg>

        {/* one column per industry: its sign, then its landmark */}
        <ul aria-labelledby="hero-industries" className="container-page relative grid grid-cols-3 items-end gap-x-2 gap-y-4 lg:grid-cols-6">
          {INDUSTRIES.map((it, i) => {
            const on = active === i;
            const art = ART[it.label];
            const Draw = art?.draw;
            return (
              <motion.li key={it.label} initial={{ opacity: 0, y: 30 }} animate={seen ? { opacity: 1, y: 0 } : undefined}
                transition={reduce ? { duration: 0 } : { duration: 0.6, delay: 0.15 + i * 0.09, ease: EASE }} className="min-w-0">
                <a {...linkProps(it.href)} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  className="group flex flex-col items-center gap-3 rounded-[18px] sm:gap-6">
                  <span className={cn("relative z-20 inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-[22px] border-2 px-2.5 py-1.5 text-center text-[12px] font-semibold leading-tight transition-[background-color,border-color,color,transform,box-shadow] duration-300 sm:gap-2 sm:px-3.5 sm:text-[13px] xl:text-[14px]",
                    on ? "-translate-y-1 text-white shadow-[0_10px_22px_-10px_rgb(46_1_60/0.7)]" : "border-white bg-white/80 text-[#2e013c] group-hover:bg-white")}
                    style={on ? { backgroundColor: art?.accent, borderColor: "#fff" } : undefined}>
                    <span aria-hidden className="hidden size-2.5 shrink-0 rounded-full sm:block" style={{ backgroundColor: on ? "#fff" : art?.accent }} />
                    {it.label}
                  </span>
                  <span aria-hidden className="relative block w-full max-w-[220px]">
                    <span className={cn("absolute inset-x-[4%] bottom-0 top-[-6%] rounded-full blur-2xl transition-opacity duration-500", on ? "opacity-90" : "opacity-0")}
                      style={{ background: "radial-gradient(closest-side,#fff6c9,rgb(255 214 120 / 0))" }} />
                    <svg viewBox="0 0 200 146" className={cn("relative h-auto w-full origin-bottom overflow-visible transition-transform duration-500 ease-out", on ? "scale-[1.1]" : "scale-100")}>
                      <ellipse cx="100" cy="141" rx="96" ry="6" fill="#2e013c" opacity="0.28" />
                      {Draw && <Draw on={on} play={running} />}
                    </svg>
                  </span>
                </a>
              </motion.li>
            );
          })}
        </ul>

        {/* foreground dunes and the road the robot walks */}
        <svg aria-hidden viewBox="0 0 1440 180" preserveAspectRatio="none" className={cn(LAND, "pointer-events-none h-[130px] sm:h-[158px] lg:h-[150px]")}>
          <path d="M0 26c190-34 330 30 560 6s380-40 560-8 220 6 320-10v166H0z" fill="#ebbd68" />
          <path d="M0 88c240-26 460 8 720-6s500-22 720 2v96H0z" fill="#cf9f52" />
          <path d="M0 120c240-14 480-6 720-8s480-6 720 6v62H0z" fill="#3d0f4f" />
          <path d="M0 150c240-10 480-4 720-6s480-4 720 4" fill="none" stroke="#f8e68a" strokeWidth="4" strokeDasharray="26 22" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* the robot walks this strip; its feet land about 13% above the bottom edge */}
        <div className="absolute inset-x-0 bottom-0 z-10 h-[150px] sm:h-[200px] lg:h-[232px]">
          {robot && (
            <ClayRobot
              colors={{ clay: "#8e3cb0", visor: "#24002f", eyes: "#ffd873", trim: "#e9b445" }}
              background={{ shadow: "#2a0638", shadowDepth: 52 }}
              emblem="/images/solutions/augent-emblem.png"
            />
          )}
        </div>
      </div>
    </div>
  );
}
