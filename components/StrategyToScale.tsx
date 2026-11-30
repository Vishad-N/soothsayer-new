"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { STRATEGY } from "@/data/content";
import { cn, linkProps } from "@/lib/cn";
import { ArrowRight, LINE_ICONS } from "./ui/Icons";
import { Reveal } from "./ui/Reveal";
import { SceneDefs, StageScene, type SceneName } from "./strategy/StageScenes";

const ROTATE_MS = 4400;
const EASE = [0.23, 1, 0.32, 1] as const;
const INSTANT = { duration: 0 };

/** The threads of governance, named as on the Responsible AI & Governance capability. */
const THREADS = ["Bias & Fairness Testing", "Security & Privacy", "Risk Management", "Compliance & Auditability"];

const STAGES = STRATEGY.steps;
const N = STAGES.length;

/**
 * "Enterprise AI. From Strategy to Scale." The idea it has to show: Responsible AI &
 * Governance is not a sixth step or a banner, it runs underneath every stage from
 * Discover to Scale.
 *
 * Desktop: five stage columns standing on one continuous governance layer. Four
 * unbroken threads cross all five, with a checkpoint under every stage, and the
 * highlighted column runs from the stage straight down through the layer.
 * Smaller screens: the governance layer becomes the enclosure that holds all five.
 */
