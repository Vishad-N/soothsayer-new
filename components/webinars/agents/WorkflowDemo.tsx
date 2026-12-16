"use client";

/**
 * The hero's workflow: Book, Pay, Negotiate and Finish, with an approval card above them. With controls
 * on, the agent books and then waits for the visitor to approve the payment; with controls off it runs
 * straight through. It is an illustration: nothing is sent or stored.
 *
 * The server renders the waiting state, so without JavaScript or with reduced motion it reads as a
 * finished picture.
 */

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { DEMO_EVENT } from "./HeroRibbon";

type State = "waiting" | "running" | "done" | "stopped";

const STOPS = [
  { name: "Book", icon: <g><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></g> },
  { name: "Pay", icon: <path d="M12 2.5v19M16.5 6.5H10a3 3 0 000 6h4a3 3 0 010 6H7" /> },
  { name: "Negotiate", icon: <path d="M2.5 7.5l3-1.5 4 2 2.5-2 3 .5 3.500-.5 3 1.5v7l-3 1.500-4.500 4.500a1.500 1.500 0 01-2 0L5.500 14.500l-3-1zM12 6.500L8.500 10a1.600 1.600 0 002.300 2.300L13 10.500l5.500 5.500" /> },
  { name: "Finish", icon: <path d="M6 21.5V3.5M6 4.5h12l-2.500 4.500 2.500 4.500H6" /> },
];

/** How long the agent takes between two stops, in ms. */
const HOP = 900;

function say(status: string) {
  window.dispatchEvent(new CustomEvent(DEMO_EVENT, { detail: status }));
}

