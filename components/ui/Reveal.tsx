"use client";

import { useEffect, useRef, type HTMLAttributes, type RefObject } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section";
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Fades and lifts its children into place the first time they scroll into view.
 *
 * The server sends the content visible. Only blocks that start below the screen are hidden, after
 * the script loads, so the first screen never waits for JavaScript to be readable.
 */
export function Reveal({ delay = 0, y = 24, as = "div", children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as "div";

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let hidden = false;
    const show = () => {
      el.style.transition = `opacity 0.7s ${EASE} ${delay}s, transform 0.7s ${EASE} ${delay}s`;
      el.style.opacity = "";
      el.style.transform = "";
    };
    // hand transitions back to the element's own classes once it has arrived
    const done = (e: TransitionEvent) => {
      if (e.target === el && e.propertyName === "opacity") el.style.transition = "";
    };
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (hidden) show();
          view.disconnect();
        } else if (!hidden) {
          // already on screen or scrolled past: leave it alone
          if (entry.boundingClientRect.top < window.innerHeight * 0.88) return view.disconnect();
          hidden = true;
          el.style.opacity = "0";
          el.style.transform = `translateY(${y}px)`;
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    el.addEventListener("transitionend", done);
    view.observe(el);
    return () => {
      view.disconnect();
      el.removeEventListener("transitionend", done);
    };
  }, [delay, y]);

  return (
    <Tag ref={ref as RefObject<HTMLDivElement>} {...rest}>
      {children}
    </Tag>
  );
}
