"use client";

import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";

type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src" | "autoPlay" | "preload"> & {
  src: string;
  /** Silent looping footage: plays by itself while on screen. Otherwise the visitor presses play. */
  ambient?: boolean;
  /** Pure decoration (a faint backdrop): not downloaded on phones. */
  decorative?: boolean;
};

/**
 * A video that costs nothing until it is near the screen, and never competes with the page's own
 * first load. Autoplaying footage also stays off for data saver and reduced motion.
 */
export function LazyVideo({ src, ambient, decorative, ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    if (decorative && window.matchMedia("(max-width: 639px)").matches) return;
    if (ambient) {
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    }
    let view: IntersectionObserver | undefined;
    let timer = 0;
    const watch = () => {
      view = new IntersectionObserver(
        ([entry]) => {
          setVisible(entry.isIntersecting);
          if (entry.isIntersecting) setLoad(true);
        },
        { rootMargin: "200px 0px" },
      );
      view.observe(el);
    };
    const afterLoad = () => (timer = window.setTimeout(watch, ambient ? 1200 : 0));
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    return () => {
      window.removeEventListener("load", afterLoad);
      window.clearTimeout(timer);
      view?.disconnect();
    };
  }, [ambient, decorative]);

  useEffect(() => {
    const el = ref.current!;
    if (!ambient || !load) return;
    if (visible) el.play().catch(() => {}); // a browser may refuse autoplay; the poster stays
    else el.pause();
  }, [ambient, load, visible]);

  return (
    <video
      ref={ref}
      {...rest}
      {...(ambient ? { muted: true, loop: true } : {})}
      playsInline
      preload={load ? (ambient ? "auto" : "metadata") : "none"}
      src={load ? src : undefined}
    />
  );
}
