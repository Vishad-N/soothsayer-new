"use client";

import { motion } from "framer-motion";
import { AVANTIQ_PAGE } from "@/data/solutions";
import { box, iso, planeMatrix } from "@/lib/iso";
import { Breadcrumb } from "../../services/ServicePage";
import { KeycapButton } from "../../ui/KeycapButton";
import { BR, CY, EASE, Ico, PALE, Tile, loop, useCycle, useStage } from "../kit";
import { HeroBackdrop } from "./HeroBackdrop";

const H = AVANTIQ_PAGE.hero;

function Slab({ x, y, z, w, d, h, top, left = "#0b3340", right = "#072530", lit }: {
  x: number; y: number; z: number; w: number; d: number; h: number; top: string; left?: string; right?: string; lit?: boolean;
}) {
  const b = box(x, y, z, w, d, h);
  return (
    <g stroke={lit ? PALE : CY} strokeOpacity={lit ? 0.9 : 0.3} strokeWidth={lit ? 1.6 : 1} strokeLinejoin="round">
      <polygon points={b.left} fill={left} />
      <polygon points={b.right} fill={right} />
      <polygon points={b.top} fill={top} />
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
        <linearGradient id="av-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d6072" /><stop offset="1" stopColor="#0c3844" /></linearGradient>
        <linearGradient id="av-app" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f8499" /><stop offset="1" stopColor="#155263" /></linearGradient>
        <linearGradient id="av-lit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fe8f8" /><stop offset="1" stopColor="#00a3c6" /></linearGradient>
        <radialGradient id="av-floor"><stop offset="0" stopColor={BR} stopOpacity="0.26" /><stop offset="1" stopColor={BR} stopOpacity="0" /></radialGradient>
      </defs>

      {/* a gradient, not a blur filter: filters are recalculated as the art above them moves */}
      <ellipse cx="0" cy="62" rx="480" ry="92" fill="url(#av-floor)" />

      {/* the governed boundary */}
      <motion.ellipse cx="0" cy="18" rx="476" ry="118" fill="none" stroke={beat === 1 ? PALE : CY} strokeWidth={beat === 1 ? 2.4 : 1.4} strokeDasharray="6 10"
        initial={{ opacity: 0 }} animate={seen ? { opacity: beat === 1 ? 1 : 0.35 } : undefined} transition={{ duration: 0.6 }} />
      {beat === 1 && play && (
        <motion.circle r="6" fill={PALE} className="animate-travel" style={{ offsetPath: 'path("M-476 18a476 118 0 1 0 952 0a476 118 0 1 0 -952 0")' }} />
      )}

      {/* the one view */}
      <motion.g initial={{ opacity: 0, y: -18 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.9, ease: EASE }}>
        <rect x="-112" y="-244" width="224" height="62" rx="14" fill="#0b2f38" stroke={beat === 2 ? PALE : CY} strokeWidth={beat === 2 ? 2.4 : 1} strokeOpacity={beat === 2 ? 1 : 0.5} />
        {[14, 24, 18, 32, 26, 38].map((v, i) => (
          <motion.rect key={i} x={-90 + i * 17} y={-196 - v} width="10" height={v} rx="3" fill={BR} style={{ transformBox: "fill-box" as const, transformOrigin: "bottom" }}
            {...loop(play && beat === 2, { scaleY: [0.4, 1, 0.4] }, { scaleY: 1 }, { duration: 1.6, delay: i * 0.12 })} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}><circle cx="28" cy={-228 + i * 16} r="4" fill={i === 1 ? "#f5b942" : "#7ff0c4"} /><rect x="40" y={-231 + i * 16} width={[54, 40, 48][i]} height="6" rx="3" fill={PALE} opacity="0.55" /></g>
        ))}
      </motion.g>
      {apps.map((a) => {
        const [px, py] = iso(a.x, a.y, a.h + 34);
        return <path key={a.u} d={`M${px.toFixed(1)} ${(py - 10).toFixed(1)}C${px.toFixed(1)} -150 ${(px * 0.2).toFixed(1)} -140 ${(px * 0.14).toFixed(1)} -182`} fill="none" stroke={CY} strokeOpacity={beat === 2 ? 0.8 : 0.18} strokeDasharray="3 8" className={beat === 2 && play ? "animate-dash" : undefined} />;
      })}

      {/* one foundation: a single long bar lying along the horizontal */}
      <motion.g initial={{ opacity: 0, y: 24 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.1, ease: EASE }}>
        <path d="M-420 22L-370 -6H370L420 22L370 50H-370Z" fill="url(#av-top)" stroke={CY} strokeOpacity="0.6" />
        <path d="M-420 22L-370 50H370L420 22V46L370 74H-370L-420 46Z" fill="#082a35" stroke={CY} strokeOpacity="0.35" />
        {["identity", "shield", "model", "eye", "trace", "gauge"].map((n, i) => (
          <g key={n} transform={`translate(${-262 + i * 100} 52)`} color={CY}><svg width="18" height="18"><Ico name={n} className="size-full" /></svg></g>
        ))}
      </motion.g>

      {apps.map((a, i) => {
        const [cx, cy] = iso(a.x, a.y, 22 + a.h);
        return (
          <motion.g key={a.u} initial={{ opacity: 0, y: -50 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: 0.35 + i * 0.12, ease: EASE }}>
            <motion.g {...loop(play && beat === 0, { y: [0, -10, 0] }, { y: 0 }, { duration: 1.6, delay: i * 0.14 })}>
              <Slab x={a.x - a.s / 2} y={a.y - a.s / 2} z={-6} w={a.s} d={a.s} h={a.h} top={i === 2 ? "url(#av-lit)" : "url(#av-app)"} left={i === 2 ? "#0a8fb0" : undefined} right={i === 2 ? "#056c87" : undefined} lit={beat === 0} />
              <g transform={planeMatrix(cx, cy - 22 + 28)}><circle r={a.s * 0.26} fill="none" stroke={PALE} strokeOpacity="0.55" strokeWidth="2" /></g>
              <g transform={`translate(${(cx - 15).toFixed(1)} ${(cy - 22 - 8).toFixed(1)})`} color={PALE}><svg width="30" height="30"><Ico name={a.icon} className="size-full" /></svg></g>
            </motion.g>
          </motion.g>
        );
      })}
    </svg>
  );
}

