"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { ytThumb } from "@/data/images";
import { cn } from "@/lib/cn";
import { Play } from "../ui/Icons";
import { EASE } from "./kit";

export type Video = { id: string; title: string; length: string };

/** One large player and a playlist. YouTube loads only after the visitor presses play. */
export function Videos({ items }: { items: Video[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const v = items[active];
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:items-start">
      <div className="overflow-hidden rounded-[18px] border border-line bg-deep p-2 shadow-lift">
        <div className="relative aspect-video overflow-hidden rounded-[12px] bg-abyss">
          {playing ? (
            <iframe
              key={v.id}
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
              title={v.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${v.title}`} className="group absolute inset-0 w-full">
              <AnimatePresence initial={false}>
                <motion.span key={v.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
                  <Image src={ytThumb(v.id)} alt="" fill sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" />
                </motion.span>
              </AnimatePresence>
              <span aria-hidden className="absolute inset-0 grid place-items-center bg-abyss/20">
                <span data-play className="grid size-[76px] place-items-center rounded-full bg-brand text-white shadow-[0_0_0_10px_rgb(0_180_216/0.22),0_18px_36px_-10px_rgb(0_0_0/0.6)] transition-transform duration-200 ease-out group-hover:scale-105">
                  <Play className="ml-1 size-8" />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
      <ul className="space-y-3">
        {items.map((it, n) => {
          const on = n === active;
          return (
            <li key={it.id}>
              <button type="button" aria-pressed={on} onClick={() => { setActive(n); setPlaying(true); }}
                className={cn("flex w-full items-center gap-4 rounded-[14px] border p-3 text-left transition-[border-color,box-shadow,background-color,transform] duration-200 ease-out active:scale-[0.99]", on ? "border-brand bg-brand-50 shadow-card" : "border-line bg-white hover:border-brand/45")}>
                <span className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-[8px] bg-deep sm:w-28">
                  <Image src={ytThumb(it.id)} alt="" fill sizes="112px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14.5px] font-semibold leading-snug text-ink">{it.title}</span>
                  <span className="mt-1 block font-mono text-[12px] tracking-widest text-[#007a96]">{it.length}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
