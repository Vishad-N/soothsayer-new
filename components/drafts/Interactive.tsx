"use client";

import { Children, useId, useState } from "react";
import { cn } from "@/lib/cn";

/** Pill tabs over server-rendered panels. Every panel stays in the page; one shows at a time. */
export function DraftTabs({ labels, panes, dark, name }: { labels: string[]; panes: React.ReactNode[]; dark?: boolean; name: string }) {
  const uid = useId();
  const [on, setOn] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label={name} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {labels.map((label, n) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${uid}-tab-${n}`}
            aria-selected={n === on}
            aria-controls={`${uid}-panel-${n}`}
            onClick={() => setOn(n)}
            className={cn(
              "min-h-11 shrink-0 rounded-full border px-5 text-[14.5px] font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.97]",
              n === on
                ? "border-transparent bg-brand text-[#04141a]"
                : dark
                  ? "border-white/20 text-white/80 hover:border-brand hover:text-white"
                  : "border-line bg-white text-ink-soft hover:border-brand/60 hover:text-ink",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {panes.map((pane, n) => (
        <div key={labels[n]} role="tabpanel" id={`${uid}-panel-${n}`} aria-labelledby={`${uid}-tab-${n}`} hidden={n !== on} className="mt-8">
          {pane}
        </div>
      ))}
    </div>
  );
}

/** A grid that shows the first `step` items, then more on request. */
export function ShowMore({ children, step, label, className, dark }: { children: React.ReactNode; step: number; label: string; className: string; dark?: boolean }) {
  const items = Children.toArray(children);
  const [count, setCount] = useState(step);
  return (
    <>
      <ul className={className}>{items.slice(0, count)}</ul>
      {count < items.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setCount((c) => c + step)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-[6px] border px-6 text-[15px] font-medium transition-[border-color,color,transform] duration-200 ease-out hover:border-brand active:scale-[0.97]",
              dark ? "border-white/25 text-white" : "border-line bg-white text-ink",
            )}
          >
            {label} <span aria-hidden>↓</span>
          </button>
        </div>
      )}
    </>
  );
}
