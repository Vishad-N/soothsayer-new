"use client";

import { useState } from "react";
import { TESTIMONIALS, type Testimonial } from "@/data/content";
import { cn } from "@/lib/cn";
import { ArrowButton } from "./ui/Button";
import { Quote } from "./ui/Icons";
import { Reveal } from "./ui/Reveal";
import { useCarousel } from "./ui/useCarousel";

const initials = (s: string) =>
  s.replace(/[^A-Za-z& ]/g, "").split(/\s+/).filter((w) => w && w !== "&").slice(0, 2).map((w) => w[0]).join("");

/** For two rows that fill column by column: reorders each six so they still read left to right, top to bottom. */
const inRows = (items: readonly Testimonial[]) =>
  items.flatMap((_, i) => {
    if (i % 6) return [];
    const six = items.slice(i, i + 6);
    return six.length < 6 ? six : [0, 3, 1, 4, 2, 5].map((k) => six[k]);
  });

function Card({ t, inGrid }: { t: Testimonial; inGrid: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      data-card
      className={cn("flex snap-start flex-col rounded-[10px] border border-line bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift", inGrid ? "min-w-0" : "w-[86vw] max-w-[400px] shrink-0 sm:w-[400px]")}
    >
      <header className="flex items-center gap-3">
        <span
          aria-hidden
          className="grid size-14 shrink-0 place-items-center rounded-[6px] bg-[linear-gradient(135deg,#0d2530,#0e5262)] font-display text-[17px] font-semibold text-brand-300"
        >
          {initials(t.company)}
        </span>
        <div>
          <p className="font-display text-[15px] font-semibold leading-tight text-ink">{t.role}</p>
          <p className="mt-1 text-[15px] text-ink-soft lg:text-[14px]">{t.company}</p>
        </div>
      </header>
      <Quote className="mt-6 h-4 w-6 text-brand" />
      <blockquote className="mt-4 flex-1 text-base leading-[1.75] text-ink-soft lg:text-[15px]">
        <p className={cn(!open && "line-clamp-6")}>{t.quote}</p>
      </blockquote>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-3 inline-flex min-h-11 items-center self-start text-[15px] font-medium text-ink underline-offset-4 lg:min-h-0 lg:text-[14px] hover:text-brand hover:underline"
      >
        {open ? "Show less" : "Read More"}
      </button>
    </article>
  );
}

/**
 * Client quotes in a carousel. The home page uses the defaults; the About page passes its own title and full list,
 * and `bare`, which leaves out the section's background and spacing so it can sit inside another section, and shows
 * the cards in two rows (six at a time on desktop), with the arrows moving on to the next six.
 */
export function Testimonials({ title = "Why they love working with us", items = TESTIMONIALS, bare = false }: { title?: string; items?: readonly Testimonial[]; bare?: boolean }) {
  const { ref, atStart, atEnd, prev, next } = useCarousel<HTMLDivElement>(bare);
  return (
    <section
      aria-labelledby="testimonials-title"
      className={cn("overflow-hidden", !bare && "bg-[linear-gradient(100deg,#f4f6f7_0%,#eef6f8_40%,#b9eef9_100%)] pt-20 pb-20 lg:pt-24 lg:pb-36 xl:pb-44")}
    >
      <div className={bare ? undefined : "container-page"}>
        <Reveal className="flex items-end justify-between gap-6">
          <h2 id="testimonials-title" className="h-section">{title}</h2>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <ArrowButton dir="prev" label="Previous testimonial" onClick={prev} disabled={atStart} />
            <ArrowButton dir="next" label="Next testimonial" onClick={next} disabled={atEnd} />
          </div>
        </Reveal>

        <div
          ref={ref}
          role="region"
          aria-label="Testimonials"
          tabIndex={0}
          className={cn("no-scrollbar mt-10 snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-6 pt-1 lg:gap-6", bare
            ? "grid grid-flow-col grid-rows-2 auto-cols-[88%] sm:auto-cols-[calc((100%-1.25rem)/2)] lg:auto-cols-[calc((100%-3rem)/3)]"
            : "-mx-4 flex scroll-pl-4 px-4 sm:mx-0 sm:scroll-pl-0 sm:px-0")}
        >
          {(bare ? inRows(items) : items).map((t) => <Card key={t.quote} t={t} inGrid={bare} />)}
        </div>

        <div className="mt-2 flex gap-2 sm:hidden">
          <ArrowButton dir="prev" label="Previous testimonial" onClick={prev} disabled={atStart} />
          <ArrowButton dir="next" label="Next testimonial" onClick={next} disabled={atEnd} />
        </div>
      </div>
    </section>
  );
}
