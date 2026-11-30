"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Play } from "../ui/Icons";

export type Story = { title: string; src: string };

/**
 * One player and a playlist. Nothing downloads until the visitor presses play:
 * the video element is only created then, behind a drawn cover.
 */
export function VideoShowcase({ stories }: { stories: Story[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const story = stories[active];
  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr] lg:items-start">
      <div className="overflow-hidden rounded-[18px] border border-white/12 bg-[#061c23] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
        <div className="relative aspect-video">
          {playing ? (
            <video key={story.src} src={story.src} controls autoPlay playsInline aria-label={story.title} className="absolute inset-0 size-full bg-black" />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 flex w-full flex-col items-center justify-center gap-5 px-6 text-center transition-transform duration-150 ease-out active:scale-[0.99]"
            >
              <svg aria-hidden viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
                <defs>
                  <radialGradient id="vs-glow" cx="0.5" cy="0.4" r="0.65">
                    <stop offset="0" stopColor="#11586b" />
                    <stop offset="1" stopColor="#051920" />
                  </radialGradient>
                </defs>
                <rect width="640" height="360" fill="url(#vs-glow)" />
                <g fill="none" stroke="#6fdcf0">
                  {[70, 120, 175, 235, 300].map((r, i) => <circle key={r} cx="320" cy="150" r={r} strokeOpacity={0.24 - i * 0.04} />)}
                  <path d="M0 296C120 262 190 330 320 296S520 262 640 296M0 322C120 288 190 356 320 322S520 288 640 322" strokeOpacity="0.18" />
                </g>
              </svg>
              <span className="relative grid size-[72px] place-items-center rounded-full bg-brand text-white shadow-[0_0_0_10px_rgb(0_180_216/0.18),0_18px_36px_-10px_rgb(0_180_216/0.7)] transition-transform duration-200 ease-out group-hover:scale-105">
                <Play className="ml-1 size-7" />
              </span>
              <span className="relative max-w-[520px] font-display text-lg font-semibold leading-snug text-white sm:text-2xl">{story.title}</span>
              <span className="sr-only">Play video</span>
            </button>
          )}
        </div>
      </div>

      <ul className="space-y-2">
        {stories.map((s, n) => {
          const on = n === active;
          return (
            <li key={s.src}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(n);
                  setPlaying(true);
                }}
                className={cn(
                  "flex min-h-[60px] w-full items-center gap-3.5 rounded-[12px] border px-4 py-3 text-left transition-[transform,background-color,border-color] duration-200 ease-out active:scale-[0.985]",
                  on ? "border-brand bg-brand/12" : "border-white/10 bg-white/[0.04] hover:border-brand/50",
                )}
              >
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-200", on ? "bg-brand text-white" : "bg-white/10 text-brand-300")}>
                  <Play className="ml-0.5 size-3.5" />
                </span>
                <span className="text-[14.500px] font-medium leading-snug text-white">{s.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