/** The wire between two stops: a plain arrow first, then the small neural meshes from the reference. */
function Link({ index, lit, flowing }: { index: number; lit: boolean; flowing: boolean }) {
  const left = [22, 50, 78];
  const mid = [6, 28, 50, 72, 94];
  return (
    <span
      aria-hidden
      className="absolute top-0 h-[var(--node)]"
      style={{ left: `calc(${index * 25 + 12.5}% + var(--node) / 2)`, width: "calc(25% - var(--node))" }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" fill="none" strokeLinecap="round">
        {index === 0 ? (
          <path d="M4 50H94" stroke="var(--color-brand-300)" strokeOpacity="0.25" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ) : (
          <g stroke="var(--color-brand-300)" className="transition-opacity duration-700" opacity={lit ? 0.42 : 0.2}>
            {left.flatMap((a) => mid.slice(1, 4).map((b) => <path key={`l${a}${b}`} d={`M10 ${a}L50 ${b}`} vectorEffect="non-scaling-stroke" />))}
            {left.flatMap((a) => mid.slice(1, 4).map((b) => <path key={`r${a}${b}`} d={`M50 ${b}L90 ${a}`} vectorEffect="non-scaling-stroke" />))}
            {/* zero-length strokes with round caps stay round however the box is stretched */}
            <path d={[...left.map((y) => `M10 ${y}h.01M90 ${y}h.01`), ...mid.map((y) => `M50 ${y}h.01`)].join("")} strokeWidth="5" vectorEffect="non-scaling-stroke" />
          </g>
        )}
        <motion.path
          d="M4 50H94"
          stroke="var(--color-brand-300)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={false}
          animate={{ opacity: lit ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />
      </svg>
      <svg viewBox="0 0 10 12" className={cn("absolute right-0 top-1/2 h-3 w-2.5 -translate-y-1/2 text-brand-300 transition-opacity duration-500", lit ? "opacity-100" : "opacity-40")} fill="currentColor">
        <path d="M0 0l10 6-10 6z" />
      </svg>
      {flowing && (
        <motion.span
          className="absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-brand-100 shadow-[0_0_12px_3px_var(--color-brand-300)]"
          initial={{ left: "0%", opacity: 0 }}
          animate={{ left: "92%", opacity: [0, 1, 1, 0] }}
          transition={{ duration: HOP / 1000, ease: "easeInOut" }}
        />
      )}
    </span>
  );
}

export function WorkflowDemo() {
  const reduce = useReducedMotion();
  // the server cannot know the motion preference, so the pulsing rings wait until after hydration
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const pulsing = mounted && !reduce;
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.5, once: true });
  const timers = useRef<number[]>([]);
  const touched = useRef(false);

  const [controls, setControls] = useState(true);
  const [state, setState] = useState<State>("waiting");
  /** Index of the last stop the agent has completed. */
  const [reached, setReached] = useState(0);
  const [hop, setHop] = useState<number | null>(null);

  const clear = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const travel = useCallback((from: number, to: number, end: State) => {
    clear();
    if (reduce) {
      setReached(to);
      setHop(null);
      setState(end);
      say(end);
      return;
    }
    setReached(from);
    setState("running");
    say("driving");
    for (let i = from; i < to; i++) {
      timers.current.push(window.setTimeout(() => setHop(i), (i - from) * HOP));
      timers.current.push(window.setTimeout(() => setReached(i + 1), (i - from + 1) * HOP));
    }
    timers.current.push(window.setTimeout(() => {
      setHop(null);
      setState(end);
      say(end);
    }, (to - from) * HOP));
  }, [reduce]);

  useEffect(() => {
    say("waiting");
    return clear;
  }, []);

  // Once, on arrival: play the booking so the visitor sees the agent stop and ask.
  useEffect(() => {
    if (!inView || touched.current || reduce !== false) return;
    setReached(-1);
    setState("running");
    const id = window.setTimeout(() => {
      setReached(0);
      timers.current.push(window.setTimeout(() => {
        setState("waiting");
        say("waiting");
      }, 700));
    }, 900);
    timers.current.push(id);
  }, [inView, reduce]);

  const act = (fn: () => void) => () => {
    touched.current = true;
    fn();
  };
  const restart = (withControls: boolean) => {
    if (withControls) {
      clear();
      setHop(null);
      setReached(0);
      setState("waiting");
      say("waiting");
    } else travel(0, 3, "done");
  };

  const card = {
    waiting: { title: "Approval required", sub: "Proceed?" },
    running: controls ? { title: reached < 1 ? "Agent working" : "Approved", sub: "Carrying on" } : { title: "Controls off", sub: "The agent is acting on its own" },
    done: controls ? { title: "Done", sub: "Paid, with your approval" } : { title: "Done", sub: "Paid. Nobody was asked" },
    stopped: { title: "Stopped", sub: "Nothing was paid" },
  }[state];
  const asking = state === "waiting";
  const approving = controls && (state !== "stopped");

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[640px] [--node:clamp(58px,17vw,74px)] sm:[--node:92px] lg:[--node:clamp(78px,7.4vw,98px)]">
      <div className="flex flex-col items-center">
        <button
          type="button"
          role="switch"
          aria-checked={controls}
          onClick={act(() => {
            setControls(!controls);
            restart(!controls);
          })}
          className={cn(
            "inline-flex min-h-12 items-center gap-3 rounded-full border px-6 text-[16px] font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-300 active:scale-[0.97] sm:px-7 sm:text-[17px]",
            controls
              ? "border-brand-300/80 bg-brand/10 text-brand-300 shadow-[0_0_28px_-6px_var(--color-brand),inset_0_0_18px_-10px_var(--color-brand-300)] hover:bg-brand/20"
              : "border-white/20 bg-white/[0.04] text-white/65 hover:border-brand-300/50 hover:text-white",
          )}
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 6h9M17 6h4M14.500 4v4M3 12h3M11 12h10M8.500 10v4M3 18h10M18 18h3M15.500 16v4" /></svg>
          {controls ? "With controls" : "Without controls"}
        </button>

        <span aria-hidden className={cn("relative h-10 w-3 text-brand-300 transition-opacity duration-500 sm:h-12", !controls && "opacity-25")}>
          <svg viewBox="0 0 12 48" preserveAspectRatio="none" className="absolute inset-0 size-full">
            <path d="M6 2V40" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" className={approving ? "animate-dash" : undefined} />
          </svg>
          <svg viewBox="0 0 12 10" className="absolute bottom-0 left-0 h-2.5 w-3" fill="currentColor"><path d="M0 0h12L6 10z" /></svg>
        </span>

        <div
          className={cn(
            "relative w-full max-w-[280px] rounded-[16px] border bg-white/[0.055] p-4 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 sm:p-5",
            asking ? "border-brand-300/45 shadow-[0_0_50px_-12px_var(--color-brand),0_24px_50px_-24px_rgb(0_0_0/0.9)]" : "border-white/12 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)]",
          )}
        >
          <div className="flex items-start gap-4">
            <span aria-hidden className="relative grid size-11 shrink-0 place-items-center rounded-full border border-brand-300/80 text-brand-300">
              {asking && pulsing && (
                <motion.span className="absolute inset-0 rounded-full border border-brand-300" animate={{ scale: [1, 1.55], opacity: [0.7, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
              )}
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                {state === "stopped" ? <path d="M7 7l10 10M17 7L7 17" /> : <path d="M5 12.5l4.5 4.5L19 7.5" />}
              </svg>
            </span>
            <div className="min-w-0 flex-1" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={card.title + card.sub}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="min-h-[46px] text-[15px] leading-[1.5] text-white"
                >
                  <p className="font-medium">{card.title}</p>
                  <p className="text-white/80">{card.sub}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-2 flex min-h-11 items-center gap-2">
                {asking ? (
                  <>
                    <button type="button" onClick={act(() => travel(0, 3, "done"))} className="min-h-11 flex-1 rounded-[10px] border border-brand-300/70 bg-brand text-[15px] font-medium text-on-brand shadow-[0_0_22px_-6px_var(--color-brand)] transition-[background-color,transform] duration-200 hover:bg-brand-300 active:scale-[0.97]">Approve</button>
                    <button type="button" aria-label="Decline" onClick={act(() => { clear(); setState("stopped"); say("stopped"); })} className="grid size-11 shrink-0 place-items-center rounded-[10px] text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                      <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </button>
                  </>
                ) : state !== "running" ? (
                  <button type="button" onClick={act(() => restart(controls))} className="min-h-11 flex-1 rounded-[10px] border border-white/20 text-[15px] font-medium text-white transition-[background-color,border-color,transform] duration-200 hover:border-brand-300/60 hover:bg-white/[0.06] active:scale-[0.97]">Replay</button>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* the branch from the card down to the two stops that need a person */}
        <span aria-hidden className={cn("relative block h-10 w-full text-brand-300 transition-opacity duration-500 sm:h-12", !controls && "opacity-25")}>
          <svg viewBox="0 0 100 48" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M50 2V22H37.5V42M50 22H62.5V42" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" className={approving ? "animate-dash" : undefined} />
          </svg>
          {[37.5, 62.5].map((x) => (
            <svg key={x} viewBox="0 0 12 10" className="absolute bottom-0 h-2.5 w-3 -translate-x-1/2" style={{ left: `${x}%` }} fill="currentColor"><path d="M0 0h12L6 10z" /></svg>
          ))}
        </span>
      </div>

      <div className="relative mt-1">
        {[0, 1, 2].map((i) => <Link key={i} index={i} lit={reached > i} flowing={hop === i} />)}
        <ol className="relative grid grid-cols-4" aria-label="What the agent does">
          {STOPS.map((s, i) => {
            const done = reached >= i;
            const held = asking && i === reached + 1;
            return (
              <li key={s.name} className="flex min-w-0 flex-col items-center">
                <span
                  className={cn(
                    "relative grid size-[var(--node)] place-items-center rounded-full border-[1.5px] bg-abyss/80 transition-[border-color,color,box-shadow,background-color] duration-500",
                    done
                      ? "border-brand-300 text-brand-100 shadow-[0_0_34px_-4px_var(--color-brand),inset_0_0_26px_-8px_var(--color-brand)]"
                      : "border-brand-300/45 text-brand-300/80 shadow-[0_0_22px_-10px_var(--color-brand),inset_0_0_20px_-12px_var(--color-brand)]",
                    held && "border-brand-300",
                  )}
                >
                  <span aria-hidden className={cn("absolute -inset-[5px] rounded-full border transition-colors duration-500", done ? "border-brand-300/30" : "border-brand-300/12")} />
                  {held && pulsing && (
                    <motion.span aria-hidden className="absolute -inset-[5px] rounded-full border border-brand-300" animate={{ scale: [1, 1.3], opacity: [0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
                  )}
                  <motion.svg aria-hidden viewBox="0 0 24 24" className="size-[42%]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" animate={{ scale: done && !reduce ? [1, 1.18, 1] : 1 }} transition={{ duration: 0.5 }}>
                    {s.icon}
                  </motion.svg>
                </span>
                <span className={cn("mt-3 text-[13px] font-medium transition-colors duration-500 sm:text-[16px]", done ? "text-white" : "text-white/75")}>{s.name}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
