"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Shape } from "./ParticleField";
import { HeroPoster } from "./HeroPoster";

/* the particles load as soon as the page has painted its still; the flat platform only if needed */
const ParticleField = dynamic(() => import("./ParticleField").then((m) => m.ParticleField), { ssr: false });
const PlatformScene = dynamic(() => import("./PlatformScene").then((m) => m.PlatformScene), { ssr: false });

const SHAPES: Shape[] = ["roadmap", "supply", "launch"];
const LABELS = [
  "Particles forming a roadmap rising step by step across a platform to a glass cube",
  "Particles forming stock, suppliers, payments and contracts around a forecast in a glass cube",
  "Particles forming a rocket lifting off",
];

/** One particle picture per service; the same particles move from one to the next. */
export function HeroArt({ active, still }: { active: number; still: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(true);
  const [noGl, setNoGl] = useState(false);
  const unsupported = useCallback(() => setNoGl(true), []);
  /* not held back for the page's load event: this is the first thing on the screen */
  const [settled, setSettled] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const onDrawn = useCallback(() => setDrawn(true), []);
  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  const run = seen && settled && !still;

  return (
    <div ref={ref} role="img" aria-label={LABELS[active]} className="relative aspect-[900/620] w-full">
      <div aria-hidden className="absolute inset-0">
        <HeroPoster className={`absolute inset-0 size-full transition-opacity duration-500 ${drawn || noGl ? "opacity-0" : "opacity-100"}`} />
        {/* without WebGL the platform, a plain 2D canvas, stands in for all three */}
        {settled && (noGl
          ? <PlatformScene visible running={run} still={still} />
          : <ParticleField shape={SHAPES[active]} running={run} still={still} onDrawn={onDrawn} onUnsupported={unsupported} />)}
      </div>
    </div>
  );
}
