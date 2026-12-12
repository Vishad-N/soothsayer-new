"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ROWS, STEP } from "./officeLand";

/* the part of the world with the offices, flat, one unit per degree */
const WEST = -105;
const NORTH = 64;
const W = 205;
const H = 72;
const x = (lon: number) => lon - WEST;
const y = (lat: number) => NORTH - lat;

const DOTS = ROWS.flatMap((row, r) =>
  [...row].flatMap((cell, c) => (cell === "#" ? [`M${((c + 0.5) * STEP).toFixed(2)} ${((r + 0.5) * STEP).toFixed(2)}h0`] : [])),
).join("");

/* Each pin's point is the city's true latitude and longitude. `label` is where the name sits, in pixels
   from that point, and `side` which edge of the name is anchored there; names in the Gulf are pulled
   apart with a leader line because the places are close together. `under` centres the name below the pin
   so it stays inside the map's edge. The first entry is the headquarters. */
/* each flag's width to height, as its file in /images/flags is drawn */
const FLAG_SIZES = { us: [38, 20], sa: [30, 20], bh: [100, 60], ae: [40, 20], in: [30, 20] } as const;

type Place = { name: string; flag: keyof typeof FLAG_SIZES; lat: number; lon: number; side: "left" | "right" | "top"; label: [number, number]; leader?: boolean; under?: boolean };
const PLACES: Place[] = [
  { name: "Detroit, Michigan (HQ)", flag: "us", lat: 42.33, lon: -83.05, side: "right", label: [18, -18] },
  { name: "UAE", flag: "ae", lat: 24.45, lon: 54.38, side: "right", label: [18, -18] },
  { name: "Saudi Arabia", flag: "sa", lat: 24.71, lon: 46.68, side: "left", label: [-30, 26], leader: true },
  /* Google Maps' own point for Bahrain */
  { name: "Bahrain", flag: "bh", lat: 26.0667, lon: 50.5577, side: "top", label: [0, -54], leader: true },
  { name: "Hyderabad, India", flag: "in", lat: 17.39, lon: 78.49, side: "right", label: [18, -18], under: true },
];
const [HQ, ...REST] = PLACES;

/** A route from headquarters, bowed towards the pole. */
const arc = (lat: number, lon: number) => {
  const [ax, ay, bx, by] = [x(HQ.lon), y(HQ.lat), x(lon), y(lat)];
  return `M${ax} ${ay}Q${(ax + bx) / 2} ${Math.min(ay, by) - Math.abs(bx - ax) * 0.2} ${bx} ${by}`;
};

/* which office a visitor is pointing at: set by the flags, shown by the map */
const Highlight = createContext<{ active: string | null; setActive: (name: string | null) => void }>({ active: null, setActive: () => {} });

export function LocationHighlight({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  return <Highlight.Provider value={{ active, setActive }}>{children}</Highlight.Provider>;
}

/* west to east, as they lie on the map */
const FLAG_ORDER = [...PLACES].sort((a, b) => a.lon - b.lon);

/** A flag for each office. Pointing at one, focusing it or tapping it lights up its place on the map. */
export function LocationFlags() {
  const { active, setActive } = useContext(Highlight);
  return (
    <div className="mt-4">
      <ul aria-label="Our locations" className="flex flex-wrap gap-1">
        {FLAG_ORDER.map((p) => (
          <li key={p.name}>
            <button
              type="button"
              aria-label={p.name}
              aria-pressed={active === p.name}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(p.name)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onClick={() => setActive(p.name)}
              onFocus={() => setActive(p.name)}
              onBlur={() => setActive(null)}
              className="group grid size-11 cursor-pointer place-items-center rounded-[8px] transition-transform duration-150 ease-[cubic-bezier(.23,1,.32,1)] active:scale-[0.97] motion-reduce:transition-none"
            >
              {/* each flag keeps its own proportions, so none is cropped or stretched */}
              <Image src={`/images/flags/${p.flag}.svg`} alt="" width={FLAG_SIZES[p.flag][0]} height={FLAG_SIZES[p.flag][1]} unoptimized className={cn("h-5 w-auto rounded-[4px] ring-1 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(.23,1,.32,1)] motion-reduce:transition-none", active === p.name ? "-translate-y-0.5 ring-2 ring-brand" : "ring-white/20")} />
            </button>
          </li>
        ))}
      </ul>
      {/* the name in words, for where the map's own label is out of sight; its height is always held */}
      <p aria-hidden data-caption className="mt-1 h-5 pl-1 text-[13px] font-medium text-brand-300">{active}</p>
    </div>
  );
}

/* the footer's own words, any of which may lie in front of a place */
const FOREGROUND = "[data-fg] p:not([data-caption]), [data-fg] h3, [data-fg] h3 + span, [data-fg] nav a, [data-fg] ul a:not([aria-label]), [data-fg] a[aria-label='Back to top']";

/** Where an element's words actually are, line by line, so that empty space beside them does not count. */
function inkOf(el: Element) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const lines = [...range.getClientRects()];
  return lines.length ? lines : [el.getBoundingClientRect()];
}

