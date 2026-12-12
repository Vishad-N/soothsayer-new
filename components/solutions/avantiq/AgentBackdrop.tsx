"use client";

import { useEffect, useState } from "react";
import Particles from "../../ui/Particles";

/* the site's cyan for agents at work, one in nine in the badge and button yellow. Hex, not CSS
   variables: the particles are drawn on a canvas, and .av-dark remaps --color-brand to yellow */
const CYAN = "#00B4D8";
const CYAN_LIGHT = "#6FDCF0";
const YELLOW = "#FFCB05";
const COLORS = [CYAN_LIGHT, CYAN, CYAN_LIGHT, CYAN, CYAN_LIGHT, CYAN, CYAN_LIGHT, CYAN, YELLOW];

/** A phone gets fewer agents, shorter links and fewer pixels. */
function useSmallScreen() {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setSmall(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return small;
}

/**
 * The ground of the AvantiQ hero, back to front: a deep green that is darkest at its edges and
 * richest behind the estate, a faint control-plane grid, a slow network of linked agents, then a
 * shade behind the words. The network thins out where the headline and copy are.
 * The particles are React Bits (components/ui/Particles.tsx), which stops off screen.
 */
export function AgentBackdrop({ paused }: { paused?: boolean }) {
  const small = useSmallScreen();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* depth: dark at the top and foot, the brand greens #1B3F39 and #28574F between them */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#112C27_0%,#1B3F39_38%,#1B3F39_68%,#0E2622_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_34%_at_50%_64%,rgb(40_87_79/0.95),rgb(40_87_79/0.45)_55%,transparent_100%)]" />

      {/* vignette: under the network, so the agents at the sides keep their light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_105%_90%_at_50%_46%,transparent_48%,rgb(6_20_17/0.5)_78%,rgb(5_16_14/0.85)_100%)]" />

      <div className="absolute inset-x-0 top-0 h-[960px] [mask-image:linear-gradient(#000_72%,transparent)]">
        {/* the control plane, seen only towards the sides */}
        <div className="absolute inset-0 bg-[linear-gradient(rgb(111_220_240/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(111_220_240/0.05)_1px,transparent_1px)] bg-[size:72px_72px] bg-[position:center_top] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_42%,transparent_45%,#000_100%)]" />
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_52%_52%_at_50%_44%,rgb(0_0_0/0.1)_52%,#000_90%)] max-md:[mask-image:linear-gradient(#000_10%,rgb(0_0_0/0.2)_28%,rgb(0_0_0/0.2)_74%,#000_90%)]">
          <Particles
            particleCount={small ? 110 : 420}
            particleColors={COLORS}
            particleSpread={small ? 10 : 13}
            speed={0.03}
            particleBaseSize={small ? 7 : 9}
            sizeRandomness={0}
            cameraDistance={48}
            disableRotation
            shape="ring"
            glow={0.7}
            twinkle={0.35}
            opacity={1}
            connections
            connectionDistance={small ? 120 : 230}
            hoverEffect="parallax"
            particleHoverFactor={0.4}
            clickBurst={false}
            pixelRatio={small ? 1.25 : 1.5}
            paused={paused}
          />
        </div>
      </div>

      {/* a soft shade behind the text block, so the white type stands clear */}
      <div className="absolute left-1/2 top-[110px] h-[660px] w-[min(1180px,140%)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(10_30_26/0.5),rgb(10_30_26/0.34)_55%,transparent)]" />
    </div>
  );
}