export function AvantiqHero() {
  const { ref, seen, running, reduce } = useStage<HTMLDivElement>(0.15);
  const { active, setActive, hold } = useCycle(3, running, 3400);

  return (
    <section className="relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_8%,#0b3a44_0%,#061f26_52%,#04141a_88%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_10%,#000,transparent_80%)]" />
        <HeroBackdrop />
        <div className="absolute left-1/2 top-[40%] h-[680px] w-[1160px] max-w-[160vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(0_180_216/0.17),transparent)]" />
      </div>

      <div ref={ref} className="container-page pb-24 pt-28 sm:pt-32 lg:pb-36">
        <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: "Solutions" }, { name: "AvantiQ" }]} />

        <div className="mx-auto mt-6 flex max-w-[920px] flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            {H.eyebrow}
          </p>
          <h1 className="mt-5 bg-gradient-to-b from-white from-40% to-brand-100/80 bg-clip-text text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] text-transparent sm:text-[56px] lg:text-[66px]">
            {H.h1[0]} <br className="hidden sm:block" />
            {H.h1[1]}
          </h1>
          <p className="mt-5 max-w-[760px] text-[17px] font-medium leading-[1.55] text-brand-100 sm:text-[20px]">{H.subhead}</p>
          <p className="mt-4 max-w-[760px] text-[15.5px] leading-[1.7] text-white/75">{H.body}</p>
          <div className="mt-6 flex w-full flex-col sm:w-auto sm:flex-row sm:items-center sm:gap-x-3">
            <KeycapButton href="#cta-form" fullWidthMobile>{H.primary}</KeycapButton>
            <a href="#how-it-works" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-white/25 px-6 text-[15px] font-medium text-white transition-[border-color,color,transform] duration-200 ease-out hover:border-brand hover:text-brand-300 active:scale-[0.97]">
              {H.secondary} <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-8 max-w-[1100px] max-sm:-mx-4 max-sm:my-10 max-sm:scale-[1.18]">
          <Estate beat={active} play={running} seen={seen} />
        </div>

        <ul {...hold} className="mt-4 grid gap-4 md:grid-cols-3">
          {H.pillars.map((p, i) => {
            const on = i === active;
            return (
              <motion.li key={p.key} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : undefined}
                transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.7 + i * 0.12, ease: EASE }}>
                <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={`relative flex size-full items-start gap-4 overflow-hidden rounded-[16px] border p-5 text-left backdrop-blur-md transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99] ${on ? "border-brand bg-brand/12" : "border-white/12 bg-white/[0.05]"}`}>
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
