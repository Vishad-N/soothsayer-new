"use client";

/**
 * The hero's picture of the webinar's idea: a blueprint compass (the ambition), the five things an AI
 * brief has to define, their streams meeting in the brief, and a core that lights up as "Buildable"
 * once all five are in. It plays once on arrival; after that the visitor can switch any of the five
 * off and on, or replay it. Illustration only: nothing is sent or stored.
 */

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const FIELDS = [
  { short: "Data", name: "Available data", ask: "What data do we have, and can we trust it?", icon: <><ellipse cx="12" cy="5.500" rx="7.500" ry="3" /><path d="M4.500 5.500v13c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-13M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3" /></> },
  { short: "Workflow", name: "Workflow integration", ask: "Where does the answer land in someone’s day?", icon: <><rect x="8.500" y="2.500" width="7" height="6" rx="1.500" /><rect x="2" y="15.500" width="7" height="6" rx="1.500" /><rect x="15" y="15.500" width="7" height="6" rx="1.500" /><path d="M12 8.500V12M5.500 15.500V12h13v3.500" /></> },
  { short: "Ownership", name: "Problem and decision owner", ask: "Which decision should improve, and who owns it?", icon: <><circle cx="12" cy="7.500" r="4" /><path d="M4 21c.8-4.300 3.900-6.800 8-6.800s7.200 2.500 8 6.800" /></> },
  { short: "Reliability", name: "Output reliability", ask: "How right does it need to be, and who checks it?", icon: <><circle cx="12" cy="12" r="9.500" /><path d="M5 12h3l2-5 4 10 2-5h3" /></> },
  { short: "Success", name: "Measures of success", ask: "What number tells us it worked?", icon: <path d="M3 20.500h18M4 15.500l5.500-6 3.500 3.500L20 5.500M14.500 5.500H20V11" /> },
];
const N = FIELDS.length;
const none = () => FIELDS.map(() => false);
const all = () => FIELDS.map(() => true);

// the drawing board, in SVG units
const W = 760;
const H = 520;
const MID = 260;
const NX = 266; // x of the five nodes
const NY = [58, 159, 260, 361, 462];
const NR = 27;
const FX = 490; // where the streams meet
const CX = 636; // centre of the core
const R = 122;

const hex = (r: number) => Array.from({ length: 6 }, (_, k) => {
  const a = (Math.PI / 3) * k - Math.PI / 2;
  return `${k ? "L" : "M"}${(CX + r * Math.cos(a)).toFixed(1)} ${(MID + r * Math.sin(a)).toFixed(1)}`;
}).join("") + "Z";

const inbound = (i: number) => `M180 ${MID}C215 ${MID} 205 ${NY[i]} ${NX - NR} ${NY[i]}`;
const outbound = (i: number) => `M400 ${NY[i]}C452 ${NY[i]} 430 ${MID} ${FX - 30} ${MID}`;
const FAN = Array.from({ length: 13 }, (_, k) => {
  const y = MID + (k - 6) * 17;
  return `M${FX + 30} ${MID}C${FX + 70} ${MID} ${FX + 50} ${y} ${CX - 104} ${y}`;
});
// deterministic dust around the core
const DUST = Array.from({ length: 46 }, (_, k) => {
  const a = k * 2.399, r = R + 6 + ((k * 37) % 58);
  return [+(CX + r * Math.cos(a)).toFixed(1), +(MID + r * Math.sin(a)).toFixed(1), 1 + (k % 3) * 0.6];
});

