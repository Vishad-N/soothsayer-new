"use client";

/**
 * "Who should attend": the four audiences as a selector, each with a small scene of what that leader
 * does with an agent, drawn from words in the client's copy. Beside the list on desktop, inside the
 * open row on a phone. It steps through them by itself until the visitor takes over.
 */

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { Item } from "@/data/webinars";

const STEP_MS = 7000;
const EASE = [0.22, 1, 0.36, 1] as const;

/* Line icons on a 24px grid, one stroke weight. Shapes with `fill` carry the soft second tone. */
const soft = { fill: "currentColor", fillOpacity: 0.16 };
const GLYPHS = {
  // a signpost: one post, two ways to go
  decide: <><path d="M12 2.500V5M12 10v3M12 18v3.500M8.500 21.500h7" /><path {...soft} d="M5.500 5h11.800l2.700 2.500-2.700 2.500H5.500z" /><path {...soft} d="M18.500 13H6.700L4 15.500 6.700 18h11.800z" /></>,
  chip: <><rect {...soft} x="6" y="6" width="12" height="12" rx="3" /><rect x="9.500" y="9.500" width="5" height="5" rx="1.400" /><path d="M9.500 2.500V6M14.500 2.500V6M9.500 18v3.500M14.500 18v3.500M2.500 9.500H6M2.500 14.500H6M18 9.500h3.500M18 14.500h3.500" /></>,
  shield: <><path {...soft} d="M12 2.500l8 3V12c0 4.600-3.200 8-8 9.500-4.800-1.500-8-4.900-8-9.500V5.500z" /><path d="M8.500 12l2.500 2.500 4.700-5" /></>,
  team: <><circle {...soft} cx="9" cy="8" r="3.500" /><path {...soft} d="M2.500 20c.6-3.700 3.100-5.800 6.500-5.800s5.900 2.100 6.500 5.800z" /><path d="M16.500 5a3.300 3.300 0 010 6M18 14.500c2 .6 3.200 2.300 3.500 4.500" /></>,
  calendar: <><rect {...soft} x="3.500" y="5" width="17" height="15.500" rx="3" /><path d="M3.500 10h17M8 2.800V7M16 2.800V7M8.500 15l2.200 2 4.300-4" /></>,
  card: <><rect {...soft} x="2.500" y="5" width="19" height="14" rx="3" /><path d="M2.500 9.500h19M6.500 15h4" /></>,
  chat: <><path {...soft} d="M3.500 6a2.500 2.500 0 012.500-2.500h8A2.500 2.500 0 0116.500 6v4a2.500 2.500 0 01-2.500 2.500H8l-4.500 3z" /><path d="M19.500 9.500a2 2 0 011 1.800V21l-4-3H11.500a2 2 0 01-2-2" /></>,
  flag: <><path {...soft} d="M5.500 4h13l-3 4.500 3 4.500h-13z" /><path d="M5.500 21.500V3" /></>,
  code: <><rect {...soft} x="2.500" y="4" width="19" height="16" rx="3" /><path d="M9 9l-3 3 3 3M15 9l3 3-3 3" /></>,
  cart: <><path {...soft} d="M6 7h15l-2 8H7.500z" /><path d="M2.500 3.500H5L7.500 15" /><circle cx="9" cy="19.500" r="1.500" /><circle cx="17.500" cy="19.500" r="1.500" /></>,
  sliders: <><path d="M3 6h9M18 6h3M3 12h3M12 12h9M3 18h9M18 18h3" /><circle {...soft} cx="15" cy="6" r="2.500" /><circle {...soft} cx="9" cy="12" r="2.500" /><circle {...soft} cx="15" cy="18" r="2.500" /></>,
  pause: <><circle {...soft} cx="12" cy="12" r="9.500" /><path d="M9.500 8.500v7M14.500 8.500v7" /></>,
  personCheck: <><circle {...soft} cx="9.500" cy="8" r="4" /><path {...soft} d="M2.500 20.500c.6-4 3.300-6.200 7-6.200 1.700 0 3.200.5 4.400 1.400l-2.400 4.800z" /><path d="M15 17.500l2.300 2.300 4.200-4.600" /></>,
  paid: <><circle {...soft} cx="12" cy="12" r="9.500" /><path d="M15 8.500h-4.500a1.750 1.750 0 000 3.500h3a1.750 1.750 0 010 3.500H9M12 6.500v2M12 15.500v2" /></>,
  headset: <><path d="M4 13v-1a8 8 0 0116 0v1M20 17.500c0 2-1.800 3-5 3" /><rect {...soft} x="3" y="12.500" width="4.500" height="6.500" rx="2" /><rect {...soft} x="16.500" y="12.500" width="4.500" height="6.500" rx="2" /></>,
  box: <><path {...soft} d="M12 2.500l8.500 4.700v9.600L12 21.500l-8.500-4.700V7.200z" /><path d="M3.500 7.200L12 12l8.500-4.800M12 12v9.500M7.700 4.900l8.600 4.800" /></>,
  bars: <><rect {...soft} x="3.500" y="12" width="4" height="8.500" rx="1.500" /><rect {...soft} x="10" y="8" width="4" height="12.500" rx="1.500" /><rect {...soft} x="16.500" y="3.500" width="4" height="17" rx="1.500" /></>,
  spark: <><path {...soft} d="M11 3c.8 4.6 2.9 6.7 7.500 7.500-4.600.8-6.7 2.900-7.500 7.500-.8-4.600-2.9-6.7-7.500-7.500C8.100 9.700 10.200 7.600 11 3z" /><path d="M19 16v5M16.500 18.500h5" /></>,
};
type Glyph = keyof typeof GLYPHS;

