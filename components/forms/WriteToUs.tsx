"use client";

import { useId, useRef } from "react";
import { Close } from "../ui/Icons";
import { LeadForm } from "./LeadForm";

/**
 * "Prefer to write to us?": a text link that opens the short form (name, company, role, industry,
 * what you want to achieve) in a dialog. Self-contained, so it can sit beside the page's main
 * lead dialog or booking button without sharing its #cta-form hook.
 */
export function WriteToUs({ className, label = "Prefer to write to us?", source }: { className?: string; label?: string; source?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const open = () => {
    const d = ref.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className={className ?? "inline-flex min-h-11 items-center justify-center text-[15px] text-white/80 underline underline-offset-4 transition-colors hover:text-brand-300"}
      >
        {label}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={id}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onClose={() => { document.documentElement.style.overflow = ""; }}
        className="lead-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[min(680px,calc(100vw-1.5rem))] overflow-hidden rounded-[18px] border border-white/15 bg-[#0a1d24] p-0 text-left text-white shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)]"
      >
        <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
            <h2 id={id} className="font-display text-[20px] font-semibold leading-snug sm:text-[24px]">Tell us what you want to achieve</h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close form"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-[border-color,color,transform] duration-150 ease-out hover:border-brand hover:text-brand-300 active:scale-[0.95]"
            >
              <Close className="size-5" />
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6">
            <LeadForm form="Services enquiry" variant="write" topic={source} submitLabel="Send" bare />
          </div>
        </div>
      </dialog>
    </>
  );
}
