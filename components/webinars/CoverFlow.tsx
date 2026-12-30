"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CoverMotif } from "@/data/webinars";
import { ArrowRight } from "../ui/Icons";
import { CoverArt } from "./WebinarCover";

/** A card shows the session's image, or its drawn cover where there is none. */
export type FlowItem = { href: string; title: string; date: string } & ({ hero: string } | { cover: CoverMotif });

const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

/**
 * Hero coverflow for the webinar archive: the active briefing sits flat in front, its neighbours
 * recede in 3D. Drag, arrow keys, dots or a click on a side card move it; it drifts on its own
 * until the pointer or focus is on it. The stage also leans slightly toward the cursor.
 */
export function CoverFlow({ items }: { items: FlowItem[] }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const moved = useRef(false);

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(1), 5200);
    return () => clearInterval(t);
  }, [paused, go, n]);

  const lean = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(px * 8).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-py * 5).toFixed(2)}deg`);
  };
  const unlean = () => {
    stage.current?.style.setProperty("--ry", "0deg");
    stage.current?.style.setProperty("--rx", "0deg");
  };

  const cur = items[active];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Upcoming and recent webinars"
      className="relative mx-auto w-full max-w-[600px] select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); unlean(); }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div aria-hidden className="absolute left-1/2 top-[44%] h-[70%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[90px]" />

      <div className="relative">
        <div
          ref={stage}
          className="relative aspect-[16/10] touch-pan-y [perspective:1400px]"
          onPointerMove={lean}
          onPointerDown={(e) => { drag.current = { x: e.clientX, id: e.pointerId }; moved.current = false; }}
          onPointerUp={(e) => {
            const d = drag.current;
            drag.current = null;
            if (!d) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 44) { moved.current = true; go(dx < 0 ? 1 : -1); }
          }}
          onPointerCancel={() => { drag.current = null; }}
          style={{ ["--rx" as string]: "0deg", ["--ry" as string]: "0deg" }}
        >
          <div
            className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(var(--rx))_rotateY(var(--ry))] transition-transform duration-200 ease-out"
          >
            {items.map((w, i) => {
              let o = i - active;
              if (o > n / 2) o -= n;
              if (o < -n / 2) o += n;
              const a = Math.abs(o);
              const visible = a <= 2;
              const style = {
                transform: `translate3d(${o * 38}%, 0, ${-a * 200}px) rotateY(${o * -34}deg) scale(${1 - a * 0.04})`,
                opacity: visible ? 1 - a * 0.28 : 0,
                zIndex: 10 - a,
                transition: `transform 560ms ${EASE}, opacity 400ms ease-out`,
                pointerEvents: visible ? ("auto" as const) : ("none" as const),
              };
              const cover = (
                <>
                  {/* decorative: the link or button around it already carries the title */}
                  <div aria-hidden className="relative aspect-video">
                    {"hero" in w ? (
                      <Image src={w.hero} alt="" fill sizes="(min-width: 1024px) 340px, 60vw" priority={i < 3} className="object-cover" draggable={false} />
                    ) : (
                      <CoverArt motif={w.cover} />
                    )}
                    {/* sheen sweeps across the front card only */}
                    {o === 0 && <span aria-hidden className="cf-sheen pointer-events-none absolute inset-0" />}
                    {a > 0 && <span aria-hidden className="absolute inset-0 bg-abyss/45" />}
                  </div>
                </>
              );
              const base = "absolute left-[17%] top-[6%] block w-[66%] overflow-hidden rounded-[14px] border bg-deep shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] will-change-transform";
              return o === 0 ? (
                <Link
                  key={w.href}
                  href={w.href}
                  aria-label={`${w.title}, ${w.date}`}
                  draggable={false}
                  onClick={(e) => { if (moved.current) e.preventDefault(); }}
                  className={`${base} border-brand-300/50 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(76_195_230/0.2),0_0_60px_-10px_rgb(0_184_217/0.45)]`}
                  style={style}
                >
                  {cover}
                </Link>
              ) : (
                <button
                  key={w.href}
                  type="button"
                  tabIndex={-1}
                  aria-label={`Show ${w.title}`}
                  onClick={() => { if (!moved.current) setActive(i); }}
                  className={`${base} border-white/10 text-left`}
                  style={style}
                >
                  {cover}
                </button>
              );
            })}
          </div>
        </div>
        {/* either side of the images, level with the middle of the front card */}
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => go(d)}
            aria-label={d < 0 ? "Previous webinar" : "Next webinar"}
            className={`absolute top-[36%] z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-abyss/85 text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.8)] backdrop-blur-md transition-[transform,background-color,border-color,color] duration-150 ease-out hover:border-brand hover:bg-brand hover:text-ink active:scale-[0.95] sm:size-12 ${d < 0 ? "left-0" : "right-0"}`}
          >
            <ArrowRight className={d < 0 ? "size-5 rotate-180" : "size-5"} />
          </button>
        ))}
      </div>

      {/* caption for the card in front; the key re-runs the fade on change */}
      <div className="relative mt-1 text-center" aria-live="polite">
        <div key={cur.href} className="cf-caption">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-300">{cur.date}</p>
          <Link href={cur.href} className="group mx-auto mt-1.5 inline-flex max-w-[460px] items-start justify-center gap-2 text-[17px] font-medium leading-snug text-white hover:text-brand-100">
            <span>{cur.title}</span>
            <ArrowRight className="mt-[5px] size-4 shrink-0 text-brand-300 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center">
        <div className="flex items-center gap-1" role="tablist" aria-label="Choose webinar">
          {items.map((w, i) => (
            <button
              key={w.href}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Webinar ${i + 1} of ${n}`}
              onClick={() => setActive(i)}
              className="group grid h-6 w-6 place-items-center"
            >
              <span className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${i === active ? "w-6 bg-brand" : "w-1.5 bg-white/30 group-hover:bg-white/60"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
