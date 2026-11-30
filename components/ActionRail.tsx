"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn, linkProps } from "@/lib/cn";
import { ArrowButton } from "./ui/Button";
import { ArrowRight, Play } from "./ui/Icons";
import { PixelEdge } from "./ui/PixelEdge";
import { Reveal } from "./ui/Reveal";
import { useCarousel } from "./ui/useCarousel";

export type Kind = "case" | "podcast" | "webinar" | "demo";

export type ActionItem = {
  id: string;
  kind: Kind;
  title: string;
  meta: string;
  image?: string;
  href?: string;
  youtube?: string;
  video?: string;
};

const EASE = [0.23, 1, 0.32, 1] as const;

const KINDS: Record<Kind, { one: string; many: string; all: string; action: string; icon: React.ReactNode }> = {
  case: { one: "Case study", many: "Case studies", all: "All case studies", action: "Read case study", icon: <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /> },
  podcast: { one: "Podcast", many: "Podcasts", all: "All podcasts", action: "Play episode", icon: <path d="M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zM6 11a6 6 0 0012 0M12 17v4M9 21h6" /> },
  webinar: { one: "Webinar", many: "Webinars", all: "All webinars", action: "View webinar", icon: <path d="M3 5h18v11H3zM8 21l4-5 4 5M10 8.500v4l4-2z" /> },
  demo: { one: "Demo", many: "Demos", all: "All videos", action: "Watch demo", icon: <path d="M4 6h16v12H4zM10 9.500v5l5-2.500zM8 21h8" /> },
};
const ORDER: Kind[] = ["case", "podcast", "webinar", "demo"];

function KindIcon({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {KINDS[kind].icon}
    </svg>
  );
}

/** Cover for demo videos, which have no still of their own. */
function DemoCover() {
  return (
    <svg aria-hidden viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <radialGradient id="demo-cover" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#14657a" />
          <stop offset="1" stopColor="#061c23" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill="url(#demo-cover)" />
      <g fill="none" stroke="#6fdcf0">
        {[34, 62, 94, 130].map((r, i) => <circle key={r} cx="160" cy="90" r={r} strokeOpacity={0.3 - i * 0.06} />)}
        <path d="M0 142C60 122 100 162 160 142s100-20 160 0M0 158C60 138 100 178 160 158s100-20 160 0" strokeOpacity="0.2" />
      </g>
    </svg>
  );
}

