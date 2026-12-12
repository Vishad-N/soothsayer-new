"use client";

import { motion } from "framer-motion";
import { AVANTIQ_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { box, iso, planeMatrix } from "@/lib/iso";
import { Breadcrumb } from "../../services/ServicePage";
import { EASE, Ico, loop, useCycle, useStage } from "../kit";
import { GOLD, Logo, PALE, Tile } from "./brand";
import { AgentBackdrop } from "./AgentBackdrop";
import { HeroBackdrop } from "./HeroBackdrop";

function Slab({ x, y, z, w, d, h, top, left = "url(#av-l)", right = "url(#av-r)", lit }: {
  x: number; y: number; z: number; w: number; d: number; h: number; top: string; left?: string; right?: string; lit?: boolean;
}) {
  const b = box(x, y, z, w, d, h);
  const edge = lit ? "#FFF3B0" : PALE;
  return (
    <g strokeLinejoin="round" strokeWidth="1">
      <polygon points={b.left} fill={left} stroke={edge} strokeOpacity="0.12" />
      <polygon points={b.right} fill={right} stroke={edge} strokeOpacity="0.1" />
      <polygon points={b.top} fill={top} stroke={edge} strokeOpacity={lit ? 0.9 : 0.5} strokeWidth="1.3" />
    </g>
  );
}

/**
 * Different applications (different shapes, different heights) standing on one long foundation.
 * Build raises them, Govern draws the guarded ring around them, Operate lights the single view.
 * World x runs down-right, so equal and opposite x and y offsets lay the foundation out flat.
 */
function Estate({ beat, play, seen }: { beat: number; play: boolean; seen: boolean }) {
  // positions along the screen's horizontal axis
  const apps = [
    { u: -300, h: 62, s: 62, icon: "docs" },
    { u: -150, h: 104, s: 58, icon: "bank" },
    { u: 0, h: 74, s: 74, icon: "agent" },
    { u: 150, h: 122, s: 54, icon: "factory" },
    { u: 300, h: 56, s: 66, icon: "cart" },
  ].map((a) => ({ ...a, x: a.u * 0.577, y: -a.u * 0.577 }));

  return (
    <svg viewBox="-520 -250 1040 400" className="h-auto w-full" role="img" aria-label="Five different agent applications standing on one shared foundation, inside a governed boundary, reporting to one view">
      <defs>
        <linearGradient id="av-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3A7A6E" /><stop offset="1" stopColor="#1F4A42" /></linearGradient>
        <linearGradient id="av-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#357568" /><stop offset="1" stopColor="#1B443D" /></linearGradient>
        <linearGradient id="av-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1D4A43" /><stop offset="1" stopColor="#0F2622" /></linearGradient>
        <linearGradient id="av-gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2BE00" /><stop offset="1" stopColor="#B98F00" /></linearGradient>
        <linearGradient id="av-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFA200" /><stop offset="1" stopColor="#8A6A00" /></linearGradient>
        <linearGradient id="av-deck" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2F6A60" /><stop offset="0.5" stopColor="#4F8F82" /><stop offset="1" stopColor="#2F6A60" /></linearGradient>
        <linearGradient id="av-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B4A42" /><stop offset="1" stopColor="#0C201D" /></linearGradient>
        <linearGradient id="av-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A5C53" /><stop offset="1" stopColor="#14302B" /></linearGradient>
        <radialGradient id="av-shadow"><stop offset="0" stopColor="#06130F" stopOpacity="0.55" /><stop offset="1" stopColor="#06130F" stopOpacity="0" /></radialGradient>
        <linearGradient id="av-app" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#78B5A6" /><stop offset="1" stopColor="#3F8174" /></linearGradient>
        <linearGradient id="av-lit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE066" /><stop offset="1" stopColor="#FFCB05" /></linearGradient>
        <radialGradient id="av-floor"><stop offset="0" stopColor={PALE} stopOpacity="0.14" /><stop offset="1" stopColor={PALE} stopOpacity="0" /></radialGradient>
      </defs>

      {/* a gradient, not a blur filter: filters are recalculated as the art above them moves */}
      <ellipse cx="0" cy="62" rx="480" ry="92" fill="url(#av-floor)" />

      {/* the governed boundary */}
      <motion.ellipse cx="0" cy="18" rx="476" ry="118" fill="none" stroke={beat === 1 ? GOLD : PALE} strokeWidth={beat === 1 ? 2.4 : 1.4} strokeDasharray="6 10"
        initial={{ opacity: 0 }} animate={seen ? { opacity: beat === 1 ? 1 : 0.3 } : undefined} transition={{ duration: 0.6 }} />
      {beat === 1 && play && (
        <motion.circle r="6" fill={GOLD} className="animate-travel" style={{ offsetPath: 'path("M-476 18a476 118 0 1 0 952 0a476 118 0 1 0 -952 0")' }} />
      )}

      {/* the one view */}
      <motion.g initial={{ opacity: 0, y: -18 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.9, ease: EASE }}>
        <rect x="-112" y="-244" width="224" height="62" rx="14" fill="url(#av-card)" stroke={beat === 2 ? GOLD : PALE} strokeWidth={beat === 2 ? 2.4 : 1} strokeOpacity={beat === 2 ? 1 : 0.35} />
        <path d="M-98 -243.500H98" stroke={PALE} strokeOpacity="0.45" />
        {[14, 24, 18, 32, 26, 38].map((v, i) => (
          <motion.rect key={i} x={-90 + i * 17} y={-196 - v} width="10" height={v} rx="3" fill={GOLD} style={{ transformBox: "fill-box" as const, transformOrigin: "bottom" }}
            {...loop(play && beat === 2, { scaleY: [0.4, 1, 0.4] }, { scaleY: 1 }, { duration: 1.6, delay: i * 0.12 })} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}><circle cx="28" cy={-228 + i * 16} r="4" fill={i === 1 ? GOLD : PALE} /><rect x="40" y={-231 + i * 16} width={[54, 40, 48][i]} height="6" rx="3" fill={PALE} opacity="0.55" /></g>
        ))}
      </motion.g>
      {apps.map((a) => {
        const [px, py] = iso(a.x, a.y, a.h + 34);
        return <path key={a.u} d={`M${px.toFixed(1)} ${(py - 10).toFixed(1)}C${px.toFixed(1)} -150 ${(px * 0.2).toFixed(1)} -140 ${(px * 0.14).toFixed(1)} -182`} fill="none" stroke={beat === 2 ? GOLD : PALE} strokeOpacity={beat === 2 ? 0.9 : 0.2} strokeDasharray="3 8" className={beat === 2 && play ? "animate-dash" : undefined} />;
      })}

      {/* one foundation: a single long bar lying along the horizontal */}
      <motion.g initial={{ opacity: 0, y: 24 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
        <path d="M-420 22L-370 -6H370L420 22L370 50H-370Z" fill="url(#av-deck)" stroke={PALE} strokeOpacity="0.5" />
        <path d="M-420 22L-370 50H370L420 22V46L370 74H-370L-420 46Z" fill="url(#av-front)" stroke={PALE} strokeOpacity="0.2" />
        <path d="M-420 22L-370 50H370L420 22" fill="none" stroke={GOLD} strokeOpacity="0.8" strokeWidth="1.6" />
        {["identity", "shield", "model", "eye", "trace", "gauge"].map((n, i) => (
          <g key={n} transform={`translate(${-262 + i * 100} 52)`} color={GOLD}><svg width="18" height="18"><Ico name={n} className="size-full" /></svg></g>
        ))}
      </motion.g>

      {apps.map((a, i) => {
        const [cx, cy] = iso(a.x, a.y, 22 + a.h);
        return (
          <motion.g key={a.u} initial={{ opacity: 0, y: -50 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.35 + i * 0.12, ease: EASE }}>
            <motion.g {...loop(play && beat === 0, { y: [0, -10, 0] }, { y: 0 }, { duration: 1.6, delay: i * 0.14 })}>
              <ellipse cx={iso(a.x, a.y, -6)[0]} cy={iso(a.x, a.y, -6)[1] + 4} rx={a.s * 1.05} ry={a.s * 0.5} fill="url(#av-shadow)" />
              <Slab x={a.x - a.s / 2} y={a.y - a.s / 2} z={-6} w={a.s} d={a.s} h={a.h} top={i === 2 ? "url(#av-lit)" : "url(#av-app)"} left={i === 2 ? "url(#av-gl)" : undefined} right={i === 2 ? "url(#av-gr)" : undefined} lit={beat === 0} />
              <g transform={planeMatrix(cx, cy - 22 + 28)}><circle r={a.s * 0.26} fill="none" stroke={PALE} strokeOpacity="0.55" strokeWidth="2" /></g>
              <g transform={`translate(${(cx - 15).toFixed(1)} ${(cy - 22 - 8).toFixed(1)})`} color={PALE}><svg width="30" height="30"><Ico name={a.icon} className="size-full" /></svg></g>
            </motion.g>
          </motion.g>
        );
      })}
    </svg>
  );
}

/** `pieces` is the draft page's web with six labelled tiles; without it, the agent network. */
export function AvantiqHero({ d: H = AVANTIQ_PAGE.hero, pieces = true }: { d?: typeof AVANTIQ_PAGE.hero; pieces?: boolean }) {
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.15);
  const { active, setActive, hold } = useCycle(3, running, 3400);

  return (
    <section className="av-dark relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        {!pieces && <AgentBackdrop paused={reduce} />}
        {pieces && (
          <>
            {/* a deep emerald ground with colour moving through it: cool teal high left, emerald right, a warm gold ember low centre behind the estate, a narrow beam of light from the top, and a fine grain so the gradients feel printed rather than flat */}
            <div className="absolute inset-0 bg-[linear-gradient(165deg,#215249_0%,#153832_46%,#0B1F1B_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(55%_50%_at_18%_14%,rgb(88_176_157/0.62),transparent_70%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(50%_55%_at_86%_38%,rgb(52_140_118/0.5),transparent_72%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(34%_70%_at_50%_0%,rgb(205_242_230/0.2),transparent_78%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(48%_30%_at_50%_86%,rgb(255_203_5/0.17),rgb(214_160_0/0.06)_55%,transparent_78%)]" />
            <HeroBackdrop />
            {/* vignette: the same green, darker toward the corners and lighter in the centre, to draw the eye to the headline */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_42%,rgb(130_190_175/0.22)_0%,transparent_60%),radial-gradient(ellipse_100%_95%_at_50%_45%,transparent_25%,rgb(12_32_28/0.62)_62%,rgb(6_18_15/0.95)_100%)]" />
          </>
        )}
        <div className="absolute inset-0 opacity-[0.16] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/><feColorMatrix values=%220 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.9 0%22/></filter><rect width=%22160%22 height=%22160%22 filter=%22url(%23n)%22/></svg>')]" />
      </div>

      <div ref={ref} className="container-page pb-24 pt-28 sm:pt-32 lg:pb-36">
        <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "Solutions", href: "/solutions" }, { name: "AvantiQ" }]} />

        <div className="mx-auto mt-6 flex max-w-[920px] flex-col items-center text-center">
          {/* the reverse logo on green; clear space around it is half the height of the Q */}
          <Logo reverse className="mb-8 h-9 sm:h-14" />
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-300/40 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            {H.eyebrow}
          </p>
          <h1 className="mt-5 bg-gradient-to-b from-white from-40% to-brand-100 bg-clip-text text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] text-transparent sm:text-[56px] lg:text-[66px]">
            {H.h1[0]} <br className="hidden sm:block" />
            {H.h1[1]}
          </h1>
          <p className={cn("text-[17px] font-medium leading-[1.55] text-brand-100 sm:text-[20px]", pieces ? "mt-5 max-w-[760px]" : "mt-6 max-w-[700px] text-balance")}>{H.subhead}</p>
          <p className={cn("text-[15.5px] leading-[1.7]", pieces ? "mt-4 max-w-[760px] text-white/75" : "mt-4 max-w-[640px] text-pretty text-white/80")}>{H.body}</p>
          <div className={cn("flex w-full flex-col sm:w-auto sm:flex-row sm:items-center sm:gap-x-3", pieces ? "mt-6" : "mt-8")}>
            <a href="#cta-form" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-brand px-7 text-[15px] font-semibold text-ink transition-[background-color,transform] duration-200 ease-out hover:bg-[#FFD84A] active:scale-[0.97] sm:w-auto">{H.primary}</a>
            <a href="#how-it-works" className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-white/40 px-6 sm:mt-0 text-[15px] font-medium text-white transition-[border-color,color,transform] duration-200 ease-out hover:border-brand hover:text-brand-300 active:scale-[0.97]">
              {H.secondary} <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <div className={cn("relative mx-auto max-w-[1100px] max-sm:-mx-4 max-sm:my-10 max-sm:scale-[1.18]", pieces ? "mt-8" : "mt-10")}>
          <Estate beat={active} play={running} seen={seen} />
        </div>

        <ul {...hold} className="mt-4 grid gap-4 md:grid-cols-3">
          {H.pillars.map((p, i) => {
            const on = i === active;
            return (
              <motion.li key={p.key} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : undefined}
                transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.7 + i * 0.12, ease: EASE }}>
                <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={`relative flex size-full items-start gap-4 overflow-hidden rounded-[16px] border p-5 text-left backdrop-blur-md transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99] ${on ? "border-brand bg-white/10" : "border-white/12 bg-white/[0.05]"}`}>
                  <Tile name={p.icon} className="size-12" />
                  <span>
                    <span className="block font-display text-[19px] font-semibold text-white">{p.key}</span>
                    <span className="mt-1 block text-[14.5px] leading-[1.55] text-white/80">{p.text}</span>
                  </span>
                  {on && running && <motion.span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.4, ease: "linear" }} />}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
