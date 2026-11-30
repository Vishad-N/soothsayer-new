"use client";

import { useEffect, useId, useRef } from "react";
import { KeycapButton } from "../ui/KeycapButton";
import { Close } from "../ui/Icons";
import { LeadForm, type LeadFormProps } from "./LeadForm";

/**
 * A page's lead form in a pop-up, with the button that opens it. Every other link to
 * "#cta-form" on the page (hero buttons, "Contact Us" links) opens the same pop-up.
 * Use once per page.
 *
 * Built on <dialog>: focus stays inside while open, Escape closes it, and focus returns to
 * where it was. What the visitor has typed is kept if they close it and come back.
 */
export function LeadDialog({ title, trigger, form }: { title: string; trigger: string; form: LeadFormProps }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current!;
    const root = document.documentElement;
    const open = () => {
      if (dialog.open) return;
      dialog.showModal();
      root.style.overflow = "hidden"; // the page behind stays put
    };
    const unlock = () => (root.style.overflow = "");
    const onClick = (e: MouseEvent) => {
      // leave "open in new tab" and the like alone
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target as Element).closest?.('a[href="#cta-form"]')) return;
      e.preventDefault();
      open();
    };
    document.addEventListener("click", onClick, true);
    dialog.addEventListener("close", unlock);
    // an address shared with #cta-form on the end opens straight onto the form
    if (window.location.hash === "#cta-form") open();
    return () => {
      document.removeEventListener("click", onClick, true);
      dialog.removeEventListener("close", unlock);
      unlock();
    };
  }, []);

  return (
    <>
      <KeycapButton href="#cta-form" fullWidthMobile className="mt-9">{trigger}</KeycapButton>
      <dialog
        ref={ref}
        aria-labelledby={id}
        // a click on the dimmed area outside the panel closes it
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="lead-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[min(760px,calc(100vw-1.5rem))] overflow-hidden rounded-[18px] border border-white/15 bg-[#0a1d24] p-0 text-left text-white shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)]"
      >
        <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
            <h2 id={id} className="font-display text-[20px] font-semibold leading-snug sm:text-[24px]">{title}</h2>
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
            <LeadForm {...form} bare />
          </div>
        </div>
      </dialog>
    </>
  );
}
