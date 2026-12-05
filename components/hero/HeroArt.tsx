"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import dynamic from "next/dynamic";
import type { Shape } from "./ParticleField";
import { PlatformScene } from "./PlatformScene";
import { useAfterLoad } from "./useAfterLoad";

/* not on screen at first, so loaded and built after the platform, ahead of its turn */
const ParticleField = dynamic(() => import("./ParticleField").then((m) => m.ParticleField), { ssr: false });

const LABELS = [
  "A roadmap rising block by block across a platform, led by a glass cube",
  "Particles forming stock, suppliers, payments and contracts around a forecast in a glass cube",
  "Particles forming a rocket lifting off",
];

/** One scene per service; only the one on screen animates. */
export function HeroArt({ active, still }: { active: number; still: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(true);
  const [noGl, setNoGl] = useState(false);
  const unsupported = useCallback(() => setNoGl(true), []);
  /* the particles keep their last picture while the platform is up */
  const [shape, setShape] = useState<Shape>("supply");
  const next: Shape | null = active === 1 ? "supply" : active === 2 ? "launch" : null;
  if (next && next !== shape) setShape(next);

  /* the flat platform paints with the page, rises once it has loaded; particles are readied later */
  const settled = useAfterLoad(150);
  const warm = useAfterLoad(2500);
  const [particles, setParticles] = useState(false);
  if (!particles && (warm || active !== 0)) setParticles(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  /* without WebGL the platform, a plain 2D canvas, stands in for all three */
  const platform = active === 0 || noGl;
  const run = seen && settled && !still;
  const layer = "absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none";

  return (
    <div ref={ref} role="img" aria-label={LABELS[active]} className="relative aspect-[900/620] w-full">
      <div aria-hidden className={cn(layer, platform ? "opacity-100" : "scale-[0.96] opacity-0")}>
        <PlatformScene visible={platform} running={run && platform} still={still} />
      </div>
      <div aria-hidden className={cn(layer, platform ? "scale-[1.03] opacity-0" : "opacity-100")}>
        {particles && <ParticleField shape={shape} visible={!platform} running={run && !platform} still={still} onUnsupported={unsupported} />}
      </div>
    </div>
  );
}