export function StrategyToScale() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const inView = useInView(panel, { amount: 0.25 });
  const seen = useInView(panel, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();
  const running = inView && !reduce;

  // walk Discover → Scale on its own until the visitor takes over
  useEffect(() => {
    if (!running || held) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % N), ROTATE_MS);
    return () => clearTimeout(t);
  }, [active, running, held]);

  const shown = reduce || seen;

  return (
    <section id="services" aria-labelledby="strategy-title" className="relative overflow-hidden bg-white pb-16 pt-20 lg:pb-20 lg:pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/3 size-[520px] rounded-full bg-brand-100/70 blur-[120px]" />
        <div className="absolute -right-40 -top-20 size-[420px] rounded-full bg-brand-100/50 blur-[120px]" />
      </div>
      <SceneDefs />

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <p className="eyebrow text-ink-soft">How We Work</p>
          <h2 id="strategy-title" className="h-section mt-4">
            Enterprise AI. From Strategy
            <br className="hidden sm:block" /> to Scale.
          </h2>
          <p className="mx-auto mt-5 max-w-[640px] text-[15px] leading-[1.65] text-ink-soft sm:text-base">{STRATEGY.body}</p>
        </Reveal>

        <div
          ref={panel}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
          onFocusCapture={() => setHeld(true)}
          onBlurCapture={() => setHeld(false)}
          className="relative isolate mt-12 flex flex-col rounded-[22px] bg-[#0b2a35] p-3 shadow-[0_40px_80px_-44px_rgb(6_35_46/0.6)] lg:mt-16 lg:bg-transparent lg:p-0 lg:shadow-none"
        >
          {/* ------------------------------------------------ the five stages */}
          <ol aria-label="Delivery stages, from Discover to Scale" className="order-2 mt-3 grid gap-3 sm:grid-cols-2 lg:order-1 lg:mt-0 lg:grid-cols-5 lg:gap-0">
            {STAGES.map((s, i) => {
              const on = i === active;
              return (
                <motion.li
                  key={s.key}
                  className="relative flex last:sm:col-span-2 lg:px-1.5 lg:last:col-span-1"
                  initial={{ opacity: 0, y: 22 }}
                  animate={shown ? { opacity: 1, y: 0 } : undefined}
                  transition={reduce ? INSTANT : { duration: 0.55, delay: i * 0.09, ease: EASE }}
                >
                  <article
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={cn(
                      "relative flex w-full flex-col overflow-hidden rounded-[16px] border bg-white transition-[border-color,box-shadow] duration-300",
                      on ? "border-brand shadow-lift ring-4 ring-brand/15" : "border-line shadow-card",
                    )}
                  >
                    <div className={cn("relative px-2 pt-2 transition-colors duration-300", on ? "bg-[linear-gradient(180deg,#e3f7fc,#f7fdfe)]" : "bg-[linear-gradient(180deg,#f3f8f9,#ffffff)]")}>
                      <StageScene name={s.key as SceneName} play={on && running} className="mx-auto h-auto w-full max-w-[280px]" />
                    </div>
                    <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                      <span aria-hidden className="font-mono text-[12px] font-medium tracking-[0.18em] text-[#007a96]">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="mt-1 font-display text-[22px] font-semibold leading-tight tracking-[-0.01em] text-ink">
                        <a {...linkProps(s.href)} className="group inline-flex min-h-11 items-center gap-2 transition-colors hover:text-[#007a96]">
                          {s.title}
                          <ArrowRight className="size-4 text-brand transition-transform duration-200 ease-out group-hover:translate-x-1" />
                        </a>
                      </h3>
                      <p className="text-[14.5px] leading-[1.6] text-ink-soft">{s.body}</p>
                    </div>
                  </article>
                  {/* flow from this stage to the next */}
                  {i < N - 1 && (
                    <span aria-hidden className="absolute -right-3 top-[62px] z-30 hidden size-6 place-items-center rounded-full border border-brand/40 bg-white text-brand shadow-card lg:grid">
                      <ArrowRight className="size-3.5" />
                    </span>
                  )}
                </motion.li>
              );
            })}
          </ol>

          {/* ---------------- connectors: each card plugged into the governance layer */}
          <div aria-hidden className="relative z-10 order-2 hidden h-12 grid-cols-5 lg:grid">
            {STAGES.map((s, i) => {
              const on = i === active;
              return (
                <div key={s.key} className="relative flex justify-center">
                  <motion.span
                    className="absolute inset-y-0 flex w-1 justify-center"
                    style={{ originY: 0 }}
                    initial={{ scaleY: 0 }}
                    animate={shown ? { scaleY: 1 } : undefined}
                    transition={reduce ? INSTANT : { duration: 0.45, delay: 0.55 + i * 0.09, ease: EASE }}
                  >
                    <span className={cn("h-full w-1 rounded-full transition-[transform,background-color] duration-300 ease-out", on ? "bg-brand" : "scale-x-50 bg-brand/30")} />
                  </motion.span>
                  {on && running && (
                    <motion.span
                      className="absolute top-0 h-3.5 w-1 rounded-full bg-brand-100"
                      animate={{ y: [2, 30], opacity: [0, 1, 0] }}
                      transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {/* the port on the card's bottom edge, and the one on the layer's top edge */}
                  <Port className="-top-[7px]" on={on} />
                  <Port className="-bottom-[5px]" on={on} />
                </div>
              );
            })}
          </div>

          {/* --------------------------------------------- the governance layer */}
          <div className="relative order-1 overflow-hidden lg:order-3 lg:mx-1.5 lg:rounded-[16px] lg:bg-[linear-gradient(180deg,#0f4150_0%,#0a2a35_55%,#071f28_100%)] lg:shadow-[0_40px_80px_-44px_rgb(6_35_46/0.75)]">
            <div aria-hidden className="absolute inset-0 hidden opacity-[0.12] [background-image:radial-gradient(#6fdcf0_1px,transparent_1.2px)] [background-size:18px_18px] lg:block" />
            <span aria-hidden className="absolute inset-x-0 top-0 hidden h-[3px] bg-brand lg:block" />

            <div className="relative flex flex-col items-start gap-4 px-3 py-4 sm:flex-row sm:items-center sm:gap-5 lg:px-7 lg:pb-4 lg:pt-6">
              <span aria-hidden className="relative grid size-14 shrink-0 place-items-center">
                {running && (
                  <motion.span
                    className="absolute inset-1 rounded-full border border-brand-300"
                    animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <span className="relative grid size-12 place-items-center rounded-full bg-brand text-white shadow-[0_0_0_6px_rgb(0_180_216/0.18)]">
                  <LINE_ICONS.framework className="size-[22px]" />
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.01em] text-white lg:text-[26px]">Responsible AI &amp; Governance</h3>
                <p className="mt-1 text-[15px] leading-[1.55] text-white/80">Every stage, every system. Embedded from the first use case, not added at the end.</p>
              </div>
              <a
                {...linkProps("/capabilities/responsible-ai-governance")}
                className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-brand-300/40 bg-white/[0.06] px-5 text-[14px] font-medium text-white transition-[background-color,border-color,transform] duration-200 ease-out hover:border-brand-300 hover:bg-white/[0.12] active:scale-[0.97]"
              >
                How we govern AI
                <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </a>
            </div>

            {/* smaller screens: the threads as a set, wrapped around all the stages */}
            <ul className="relative grid gap-2 px-3 pb-2 xs:grid-cols-2 lg:hidden">
              {THREADS.map((t) => (
                <li key={t} className="flex items-center gap-2.5 rounded-[10px] border border-brand-300/25 bg-white/[0.06] px-3 py-2.5 text-[13.5px] leading-snug text-white">
                  <Check lit />
                  {t}
                </li>
              ))}
            </ul>
            <p className="relative px-3 pt-2 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300 lg:hidden">Applied at every stage below</p>

            {/* desktop: four unbroken threads with a checkpoint under every stage */}
            <ul className="relative hidden pb-5 lg:block">
              {THREADS.map((t, row) => (
                <li key={t} className="relative pt-2.5">
                  <p className="relative z-10 mx-7 w-fit text-[12.5px] font-medium tracking-[0.02em] text-brand-100">
                    {t}
                    <span className="sr-only">: applied at every stage from Discover to Scale</span>
                  </p>
                  <div aria-hidden className="relative -mx-1.5 mt-1 grid h-6 grid-cols-5 items-center">
                    <motion.span
                      className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-[linear-gradient(90deg,rgb(111_220_240/0.15),rgb(111_220_240/0.75)_10%,rgb(111_220_240/0.75)_90%,rgb(111_220_240/0.15))]"
                      style={{ originX: 0 }}
                      initial={{ scaleX: 0 }}
                      animate={shown ? { scaleX: 1 } : undefined}
                      transition={reduce ? INSTANT : { duration: 1.1, delay: 0.75 + row * 0.12, ease: [0.77, 0, 0.175, 1] }}
                    />
                    {/* a light that sweeps the whole way, Discover to Scale */}
                    {running && (
                      <motion.span
                        className="absolute inset-y-0 left-0 flex w-full items-center"
                        animate={{ x: ["-14%", "100%"] }}
                        transition={{ duration: 3.8, repeat: Infinity, delay: 1.8 + row * 0.45, ease: "linear" }}
                      >
                        <span className="block h-[3px] w-[14%] rounded-full bg-[linear-gradient(90deg,transparent,#d9f5fb)] shadow-[0_0_10px_rgb(111_220_240/0.8)]" />
                      </motion.span>
                    )}
                    {STAGES.map((s, i) => (
                      <motion.span
                        key={s.key}
                        className="relative flex justify-center"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={shown ? { opacity: 1, scale: 1 } : undefined}
                        transition={reduce ? INSTANT : { duration: 0.35, delay: 0.95 + i * 0.16 + row * 0.12, ease: EASE }}
                      >
                        <Check lit={i === active} />
                      </motion.span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>

            <div aria-hidden className="relative hidden items-center gap-3 border-t border-white/10 px-7 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-300 lg:flex">
              {STAGES[0].title}
              <span className="h-px flex-1 bg-brand-300/40" />
              One governance layer
              <span className="h-px flex-1 bg-brand-300/40" />
              {STAGES[N - 1].title}
            </div>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-[640px] text-center text-base leading-[1.65] text-ink-soft lg:text-[15px]">{STRATEGY.footnote}</p>
      </div>
    </section>
  );
}

/** Where a connector meets a card or the governance layer. */
function Port({ on, className }: { on: boolean; className: string }) {
  return (
    <span
      className={cn(
        "absolute size-3 rounded-full border-2 transition-[background-color,border-color,box-shadow] duration-300",
        on ? "border-white bg-brand shadow-[0_0_0_3px_rgb(0_180_216/0.35)]" : "border-brand/45 bg-white",
        className,
      )}
    />
  );
}

/** A governance checkpoint. */
function Check({ lit }: { lit?: boolean }) {
  return (
    <span aria-hidden className={cn("grid size-5 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,box-shadow] duration-300", lit ? "border-brand-100 bg-brand shadow-[0_0_0_4px_rgb(0_180_216/0.25)]" : "border-brand-300/70 bg-[#0c303c]")}>
      <svg viewBox="0 0 12 12" className={cn("size-3", lit ? "text-white" : "text-brand-300")} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.500 6.300l2.300 2.300 4.700-5" />
      </svg>
    </span>
  );
}
