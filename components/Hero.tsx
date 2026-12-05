"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HERO } from "@/data/content";
import { cn, linkProps } from "@/lib/cn";
import { KeycapButton } from "./ui/KeycapButton";
import { HeroArt } from "./hero/HeroArt";
import { useAfterLoad } from "./hero/useAfterLoad";
import dynamic from "next/dynamic";

/* the cloth is background: its code and its set-up wait until the page is usable */
const BeadCloth = dynamic(() => import("./ui/BeadCloth").then((m) => m.BeadCloth), { ssr: false });

const ROTATE_MS = 6500;
const REDUCE = "(prefers-reduced-motion: reduce)";
const watchReduce = (onChange: () => void) => {
  const m = matchMedia(REDUCE);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
};

export function Hero() {
  /* false on the server and on first render, so the two always match */
  const reduce = useSyncExternalStore(watchReduce, () => matchMedia(REDUCE).matches, () => false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const cloth = useAfterLoad(900);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % HERO.pillars.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [active, paused, reduce]);

  const words = HERO.title.split(" ");

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden bg-abyss text-white"
      aria-labelledby="hero-title"
      data-bead-host
    >
      {/* Background: deep teal wash, bead cloth rising behind the art, glow */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_75%_40%,#0b323a_0%,#061f26_45%,#04141a_78%)]" />
        {/* the cloth fades out toward the copy so the headline stays calm */}
        {/* phones never show the cloth, so they never fetch it */}
        {cloth && matchMedia("(min-width: 640px)").matches && (
          <div className="cloth-in absolute inset-0">
            <BeadCloth className="absolute inset-0 hidden opacity-75 sm:block [mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.2)_32%,#000_66%)]" />
          </div>
        )}
        {/* scrims: calm the top (nav), the copy column and the bottom (pillar row) so text keeps its contrast */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(4,20,26,0.6)_0%,rgba(4,20,26,0.25)_45%,transparent_70%)] sm:block" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,20,26,0.5)_0%,transparent_20%,transparent_58%,rgba(4,20,26,0.88)_100%)]" />
        <div className="absolute -right-40 top-1/4 size-[640px] rounded-full bg-brand/10 blur-[140px]" />
      </div>

      <div className="container-page relative flex lg:static min-h-[660px] sm:min-h-[720px] flex-col pt-20 lg:min-h-[800px] lg:pt-24">
        <div className="grid flex-1 items-center gap-10 py-14 lg:py-0">
          <div className="relative z-10 max-w-[700px] lg:mt-[55px]">
            <p className="intro-rise eyebrow gap-2.5 text-base text-brand sm:text-lg [&::before]:size-3">
              {HERO.eyebrow}
            </p>

            <h1
              id="hero-title"
              className="mt-3.5 text-[34px] leading-[1.1] font-semibold tracking-[-0.02em] xs:text-[46px] sm:text-[56px] lg:text-[65px] lg:leading-[1.05]"
            >
              {words.map((w, i) => (
                <span key={i} className="-mb-[0.1em] inline-block overflow-hidden align-top">
                  <span className={cn("intro-word inline-block pb-[0.18em]", i >= words.indexOf("from") && "bg-gradient-to-b from-brand-100 from-25% to-brand bg-clip-text text-transparent")} style={{ animationDelay: `${i * 0.035}s` }}>
                    {w}
                    {i < words.length - 1 && " "}
                  </span>
                </span>
              ))}
            </h1>

            <p className="intro-rise mt-6 max-w-[600px] text-[17px] leading-[1.4] text-white/85 lg:text-xl lg:leading-[1.4]">
              {HERO.body}
            </p>

            <div className="intro-rise mt-7" style={{ animationDelay: "0.1s" }}>
              <KeycapButton href={HERO.cta.href} fullWidthMobile>{HERO.cta.label}</KeycapButton>
            </div>
          </div>

        <motion.div
          style={{ y: artY }}
          className="relative -mx-4 sm:mx-0 lg:pointer-events-none lg:absolute lg:right-[1.5vw] lg:top-[132px] lg:w-[50vw] lg:max-w-[820px]"
        >
          {/* a soft shadow between the cloth and the drawing, so the drawing reads clearly */}
          <div aria-hidden className="absolute -inset-x-[8%] -inset-y-[10%] hidden bg-[radial-gradient(closest-side,rgba(4,20,26,0.72)_40%,rgba(4,20,26,0.4)_70%,transparent)] sm:block" />
          <HeroArt active={active} still={reduce} />
        </motion.div>
        </div>

        {/* the three services drive the drawing; each line fills while its scene is on screen */}
        <ul
          className="relative z-10 grid gap-3 pb-10 sm:grid-cols-3 sm:gap-[18px] lg:pb-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {HERO.pillars.map((p, i) => (
            <li key={p.label}>
              <span aria-hidden className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                {i === active && (
                  <span
                    key={`${active}-${paused}`}
                    className={cn("absolute inset-0 origin-left bg-gradient-to-r from-brand to-brand-100", !reduce && !paused && "hero-fill")}
                    style={{ animationDuration: `${ROTATE_MS}ms` }}
                  />
                )}
              </span>
              <a
                {...linkProps(p.href)}
                onFocus={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-current={i === active}
                className={cn(
                  "flex min-h-11 items-center pt-1 text-base font-semibold transition-colors duration-300 sm:min-h-[60px] lg:text-lg",
                  i === active ? "text-white" : "text-white/65 hover:text-white",
                )}
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
