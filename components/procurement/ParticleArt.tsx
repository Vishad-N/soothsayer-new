"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useAfterLoad } from "@/components/hero/useAfterLoad";
import { ProcurementHeroArt } from "./HeroArt";

const ParticleField = dynamic(() => import("@/components/hero/ParticleField").then((m) => m.ParticleField), { ssr: false });

const REDUCE = "(prefers-reduced-motion: reduce)";
const watchReduce = (onChange: () => void) => {
  const m = matchMedia(REDUCE);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
};

/** The procurement picture in particles: stock, suppliers, payments and contracts around a forecast. */
export function ProcurementParticleArt() {
  const still = useSyncExternalStore(watchReduce, () => matchMedia(REDUCE).matches, () => false);
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(true);
  const [noGl, setNoGl] = useState(false);
  const unsupported = useCallback(() => setNoGl(true), []);
  const ready = useAfterLoad(200);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, [noGl]);

  /* without WebGL, the drawn version stands in */
  if (noGl) return <ProcurementHeroArt className="w-full" />;

  return (
    <div ref={ref} role="img" aria-label="Stock, suppliers, payments and contracts feeding a forecast inside a glass cube" className="relative aspect-[900/620] w-full">
      {ready && <ParticleField shape="supply" visible running={seen && !still} still={still} onUnsupported={unsupported} />}
    </div>
  );
}
