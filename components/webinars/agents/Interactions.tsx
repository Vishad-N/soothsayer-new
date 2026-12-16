"use client";

/**
 * Scroll and pointer interactions for the agents webinar page. All text is in the server HTML and
 * readable without JavaScript; these only change how it arrives. Reduced motion turns them off.
 */

import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { Item } from "@/data/webinars";

/** Reduced motion, but only after hydration: the server cannot know it, so the first render must not use it. */
function useStill() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
}

/* originkit.dev "Scroll Text Reveal": the sentence inks in word by word as it is scrolled. */

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  useEffect(() => setOn(!reduce), [reduce]);
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {on
        ? words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)
        : text}
    </p>
  );
}

/* The five takeaways as stops on one route. The line fills with the scroll and each stop lights as it is reached. */

function Stop({ item, n, last }: { item: Item; n: number; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  // stays lit once the stop has risen past the lower third of the screen, lit or not on the way back up
  const reached = useInView(ref, { margin: "100000px 0px -38% 0px" });
  const still = useStill();
  const lit = reached || still;
  return (
    <li ref={ref} className={cn("relative grid grid-cols-[48px_minmax(0,1fr)] gap-5 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-8", !last && "pb-12 sm:pb-16")}>
      <span
        aria-hidden
        className={cn(
          "relative z-10 grid size-12 place-items-center rounded-full border-2 font-mono text-[15px] tabular-nums transition-[background-color,border-color,color,transform] duration-500 sm:size-16 sm:text-[17px]",
          lit ? "scale-100 border-brand bg-brand text-on-brand" : "scale-90 border-line bg-white text-ink-mute",
        )}
      >
        {String(n).padStart(2, "0")}
      </span>
      <div className={cn("min-w-0 pt-1 transition-transform duration-500 sm:pt-2", lit ? "translate-x-0" : "translate-x-2")}>
        <h3 className="text-[23px] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[30px]">{item.title}</h3>
        <p className="mt-2.5 max-w-[560px] text-[16px] leading-[1.65] text-ink-soft sm:text-[18px]">{item.text}</p>
      </div>
    </li>
  );
}

export function TakeawayRoute({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.62", "end 0.75"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const still = useStill();
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className="absolute bottom-8 left-[23px] top-6 w-0.5 bg-line sm:left-[31px]" />
      <motion.span aria-hidden style={{ scaleY: still ? 1 : fill }} className="absolute bottom-8 left-[23px] top-6 w-0.5 origin-top bg-brand sm:left-[31px]" />
      {items.map((t, i) => <Stop key={t.title} item={t} n={i + 1} last={i === items.length - 1} />)}
    </ol>
  );
}

/* A register bar that appears once the hero's button has scrolled away and leaves when the form arrives. */

export function RegisterBar({ title, meta, href, label, heroId = "agents-hero" }: { title: string; meta: string; href: string; label: string; heroId?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const form = document.getElementById("register");
      const hero = document.getElementById(heroId);
      if (!form || !hero) return;
      const f = form.getBoundingClientRect();
      setShow(hero.getBoundingClientRect().bottom < 120 && f.top > window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [heroId]);
  return (
    <div
      inert={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 pl-3 pr-[68px] pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-300 ease-out sm:px-6",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-[760px] items-center justify-between gap-4 rounded-[14px] border border-white/15 bg-abyss/95 p-2 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md sm:pl-5">
        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-[15px] font-medium text-white">{title}</p>
          <p className="truncate text-[13px] text-white/65">{meta}</p>
        </div>
        <a href={href} className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-[9px] bg-brand px-6 text-[15px] font-medium text-on-brand transition-[background-color,transform] duration-150 hover:bg-brand-300 active:scale-[0.97] sm:w-auto">
          {label}
        </a>
      </div>
    </div>
  );
}