export function BriefFlow() {
  const reduce = useReducedMotion();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.25, once: true });
  const timers = useRef<number[]>([]);
  const touched = useRef(false);
  const [done, setDone] = useState<boolean[]>(none);
  const [focus, setFocus] = useState(0);
  // the server cannot know the motion preference, so looping effects wait until after hydration
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const moving = mounted && !reduce;

  const clear = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };
  const play = useCallback(() => {
    clear();
    setDone(none());
    setFocus(0);
    FIELDS.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => {
        setFocus(i);
        setDone(FIELDS.map((__, k) => k <= i));
      }, 800 + i * 650));
    });
  }, []);

  useEffect(() => clear, []);
  useEffect(() => {
    if (!inView || touched.current || reduce === null) return;
    if (reduce) setDone(all());
    else play();
  }, [inView, reduce, play]);

  const toggle = (i: number) => {
    touched.current = true;
    clear();
    setFocus(i);
    setDone((d) => d.map((v, k) => (k === i ? !v : v)));
  };
  const replay = () => {
    touched.current = true;
    if (reduce) setDone(none());
    else play();
  };

  const count = done.filter(Boolean).length;
  const ready = count === N;
  const f = FIELDS[focus];

  return (
    <div ref={root} data-visual className="relative mx-auto w-full max-w-[700px]">
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <defs>
            <radialGradient id={`${id}-glow`}>
              <stop offset="0" stopColor="#00b4d8" stopOpacity="0.55" />
              <stop offset="1" stopColor="#00b4d8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${id}-core`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0b5563" />
              <stop offset="0.55" stopColor="#052a33" />
              <stop offset="1" stopColor="#0a4a57" />
            </linearGradient>
          </defs>

          {/* the blueprint compass: where an ambition starts */}
          <g stroke="var(--color-brand-300)">
            <circle cx="92" cy={MID} r="88" strokeOpacity="0.28" />
            <circle cx="92" cy={MID} r="74" strokeOpacity="0.5" />
            <circle cx="92" cy={MID} r="52" strokeOpacity="0.2" />
            <motion.g animate={moving ? { rotate: 360 } : {}} transition={{ duration: 90, repeat: Infinity, ease: "linear" }}>
              <circle cx="92" cy={MID} r="81" strokeOpacity="0.45" strokeDasharray="1 7.480" strokeWidth="7" strokeLinecap="butt" />
            </motion.g>
            <path d={`M-4 ${MID}H188M92 ${MID - 100}V${MID + 100}`} strokeOpacity="0.18" />
            <path d={`M92 ${MID}l18 -18 30 -30 -30 30zM92 ${MID}l-18 -18 -30 -30 30 30zM92 ${MID}l18 18 30 30 -30 -30zM92 ${MID}l-18 18 -30 30 30 -30z`} fill="var(--color-brand)" fillOpacity="0.3" strokeOpacity="0.55" />
            <path d={`M92 ${MID - 72}l13 59 59 13 -59 13 -13 59 -13 -59 -59 -13 59 -13z`} fill="var(--color-brand)" fillOpacity="0.28" strokeOpacity="0.9" strokeWidth="1.3" />
            <path d={`M92 ${MID - 72}V${MID + 72}M20 ${MID}H164`} strokeOpacity="0.5" />
            <circle cx="92" cy={MID} r="7" fill="var(--color-brand-100)" stroke="none" />
          </g>
          <text x="92" y={MID + 126} textAnchor="middle" fill="var(--color-brand-300)" fillOpacity="0.8" fontSize="14" letterSpacing="1">Blueprint</text>

          {/* streams */}
          {FIELDS.map((x, i) => (
            <g key={x.name}>
              {[inbound(i), outbound(i)].map((d, part) => (
                <g key={part}>
                  <path d={d} stroke="var(--color-brand-300)" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="2 5" />
                  <motion.path d={d} stroke="var(--color-brand-300)" strokeWidth="1.6" initial={false} animate={{ pathLength: done[i] ? 1 : 0, opacity: done[i] ? 0.9 : 0 }} transition={{ duration: reduce ? 0 : 0.55, delay: reduce || !done[i] ? 0 : part * 0.25, ease: [0.23, 1, 0.32, 1] }} />
                  {done[i] && moving && (
                    <circle r="3.200" fill="var(--color-brand-100)">
                      <animateMotion path={d} dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                    </circle>
                  )}
                </g>
              ))}
            </g>
          ))}

          {/* the fan from the brief into the core gets brighter with every part defined */}
          <g stroke="var(--color-brand-300)" className="transition-opacity duration-500" opacity={0.12 + (count / N) * 0.75}>
            {FAN.map((d) => <path key={d} d={d} strokeWidth="1" />)}
          </g>
          {ready && moving && [0, 4, 8, 12].map((k) => (
            <circle key={k} r="2.600" fill="#dff8fd">
              <animateMotion path={FAN[k]} dur="1.6s" begin={`${k * 0.11}s`} repeatCount="indefinite" />
            </circle>
          ))}

          {/* where they meet: the brief itself */}
          <g stroke="var(--color-brand-300)">
            <circle cx={FX} cy={MID} r="42" strokeOpacity="0.14" />
            <circle cx={FX} cy={MID} r="30" fill="#04222a" strokeOpacity={ready ? 1 : 0.55} strokeWidth="1.4" />
            <path transform={`translate(${FX - 15} ${MID - 15}) scale(1.25)`} d="M6 2.500h8l4.500 4.500v14.500H6zM14 2.500V7h4.500M9 12h6M9 16h6" stroke="var(--color-brand-100)" strokeWidth="1.3" />
          </g>

          {/* the core */}
          <circle cx={CX} cy={MID} r={R * 1.85} fill={`url(#${id}-glow)`} className={cn("transition-opacity duration-1000", ready ? "opacity-100" : "opacity-25")} />
          <g fill="var(--color-brand-300)" className={cn("transition-opacity duration-1000", ready ? "opacity-70" : "opacity-15")}>
            {DUST.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} />)}
          </g>
          <path d={hex(R)} fill={`url(#${id}-core)`} fillOpacity={ready ? 0.95 : 0.55} stroke="var(--color-brand-300)" strokeWidth={ready ? 2.5 : 1.3} strokeDasharray={ready ? undefined : "4 7"} className="transition-[fill-opacity,stroke-width] duration-700" />
          <path d={hex(R - 13)} stroke="var(--color-brand-100)" className={cn("transition-opacity duration-700", ready ? "opacity-50" : "opacity-15")} />
          {/* a finished cube inside: the thing that got built */}
          <g transform={`translate(${CX} ${MID - 47})`} stroke="var(--color-brand-100)" strokeWidth="1.6" className={cn("transition-opacity duration-700", ready ? "opacity-100" : "opacity-30")}>
            <path d="M0 -38L33 -19L0 0L-33 -19Z" fill="var(--color-brand-300)" fillOpacity={count >= 5 ? 0.55 : 0.08} />
            <path d="M-33 -19L0 0V38L-33 19Z" fill="var(--color-brand)" fillOpacity={count >= 5 ? 0.42 : 0.05} />
            <path d="M33 -19L0 0V38L33 19Z" fill="var(--color-brand)" fillOpacity={count >= 5 ? 0.22 : 0.03} />
          </g>
          {ready && moving && [0, 1.4].map((d) => (
            <motion.path key={d} d={hex(R)} stroke="var(--color-brand-300)" strokeWidth="1.5" style={{ transformBox: "fill-box", transformOrigin: "center" }} initial={{ scale: 1, opacity: 0 }} animate={{ scale: [1, 1.28], opacity: [0.75, 0] }} transition={{ delay: d, duration: 2.8, repeat: Infinity, ease: "easeOut" }} />
          ))}
        </svg>

        {/* the payoff, set in HTML so it stays crisp */}
        <div className="pointer-events-none absolute w-[34%] -translate-x-1/2 text-center" style={{ left: `${(CX / W) * 100}%`, top: "50%" }}>
          <AnimatePresence initial={false}>
            {ready && (
              <motion.div initial={moving ? { opacity: 0, scale: 1.25, filter: "blur(6px)" } : false} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }} transition={{ duration: 0.55, delay: moving ? 0.35 : 0, ease: [0.23, 1, 0.32, 1] }}>
                <p className="font-display text-[clamp(17px,5.2vw,28px)] font-semibold leading-none tracking-[-0.02em] text-white [text-shadow:0_0_24px_rgb(111_220_240/0.9)] sm:text-[39px] lg:text-[clamp(25px,2.5vw,35px)]">Buildable</p>
                <p className="mt-1.5 text-[10px] font-medium tracking-[0.06em] text-brand-100 sm:mt-2.5 sm:text-[15px] lg:text-[13px]">AI system</p>
              </motion.div>
            )}
          </AnimatePresence>
          {!ready && <p className="text-[12px] tabular-nums text-brand-100/70 sm:text-[17px]">{count} / {N}</p>}
        </div>

        {/* the five nodes are the controls from tablet up */}
        <ul className="max-sm:pointer-events-none">
          {FIELDS.map((x, i) => (
            <li key={x.name} className="absolute" style={{ left: `${((NX - NR) / W) * 100}%`, top: `${((NY[i] - NR) / H) * 100}%`, width: `${((400 - NX + NR) / W) * 100}%`, height: `${((NR * 2) / H) * 100}%` }}>
              <span aria-hidden className={cn("absolute inset-y-0 left-0 grid aspect-square place-items-center rounded-full border bg-[#031a21] transition-[border-color,color,box-shadow] duration-500", done[i] ? "border-brand-300 text-brand-100 shadow-[0_0_26px_-4px_var(--color-brand),inset_0_0_18px_-8px_var(--color-brand)]" : "border-brand-300/30 text-brand-300/50")}>
                <svg viewBox="0 0 24 24" className="size-[52%]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{x.icon}</svg>
              </span>
              <button type="button" role="checkbox" aria-checked={done[i]} aria-label={x.name} onClick={() => toggle(i)} className="group absolute inset-0 hidden items-center rounded-full pl-[44%] text-left active:scale-[0.98] sm:flex">
                <span className={cn("whitespace-nowrap text-[13px] font-medium transition-colors duration-300 xl:text-[14.5px]", done[i] ? "text-white" : "text-white/55 group-hover:text-white")}>{x.short}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* on a phone the drawing is too small to tap, so the five are chips */}
      <ul className="mt-2 flex flex-wrap justify-center gap-2 sm:hidden">
        {FIELDS.map((x, i) => (
          <li key={x.name}>
            <button type="button" role="checkbox" aria-checked={done[i]} aria-label={x.name} onClick={() => toggle(i)} className={cn("flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-[background-color,border-color,color,transform] duration-300 active:scale-[0.97]", done[i] ? "border-brand-300/70 bg-brand/15 text-white" : "border-white/15 bg-white/[0.04] text-white/60")}>
              <svg aria-hidden viewBox="0 0 24 24" className="size-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{x.icon}</svg>
              {x.short}
            </button>
          </li>
        ))}
      </ul>

      <div className="relative mt-3 flex min-h-[76px] items-center gap-4 rounded-[16px] border border-white/12 bg-white/[0.04] px-4 py-3 backdrop-blur-md sm:px-5">
        <div className="min-w-0 flex-1">
          <p className="text-[14.5px] font-semibold leading-snug text-white sm:text-[15.5px]">{ready ? "Your AI brief" : f.name}</p>
          <p className="mt-1 text-[13px] leading-snug text-brand-100 sm:text-[14px]">{ready ? "All five defined. Switch one off to see what goes missing." : f.ask}</p>
        </div>
        <div className="shrink-0 text-right">
          <p aria-live="polite" className="text-[12.5px] tabular-nums text-white/65">{count} of {N} defined</p>
          {ready && (
            <button type="button" onClick={replay} className="min-h-10 rounded-[10px] px-2 text-[14px] font-medium text-white underline underline-offset-4 transition-colors hover:text-brand-300">Replay</button>
          )}
        </div>
      </div>
    </div>
  );
}