function Icon({ name, className }: { name: Glyph; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {GLYPHS[name]}
    </svg>
  );
}

const ROLE_ICONS: Glyph[] = ["decide", "chip", "shield", "team"];

/* Business leaders: deciding where AI should act. */
function Decide({ onTouch }: { onTouch: () => void }) {
  const [on, setOn] = useState([true, false, false, true]);
  const tasks: [string, Glyph][] = [["Book", "calendar"], ["Pay", "card"], ["Negotiate", "chat"], ["Finish tasks", "flag"]];
  const count = on.filter(Boolean).length;
  return (
    <div className="w-full max-w-[380px]">
      <p className="text-[14px] text-white/60">Where should an agent act for you?</p>
      <ul className="mt-3 space-y-2">
        {tasks.map(([t, icon], i) => (
          <li key={t}>
            <button
              type="button"
              role="switch"
              aria-checked={on[i]}
              onClick={() => { onTouch(); setOn(on.map((v, k) => (k === i ? !v : v))); }}
              className={cn(
                "flex min-h-[56px] w-full items-center gap-3 rounded-[14px] border py-2 pl-2 pr-4 text-left transition-[background-color,border-color,box-shadow,transform] duration-300 active:scale-[0.99]",
                on[i] ? "border-brand/50 bg-brand/10 shadow-[0_0_28px_-14px_var(--color-brand)]" : "border-white/10 bg-white/[0.03] hover:border-white/25",
              )}
            >
              <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center rounded-[10px] border transition-[background-color,border-color,color] duration-300", on[i] ? "border-brand-300/40 bg-brand/15 text-brand-300" : "border-white/10 bg-white/[0.04] text-white/55")}>
                <Icon name={icon} className="size-6" />
              </span>
              <span className="min-w-0 flex-1 text-[16px] font-medium text-white">{t}</span>
              <span className={cn("text-[13px]", on[i] ? "text-brand-300" : "text-white/55")}>{on[i] ? "Agent" : "Person"}</span>
              <span aria-hidden className={cn("relative h-6 w-10 shrink-0 rounded-full transition-colors duration-300", on[i] ? "bg-brand" : "bg-white/15")}>
                <span className={cn("absolute left-1 top-1 size-4 rounded-full bg-white transition-transform duration-300", on[i] && "translate-x-4")} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-3 text-[14px] tabular-nums text-brand-100">{count} of 4 handed to the agent</p>
    </div>
  );
}

/* Technology and data leaders: build, buy or govern. */
function Govern({ onTouch }: { onTouch: () => void }) {
  const reduce = useReducedMotion();
  const id = useId();
  const [pick, setPick] = useState(0);
  // drawn on a 400 x 360 board; the buttons are placed on the same board in per cent
  const nodes: { label: string; icon: Glyph; x: number; y: number; d: string }[] = [
    { label: "Build", icon: "code", x: 200, y: 48, d: "M200 136V72" },
    { label: "Buy", icon: "cart", x: 80, y: 312, d: "M157 225C128 250 92 246 80 288" },
    { label: "Govern", icon: "sliders", x: 320, y: 312, d: "M243 225C272 250 308 246 320 288" },
  ];
  const spin = (seconds: number, back = false) => (reduce ? {} : {
    animate: { rotate: back ? -360 : 360 },
    transition: { duration: seconds, repeat: Infinity, ease: "linear" as const },
  });
  return (
    <div className="relative aspect-[10/9] w-full max-w-[410px]">
      <svg aria-hidden viewBox="0 0 400 360" className="absolute inset-0 size-full" fill="none" strokeLinecap="round">
        <defs>
          <radialGradient id={`${id}-halo`}>
            <stop offset="0.3" stopColor="var(--color-brand)" stopOpacity="0.38" />
            <stop offset="1" stopColor="var(--color-brand)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-core`} cx="0.35" cy="0.25" r="0.9">
            <stop offset="0" stopColor="var(--color-teal-night)" />
            <stop offset="1" stopColor="var(--color-abyss)" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="190" r="155" fill={`url(#${id}-halo)`} />
        <g stroke="var(--color-brand-300)">
          <circle cx="200" cy="190" r="118" strokeOpacity="0.09" />
          <circle cx="200" cy="190" r="92" strokeOpacity="0.16" />
          {/* a full-size invisible circle keeps each group's centre on the core while it turns */}
          <motion.g {...spin(38)}>
            <circle cx="200" cy="190" r="92" stroke="none" />
            <path d="M200 98a92 92 0 0180 46" strokeOpacity="0.75" strokeWidth="1.5" />
            <circle cx="280" cy="144" r="3.500" fill="var(--color-brand-100)" stroke="none" />
          </motion.g>
          <motion.g {...spin(56, true)}>
            <circle cx="200" cy="190" r="118" stroke="none" />
            <path d="M200 308a118 118 0 01-102-59" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="98" cy="249" r="3" fill="var(--color-brand-300)" stroke="none" />
          </motion.g>
          <motion.g {...spin(26)}>
            <circle cx="200" cy="190" r="70" strokeOpacity="0.45" strokeDasharray="1.500 8" strokeWidth="2" />
          </motion.g>
        </g>
        {nodes.map((n, i) => (
          <g key={n.label}>
            <path d={n.d} stroke="var(--color-brand-300)" strokeOpacity="0.22" strokeWidth="1.3" />
            {i === pick && (
              <>
                <motion.path d={n.d} stroke="var(--color-brand)" strokeWidth="6" initial={{ opacity: 0 }} animate={{ opacity: 0.22 }} transition={{ duration: 0.4 }} />
                <motion.path d={n.d} stroke="var(--color-brand-300)" strokeWidth="2" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: EASE }} />
                {!reduce && (
                  <circle r="4.500" fill="var(--color-brand-100)">
                    <animateMotion path={n.d} dur="1.8s" repeatCount="indefinite" />
                  </circle>
                )}
              </>
            )}
          </g>
        ))}
        <circle cx="200" cy="190" r="54" fill={`url(#${id}-core)`} stroke="var(--color-brand-300)" strokeOpacity="0.65" strokeWidth="1.3" />
        <circle cx="200" cy="190" r="46" stroke="var(--color-brand-300)" strokeOpacity="0.14" />
      </svg>
      <div className="pointer-events-none absolute left-1/2 top-[52.8%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-brand-100">
        <Icon name="spark" className="size-8 text-brand-300" />
        <span className="text-[14px] font-semibold">Agent</span>
      </div>
      {nodes.map((n, i) => (
        <button
          key={n.label}
          type="button"
          aria-pressed={i === pick}
          onClick={() => { onTouch(); setPick(i); }}
          style={{ left: `${n.x / 4}%`, top: `${n.y / 3.6}%` }}
          className={cn(
            "absolute inline-flex min-h-12 -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border pl-3 pr-4 text-[15px] font-medium transition-[background-color,border-color,color,box-shadow] duration-300",
            i === pick
              ? "border-brand bg-brand text-on-brand shadow-[0_0_34px_-6px_var(--color-brand)]"
              : "border-white/15 bg-deep text-white/80 hover:border-brand-300/60 hover:text-white",
          )}
        >
          <Icon name={n.icon} className="size-[22px]" />
          {n.label}
        </button>
      ))}
    </div>
  );
}

/* Risk and compliance leaders: controls, audit and trust. */
function Audit() {
  const reduce = useReducedMotion();
  const rows: { who: string; what: string; icon: Glyph }[] = [
    { who: "Agent", what: "Booked", icon: "calendar" },
    { who: "Control", what: "Paused before paying", icon: "pause" },
    { who: "Person", what: "Approved the payment", icon: "personCheck" },
    { who: "Agent", what: "Paid", icon: "paid" },
  ];
  return (
    <div className="w-full max-w-[400px]">
      <p className="text-[14px] text-white/60">What the agent did, and who allowed it</p>
      <ol className="relative mt-4 space-y-3">
        <span aria-hidden className="absolute bottom-7 left-[21px] top-7 w-px bg-white/10" />
        <motion.span
          aria-hidden
          className="absolute bottom-7 left-[21px] top-7 w-px origin-top bg-gradient-to-b from-brand-300 via-gold-light to-brand-300"
          initial={reduce ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.3, duration: 1.8, ease: "linear" }}
        />
        {rows.map((r, i) => {
          const held = r.who !== "Agent";
          return (
            <motion.li
              key={r.what}
              initial={reduce ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.6, duration: 0.5, ease: EASE }}
              className="relative flex items-center gap-3"
            >
              <span aria-hidden className={cn("grid size-11 shrink-0 place-items-center rounded-[13px] border bg-abyss", held ? "border-gold-light/55 text-gold-light shadow-[0_0_26px_-10px_var(--color-gold-light)]" : "border-brand-300/55 text-brand-300 shadow-[0_0_26px_-10px_var(--color-brand)]")}>
                <Icon name={r.icon} className="size-[26px]" />
              </span>
              <span className={cn("flex min-h-[52px] min-w-0 flex-1 items-center justify-between gap-3 rounded-[14px] border px-4 py-2", held ? "border-gold-light/30 bg-gold-light/[0.06]" : "border-white/10 bg-white/[0.03]")}>
                <span className="text-[15px] font-medium text-white">{r.what}</span>
                <span className={cn("text-[13px]", held ? "text-gold-light" : "text-brand-300")}>{r.who}</span>
              </span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

/* Operations and customer leaders: teams working alongside agents. */
function Alongside() {
  const reduce = useReducedMotion();
  const lanes: [string, Glyph][] = [["Service", "headset"], ["Procurement", "box"], ["Finance", "bars"]];
  return (
    <div className="w-full max-w-[400px]">
      <ul className="space-y-5">
        {lanes.map(([l, icon], i) => (
          <motion.li
            key={l}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.5, ease: EASE }}
          >
            <p className="flex items-center gap-2.5 text-[15px] font-medium text-white">
              <span aria-hidden className="grid size-9 place-items-center rounded-[11px] border border-brand-300/35 bg-brand/10 text-brand-300"><Icon name={icon} className="size-[22px]" /></span>
              {l}
            </p>
            <div className="relative mt-2 flex h-12 items-center rounded-full border border-white/10 bg-white/[0.03] p-1">
              <span className="flex h-full items-center gap-1.5 rounded-full bg-brand pl-2.5 pr-3 text-[13px] font-medium text-on-brand">
                <Icon name="spark" className="size-[18px]" />Agent
              </span>
              <svg aria-hidden viewBox="0 0 100 24" preserveAspectRatio="none" className="h-6 min-w-0 flex-1" fill="none" strokeLinecap="round">
                <path d="M3 8H97" stroke="var(--color-brand-300)" strokeOpacity="0.18" vectorEffect="non-scaling-stroke" />
                <path d="M3 16H97" stroke="var(--color-gold-light)" strokeOpacity="0.18" vectorEffect="non-scaling-stroke" />
                {!reduce && (
                  <>
                    <motion.path d="M3 8H97" stroke="var(--color-brand-300)" strokeWidth="2" pathLength={1} initial={{ pathLength: 0.22, pathOffset: 0, opacity: 0 }} animate={{ pathOffset: [0, 0.78], opacity: [0, 1, 1, 0] }} transition={{ duration: 2.2, delay: i * 0.45, repeat: Infinity, ease: "easeInOut" }} />
                    <motion.path d="M97 16H3" stroke="var(--color-gold-light)" strokeWidth="2" pathLength={1} initial={{ pathLength: 0.22, pathOffset: 0, opacity: 0 }} animate={{ pathOffset: [0, 0.78], opacity: [0, 1, 1, 0] }} transition={{ duration: 2.2, delay: 1.1 + i * 0.45, repeat: Infinity, ease: "easeInOut" }} />
                  </>
                )}
              </svg>
              <span className="flex h-full items-center gap-1.5 rounded-full border border-gold-light/50 bg-deep pl-2.5 pr-3 text-[13px] font-medium text-gold-light">
                <Icon name="team" className="size-[18px]" />Your team
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function Scene({ kind, onTouch }: { kind: number; onTouch: () => void }) {
  switch (kind) {
    case 0: return <Decide onTouch={onTouch} />;
    case 1: return <Govern onTouch={onTouch} />;
    case 2: return <Audit />;
    default: return <Alongside />;
  }
}

export function Audience({ items }: { items: Item[] }) {
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(root, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [taken, setTaken] = useState(false);
  const [wide, setWide] = useState<boolean | null>(null);

  useEffect(() => {
    const q = window.matchMedia("(min-width: 64rem)");
    const read = () => setWide(q.matches);
    read();
    q.addEventListener("change", read);
    return () => q.removeEventListener("change", read);
  }, []);

  // only on desktop: on a phone a row opening by itself would move the page under the reader
  const playing = wide === true && inView && !taken && reduce === false;
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, active, items.length]);

  const take = () => setTaken(true);
  const scene = (
    <AnimatePresence mode="wait" initial={taken}>
      <motion.div
        key={active}
        className="flex w-full justify-center"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        <Scene kind={active} onTouch={take} />
      </motion.div>
    </AnimatePresence>
  );

  return (
    <div ref={root} className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-8">
      <ul className="space-y-3">
        {items.map((p, i) => {
          const on = i === active;
          return (
            <li
              key={p.title}
              className={cn(
                "relative overflow-hidden rounded-[16px] border transition-[background-color,border-color] duration-300",
                on ? "border-brand/50 bg-abyss" : "border-white/10 bg-white/[0.02] hover:border-brand-300/40 hover:bg-white/[0.04]",
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={on && wide === false ? `${uid}-scene` : undefined}
                  onClick={() => { take(); setActive(i); }}
                  className="flex w-full items-start gap-4 rounded-[16px] p-5 text-left focus-visible:-outline-offset-2 sm:p-6"
                >
                  <span className={cn("grid size-12 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color] duration-300", on ? "border-brand bg-brand text-on-brand" : "border-brand-300/30 text-brand-300")}>
                    <Icon name={ROLE_ICONS[i]} className="size-7" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[20px] font-semibold leading-snug text-white sm:text-[23px]">{p.title}</span>
                    <span className={cn("mt-1.5 block font-sans text-[16px] font-normal leading-[1.6] transition-colors duration-300", on ? "text-white/85" : "text-white/65")}>{p.text}</span>
                  </span>
                </button>
              </h3>
              {on && wide === false && (
                <div id={`${uid}-scene`} className="flex justify-center border-t border-white/10 px-4 py-6 sm:px-6">
                  {scene}
                </div>
              )}
              {on && playing && (
                <motion.span
                  aria-hidden
                  key={`bar-${active}`}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                />
              )}
            </li>
          );
        })}
      </ul>

      {wide !== false && (
        <div className="relative isolate hidden min-h-[440px] items-center justify-center overflow-hidden rounded-[20px] border border-white/10 bg-abyss p-8 lg:flex">
          <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000,transparent_85%)]" />
          <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[90px]" />
          {scene}
        </div>
      )}
    </div>
  );
}
