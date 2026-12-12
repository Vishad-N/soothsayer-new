"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Face = { id: string; name: string; node: React.ReactNode };

/** How long each face rests before the cuboid turns on by itself. */
const HOLD = 7000;
/** A box this wide turning needs a slow start and a soft landing, so it is eased at both ends. */
const TURN = { duration: 1.25, ease: [0.65, 0, 0.35, 1] as const };
/** How far the box steps back mid-turn, as a share of its width, so its near edge stays inside the band. */
const PULL = 30;

/**
 * Full-width panels shown as the sides of a rectangular cuboid that turns from one to the next.
 *
 * At rest there is no 3D transform at all (text stays sharp). A turn places just two panels on the
 * box, the one leaving and the one arriving on the neighbouring side, so any choice is a single
 * quarter turn: forward for a later panel, back for an earlier one. The transform is written
 * straight to the DOM, so React does not re-render per frame. Panels share one grid cell, so the band is as tall as the tallest and never jumps.
 * With reduced motion the panels cross-fade instead.
 */
export function ProductCube({ faces, label, className }: { faces: Face[]; label: string; className?: string }) {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const shades = useRef<(HTMLDivElement | null)[]>([]);
  const shown = useRef(0); // the panel facing the viewer at rest
  const turn = useRef<{ from: number; to: number; dir: 1 | -1; t: number } | null>(null);
  const queued = useRef<{ next: number; dir: 1 | -1 } | null>(null);
  const running = useRef<{ stop: () => void } | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const reduced = useReducedMotion();

  const [active, setActive] = useState(0);
  const [turning, setTurning] = useState(false);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false); // the pointer or keyboard is on a control

  const paint = useCallback(() => {
    const now = turn.current;
    if (box.current)
      box.current.style.transform = now
        ? `translateZ(calc(-50cqw - ${(PULL * Math.sin(Math.PI * now.t)).toFixed(3)}cqw)) rotateY(${(-90 * now.dir * now.t).toFixed(3)}deg)`
        : "";
    panels.current.forEach((el, i) => {
      if (!el) return;
      const side = !now ? null : i === now.from ? 0 : i === now.to ? 90 * now.dir : null;
      el.style.transform = side === null ? "" : `rotateY(${side}deg) translateZ(50cqw)`;
      el.style.visibility = now && side === null ? "hidden" : "";
    });
    // the side turning away falls into shadow, which is what makes it read as a solid
    shades.current.forEach((el, i) => {
      if (el) el.style.opacity = String(!now ? 0 : i === now.from ? now.t * 0.7 : i === now.to ? (1 - now.t) * 0.7 : 0);
    });
  }, []);

  /** Run the current turn to one of its two ends: 1 arrives, 0 goes back where it came from. */
  const run = useCallback(
    function run(end: 0 | 1) {
      const now = turn.current;
      if (!now) return;
      running.current?.stop();
      running.current = animate(now.t, end, {
        ...TURN,
        duration: TURN.duration * Math.max(0.35, Math.abs(end - now.t)),
        onUpdate: (t) => {
          now.t = t;
          paint();
        },
        onComplete: () => {
          shown.current = end ? now.to : now.from;
          const after = queued.current;
          queued.current = null;
          if (after && after.next !== shown.current) {
            turn.current = { from: shown.current, to: after.next, dir: after.dir, t: 0 };
            paint();
            run(1);
            return;
          }
          turn.current = null;
          paint();
          setTurning(false);
        },
      });
    },
    [paint],
  );

  const go = useCallback(
    (next: number, dir: 1 | -1) => {
      setActive(next);
      if (reduced) {
        shown.current = next;
        return;
      }
      const now = turn.current;
      // mid-turn: head back or carry on from where the box is; a third choice waits for it to land
      if (now) {
        queued.current = next === now.from || next === now.to ? null : { next, dir };
        run(next === now.from ? 0 : 1);
        return;
      }
      if (next === shown.current) return;
      turn.current = { from: shown.current, to: next, dir, t: 0 };
      paint();
      setTurning(true);
      run(1);
    },
    [paint, run, reduced],
  );

  useEffect(() => () => running.current?.stop(), []);

  // The drawings hold still while the box turns: repainting them inside a moving 3D face costs frames.
  useEffect(() => {
    box.current?.querySelectorAll("svg").forEach((svg) => (turning ? svg.pauseAnimations?.() : svg.unpauseAnimations?.()));
  }, [turning]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const view = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.35), { threshold: [0, 0.35] });
    view.observe(el);
    return () => view.disconnect();
  }, []);

  const playing = auto && visible && !busy && !turning && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => go((active + 1) % faces.length, 1), HOLD);
    return () => clearTimeout(timer);
  }, [playing, active, faces.length, go]);

  const choose = (i: number) => {
    setAuto(false);
    if (i !== active) go(i, i > active ? 1 : -1);
  };
  const onControl = (target: EventTarget) => Boolean((target as Element).closest?.("a, button"));

  return (
    <section
      ref={root}
      id="augent"
      aria-roledescription="carousel"
      aria-label={label}
      className={`relative isolate overflow-hidden ${className ?? ""}`}
      onPointerOver={(e) => e.pointerType === "mouse" && setBusy(onControl(e.target))}
      onPointerLeave={() => setBusy(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setBusy(true)}
      onBlur={() => setBusy(false)}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const from = touch.current;
        if (!from) return;
        const dx = e.changedTouches[0].clientX - from.x;
        const dy = e.changedTouches[0].clientY - from.y;
        if (Math.abs(dx) <= 60 || Math.abs(dx) <= Math.abs(dy) * 1.5) return;
        const dir = dx < 0 ? 1 : -1;
        setAuto(false);
        go((active + dir + faces.length) % faces.length, dir);
      }}
    >
      {/* someone working inside a panel should not have it turn away from them */}
      <div className="[container-type:inline-size] [perspective:2600px]" onClick={(e) => (e.target as Element).closest("button") && setAuto(false)}>
        <div ref={box} className={`grid grid-cols-[minmax(0,1fr)] ${turning ? "[transform-style:preserve-3d] will-change-transform [&_*]:[animation-play-state:paused]!" : ""}`}>
          {faces.map((face, i) => (
            <div
              key={face.id}
              ref={(el) => {
                panels.current[i] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={face.name}
              inert={i !== active}
              className={`relative col-start-1 row-start-1 grid min-w-0 overflow-hidden [backface-visibility:hidden] ${reduced ? "transition-opacity duration-300" : ""} ${
                turning ? "" : i === active ? "z-[1]" : reduced ? "opacity-0" : "invisible"
              }`}
            >
              {face.node}
              <div
                aria-hidden
                ref={(el) => {
                  shades.current[i] = el;
                }}
                className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-4 z-30 flex justify-center">
        <div data-cube-controls className="flex items-center gap-1 rounded-full bg-[#12091a]/80 p-1 text-white shadow-[0_8px_24px_rgb(0_0_0/0.28)] ring-1 ring-white/15 backdrop-blur-md">
          {faces.map((face, i) => (
            <button
              key={face.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => choose(i)}
              className="relative min-h-10 overflow-hidden rounded-full px-3.5 text-sm sm:px-5 font-semibold transition-[background-color,color,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.97] aria-pressed:bg-white aria-pressed:text-[#12091a]"
            >
              {face.name}
              {i === active && playing && (
                <span
                  aria-hidden
                  key={active}
                  className="absolute inset-x-3 bottom-1.5 sm:inset-x-4 h-0.5 origin-left rounded-full bg-current"
                  style={{ animation: `cube-progress ${HOLD}ms linear both` }}
                />
              )}
            </button>
          ))}
          {!reduced && (
            <button
              type="button"
              onClick={() => setAuto((a) => !a)}
              aria-label={auto ? "Pause the slides" : "Play the slides"}
              className="grid size-10 place-items-center rounded-full transition-[background-color,transform] duration-200 ease-out hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.97]"
            >
              <svg aria-hidden viewBox="0 0 12 12" className="size-3 fill-current">
                {auto ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 1l9 5-9 5z" />}
              </svg>
            </button>
          )}
        </div>
      </div>
      <style>{"@keyframes cube-progress { from { transform: scaleX(0); } }"}</style>
    </section>
  );
}