/** Fades out whatever lies in front of the highlighted place and its name, and brings it back afterwards. */
function useClearedView(layer: React.RefObject<HTMLDivElement | null>, active: string | null) {
  useEffect(() => {
    const footer = layer.current?.closest("footer");
    const place = active ? layer.current?.querySelector(`[data-place="${active}"]`) : null;
    if (!footer || !place) return;

    const { left, top } = place.getBoundingClientRect();
    /* the pin and its ring, and the name where the map shows one */
    const areas = [new DOMRect(left - 28, top - 40, 56, 68)];
    const name = place.querySelector("[data-name]")?.getBoundingClientRect();
    if (name?.width) areas.push(name);

    const meets = (a: DOMRect, b: DOMRect) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180;
    const hidden = [...footer.querySelectorAll<HTMLElement>(FOREGROUND)]
      .filter((el) => inkOf(el).some((line) => areas.some((area) => meets(line, area))))
      .map((el) => ({ el, fade: el.animate([{ opacity: 0 }], { duration, easing: "ease", fill: "forwards" }) }));

    return () => {
      for (const { el, fade } of hidden) {
        const from = getComputedStyle(el).opacity;
        fade.cancel();
        el.animate([{ opacity: from }, { opacity: 1 }], { duration, easing: "ease" });
      }
    };
  }, [layer, active]);
}

/**
 * Office locations on a dotted world, drawn as the background of the footer: it fills its parent, sits
 * behind the footer's content and never takes the pointer. The names are also given as hidden text.
 */
