"use client";

/**
 * The hero's backdrop: Ribbon Glow in the site's cyans, held back behind the copy and strongest
 * behind the route demo. It keeps time with the demo: slow while AI advises, quick while the agent
 * drives, nearly still while the agent waits to be allowed to pay.
 */

import { useEffect, useState } from "react";
import RibbonGlow from "./RibbonGlow";

export const DEMO_EVENT = "agents-demo-status";

const SPEED: Record<string, number> = { ready: 24, driving: 80, waiting: 5, stopped: 10, done: 38 };

export function HeroRibbon() {
  const [status, setStatus] = useState("ready");
  useEffect(() => {
    const on = (e: Event) => setStatus((e as CustomEvent<string>).detail);
    window.addEventListener(DEMO_EVENT, on);
    return () => window.removeEventListener(DEMO_EVENT, on);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <RibbonGlow
        // hex, not tokens: the shader parses these (the hero's near-black, brand, a deep teal)
        background="#02090d"
        color1="#00b4d8"
        color2="#0d6e7f"
        speed={SPEED[status] ?? 24}
        hover={70}
        style={{ position: "absolute", inset: 0 }}
      />
      {/* keeps the headline and facts readable; on a phone the copy spans the width, so the wash does too */}
      <div className="absolute inset-0 bg-abyss/60 lg:bg-transparent lg:[background:linear-gradient(90deg,rgb(6_26_32/0.9)_0%,rgb(6_26_32/0.72)_42%,rgb(6_26_32/0.15)_72%,rgb(6_26_32/0.25)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#02090d] to-transparent" />
    </div>
  );
}
