"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * The illustrations loop forever, and the browser keeps working on them even when they are far
 * below the screen. This marks off-screen sections so their CSS and SVG animations stop.
 */
export function PauseOffscreen() {
  const path = usePathname();

  useEffect(() => {
    const view = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-offscreen", !isIntersecting);
          target.querySelectorAll("svg").forEach((svg) => {
            if (isIntersecting) svg.unpauseAnimations();
            else svg.pauseAnimations();
          });
        }
      },
      { rootMargin: "150px 0px" },
    );
    document.querySelectorAll("main section, footer").forEach((s) => view.observe(s));
    return () => view.disconnect();
  }, [path]);

  return null;
}