export function Locations() {
  const reduce = useReducedMotion();
  const { active } = useContext(Highlight);
  const layer = useRef<HTMLDivElement>(null);
  useClearedView(layer, active);

  /* the last place pointed at, so that its light fades out where it was */
  const [lit, setLit] = useState(PLACES[0].name);
  if (active && active !== lit) setLit(active);
  const spot = PLACES.find((p) => p.name === lit) ?? PLACES[0];

  /* no z-index on this layer, so that the highlighted place alone can rise above the footer's content */
  return (
    <div ref={layer} className="pointer-events-none absolute inset-0">
      <p className="sr-only">Our locations: {PLACES.map((p) => p.name).join("; ")}</p>

      {/* from the top edge, the full width of the footer */}
      <div aria-hidden>
        <div className="relative w-full">
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible">
            <path d={DOTS} fill="none" stroke="var(--color-brand-100)" strokeOpacity="0.62" strokeWidth="0.48" strokeLinecap="round" />
            {REST.map((p, i) => (
              <motion.path
                key={p.name}
                d={arc(p.lat, p.lon)}
                fill="none"
                stroke="var(--color-brand)"
                strokeWidth={active === p.name ? 0.7 : 0.25}
                strokeOpacity={active === p.name ? 1 : 0.8}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: [0.77, 0, 0.175, 1] }}
              />
            ))}
          </svg>

          {/* the dots around the highlighted place, lit; above the dimming so that they show */}
          <svg viewBox={`0 0 ${W} ${H}`} data-light={active ? "" : undefined} className={cn("absolute inset-0 z-[1] h-full w-full transition-opacity duration-200 ease-out motion-reduce:transition-none", active ? "opacity-100" : "opacity-0")}>
            <defs>
              <radialGradient id="office-light" gradientUnits="userSpaceOnUse" cx={x(spot.lon)} cy={y(spot.lat)} r="15">
                <stop offset="0.2" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <mask id="office-light-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                <circle cx={x(spot.lon)} cy={y(spot.lat)} r="15" fill="url(#office-light)" />
              </mask>
            </defs>
            <path d={DOTS} mask="url(#office-light-mask)" fill="none" stroke="var(--color-brand-300)" strokeOpacity="0.85" strokeWidth="0.58" strokeLinecap="round" />
          </svg>

          {PLACES.map((p, i) => (
            <div key={p.name} data-place={p.name} data-active={active === p.name || undefined} className={cn("absolute", active === p.name && "z-20")} style={{ left: `${(x(p.lon) / W) * 100}%`, top: `${(y(p.lat) / H) * 100}%` }}>
              {/* a ring round the point, drawn out when it is highlighted */}
              <span className={cn("absolute -left-6 -top-6 size-12 rounded-full border-2 border-brand-300 bg-brand/25 transition-[transform,opacity] duration-200 ease-[cubic-bezier(.23,1,.32,1)] motion-reduce:transition-none", active === p.name ? "scale-100 opacity-100" : "scale-50 opacity-0")} />
              <motion.div
                initial={reduce ? false : { opacity: 0, transform: "translateY(-28px)" }}
                whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                viewport={{ once: true }}
                transition={{ type: "spring", duration: 0.6, bounce: 0.25, delay: 0.15 + i * 0.08 }}
              >
                <svg viewBox="0 0 24 32" className={cn("absolute bottom-0 left-0 w-2.5 origin-bottom -translate-x-1/2 drop-shadow-[0_6px_10px_rgb(0_180_216/0.55)] transition-[scale] duration-200 ease-[cubic-bezier(.23,1,.32,1)] motion-reduce:transition-none lg:w-5", active === p.name && "scale-150")}>
                  <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20 12 32 12 32s12-12 12-20.300C24 5.2 18.600 0 12 0Z" fill="var(--color-brand)" />
                  <circle cx="12" cy="11.500" r="4.500" fill="white" />
                </svg>
                {p.leader && (
                  <svg className="absolute left-0 top-0 hidden size-px overflow-visible lg:block">
                    <path d={p.side === "top" ? `M0 -26V${p.label[1]}` : `M0 0L${p.label[0]} ${p.label[1]}`} stroke="var(--color-brand-300)" strokeWidth="1.5" />
                  </svg>
                )}
                <span
                  data-name
                  style={{ left: p.label[0], top: p.label[1] }}
                  className={cn(
                    "absolute hidden whitespace-nowrap rounded-[8px] border px-3 py-1.5 text-[13px] font-semibold transition-colors duration-200 lg:block xl:text-[14px]",
                    active === p.name ? "border-brand bg-brand text-ink" : "border-brand-300/30 bg-abyss/85 text-white",
                    p.side === "left" && "-translate-x-full -translate-y-1/2",
                    p.side === "right" && "-translate-y-1/2",
                    p.side === "top" && "-translate-x-1/2 -translate-y-full",
                    p.under && "left-0! top-2! -translate-x-1/2 translate-y-0",
                  )}
                >
                  {p.name}
                </span>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* dims the map so the footer's text reads over it */}
      <div className="absolute inset-0 bg-coal/60" />
    </div>
  );
}