/** Media loads only after the visitor presses play. */
function ItemCard({ item }: { item: ActionItem }) {
  const [playing, setPlaying] = useState(false);
  const k = KINDS[item.kind];
  const playable = !!(item.youtube || item.video);

  const media = (
    <div className="relative aspect-[16/9] overflow-hidden bg-deep">
      {playing && item.youtube ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`}
          title={item.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : playing && item.video ? (
        <video src={item.video} controls autoPlay playsInline aria-label={item.title} className="absolute inset-0 size-full bg-black" />
      ) : item.image ? (
        <Image src={item.image} alt="" fill sizes="340px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]" />
      ) : (
        <DemoCover />
      )}
      {playable && !playing && (
        <span aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-[0_0_0_8px_rgb(0_180_216/0.22),0_14px_26px_-10px_rgb(0_0_0/0.6)] transition-transform duration-200 ease-out group-hover:scale-105">
            <Play className="ml-0.5 size-6" />
          </span>
        </span>
      )}
    </div>
  );

  const text = (
    <div className="flex flex-1 flex-col p-5">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-50 py-1 pl-2 pr-3 text-[12px] font-semibold text-[#00657d]">
        <KindIcon kind={item.kind} className="size-3.5" />
        {k.one}
      </span>
      <h3 className="mt-3 font-display text-[18px] font-semibold leading-[1.32] tracking-[-0.005em] text-ink">{item.title}</h3>
      <p className="mt-2 text-[13.5px] leading-[1.5] text-ink-soft">{item.meta}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-4 text-[14px] font-medium text-[#007a96]">
        {playing ? "Now playing" : k.action}
        {!playing && <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />}
      </span>
    </div>
  );

  const shell = "group flex size-full flex-col overflow-hidden rounded-[12px] border border-line bg-white text-left shadow-card transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift";

  if (item.href) {
    return (
      <a {...linkProps(item.href)} className={cn(shell, "active:scale-[0.99]")}>
        {media}
        {text}
      </a>
    );
  }
  if (playing) {
    return (
      <article className={shell}>
        {media}
        {text}
      </article>
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`${k.action}: ${item.title}`} className={cn(shell, "active:scale-[0.99]")}>
      {media}
      {text}
    </button>
  );
}

export function ActionRail({ title, body, items, sources }: { title: string; body: string; items: ActionItem[]; sources: Record<Kind, string> }) {
  const [filter, setFilter] = useState<Kind | "all">("all");
  const { ref, atStart, atEnd, prev, next } = useCarousel<HTMLUListElement>();
  const reduce = useReducedMotion();
  const shown = filter === "all" ? items : items.filter((i) => i.kind === filter);

  // a new filter starts from the first card, and the arrows need re-measuring
  useEffect(() => {
    ref.current?.scrollTo({ left: 0 });
    const t = setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
    return () => clearTimeout(t);
  }, [filter, ref]);

  return (
    <section id="ai-in-action" aria-labelledby="action-title" className="relative overflow-x-clip bg-mist pb-20 pt-20 lg:pb-36 lg:pt-24 xl:pb-44">
      <PixelEdge color="var(--color-mist)" accent={false} />
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="action-title" className="h-section">{title}</h2>
            <p className="mt-4 max-w-[600px] text-base leading-[1.65] text-ink-soft lg:text-[15px]">{body}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ArrowButton dir="prev" label="Previous" onClick={prev} disabled={atStart} />
            <ArrowButton dir="next" label="Next" onClick={next} disabled={atEnd} />
          </div>
        </Reveal>

        <div role="group" aria-label="Filter by type" className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {(["all", ...ORDER] as const).map((f) => {
            const on = f === filter;
            const count = f === "all" ? items.length : items.filter((i) => i.kind === f).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-[color,border-color,transform] duration-200 ease-out active:scale-[0.97]",
                  on ? "border-transparent text-white" : "border-line bg-white text-ink-soft hover:border-brand/50 hover:text-ink",
                )}
              >
                {on && (
                  <motion.span layoutId="action-filter" aria-hidden className="absolute -inset-px rounded-full bg-[#0f5568]" transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.4, bounce: 0.15 }} />
                )}
                <span className="relative inline-flex items-center gap-2">
                  {f !== "all" && <KindIcon kind={f} className="size-4" />}
                  {f === "all" ? "All" : KINDS[f].many}
                  <span className={cn("font-mono text-[11px]", on ? "text-brand-100" : "text-ink-soft")}>{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        <ul
          ref={ref}
          aria-label={filter === "all" ? "Case studies, podcasts, webinars and demos" : KINDS[filter].many}
          tabIndex={0}
          className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto px-4 pb-6 pt-1.5 sm:mx-0 sm:scroll-pl-0 sm:px-0 xl:-mr-[calc((100vw-1240px)/2)] xl:pr-[calc((100vw-1240px)/2)]"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((item, i) => (
              <motion.li
                key={`${item.kind}-${item.id}`}
                data-card
                className="flex w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-[320px]"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, delay: Math.min(i, 5) * 0.045, ease: EASE }}
              >
                <ItemCard item={item} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* every source is one click away, whatever is showing */}
        <nav aria-label="More from each source" className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-1 border-t border-line pt-4">
          <span className="text-[14px] font-medium text-ink">Explore more</span>
          {ORDER.map((kind) => (
            <a key={kind} {...linkProps(sources[kind])} className="group inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-[#007a96] transition-colors hover:text-ink">
              <KindIcon kind={kind} className="size-4" />
              {KINDS[kind].all}
              <ArrowRight className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
