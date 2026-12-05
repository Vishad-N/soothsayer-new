"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

const EASE = [0.23, 1, 0.32, 1] as const;

/* ------------------------------------------- Why Soothsayer: the thread --- */

/** The first sentence of a statement leads; the rest follows it. The words are unchanged. */
const split = (text: string) => {
  const m = text.match(/^(.+?[.!?])\s+(?=[A-Z])([\s\S]+)$/);
  return m ? [m[1], m[2]] : [text, ""];
};

/**
 * No boxes: one line of light runs down the middle and fills as the reader scrolls. Statements take
 * turns either side of it, each facing a very large numeral.
 */
export function WhyThread({ blocks }: { blocks: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <MotionConfig reducedMotion="user">
      <ol ref={ref} className="relative mt-14 lg:mt-20">
        <span aria-hidden className="absolute bottom-0 left-[11px] top-0 w-px bg-white/12 lg:left-1/2" />
        <motion.span aria-hidden style={{ scaleY: fill }} className="absolute bottom-0 left-[10px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-brand-100 via-brand to-brand/30 motion-reduce:!transform-none lg:left-[calc(50%-1px)]" />
        {blocks.map((b, i) => {
          const [lead, rest] = split(b);
          const flip = i % 2 === 1;
          return (
            <li key={b.slice(0, 32)} className="relative grid pb-16 pl-12 last:pb-2 lg:grid-cols-2 lg:gap-x-28 lg:pb-24 lg:pl-0">
              {/* the node where this statement meets the line */}
              <motion.span
                aria-hidden
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                transition={{ type: "spring", duration: 0.6, bounce: 0.35 }}
                className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-brand-300/60 bg-deep lg:left-[calc(50%-12px)] lg:top-5"
              >
                <span className="size-2.5 rounded-full bg-brand-300 shadow-[0_0_14px_3px_rgb(0_180_216/0.7)]" />
              </motion.span>

              <motion.span
                aria-hidden
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.8, ease: EASE }}
                className={cn(
                  "select-none bg-gradient-to-b from-brand-300 to-brand/0 bg-clip-text font-display text-[72px] font-bold leading-none tracking-[-0.05em] text-transparent lg:row-start-1 lg:text-[190px] lg:leading-[0.82]",
                  flip ? "lg:col-start-1 lg:justify-self-end" : "lg:col-start-2",
                )}
              >
                {i + 1}
              </motion.span>

              <motion.div
                initial={{ opacity: 0, x: flip ? 32 : -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
                className={cn("mt-3 max-w-[500px] lg:row-start-1 lg:mt-0", flip ? "lg:col-start-2" : "lg:col-start-1 lg:justify-self-end lg:text-right")}
              >
                <p className="font-display text-[23px] font-semibold leading-[1.3] tracking-[-0.01em] text-white sm:text-[30px]">{lead}</p>
                {rest && <p className="mt-4 text-base leading-[1.75] text-white/75 sm:text-[17px]">{rest}</p>}
              </motion.div>
            </li>
          );
        })}
      </ol>
    </MotionConfig>
  );
}

/* ------------------------------------ How we deliver it: expanding panels --- */

/** One step is open at a time in a single low band: side by side on desktop, stacked on phones. */
export function Panels({ steps }: { steps: { label: string; text: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className="mt-10 flex flex-col gap-2.5 [container-type:inline-size] lg:h-[250px] lg:flex-row">
      {steps.map((s, i) => {
        const on = i === open;
        return (
          <li
            key={s.label}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
            className={cn(
              "relative min-w-0 overflow-hidden rounded-[16px] border transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none lg:basis-0",
              on ? "border-transparent bg-[#f7fcfd] text-ink lg:grow-[3.4]" : "border-white/12 bg-white/[0.05] text-white lg:grow",
            )}
          >
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`step-${i}`}
                onClick={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left focus-visible:!outline-offset-[-4px] lg:block lg:px-[22px] lg:pt-[18px]"
              >
                <span aria-hidden className={cn("font-display text-[34px] font-bold leading-none tracking-[-0.03em] transition-colors lg:block lg:text-[44px]", on ? "text-[#007a96]" : "text-brand-300")}>{i + 1}</span>
                {/* the name sits at the foot of a closed panel and under the numeral of the open one */}
                <span className={cn("text-[17px] font-semibold leading-snug lg:absolute lg:left-[22px] lg:right-3", on ? "lg:top-[76px] lg:text-[21px]" : "lg:bottom-5")}>{s.label}</span>
              </button>
            </h3>
            <div id={`step-${i}`} aria-hidden={!on} className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:block", on ? "grid-rows-[1fr] opacity-100 lg:delay-150" : "grid-rows-[0fr] opacity-0")}>
              {/* a fixed width on desktop, so the words never re-wrap while the panel grows */}
              <div className="min-h-0 overflow-hidden lg:w-[calc((100cqw-40px)*3.4/7.4)]">
                <p className="px-5 pb-5 text-base leading-[1.65] text-ink-soft lg:px-[22px] lg:pt-[44px]">{s.text}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
