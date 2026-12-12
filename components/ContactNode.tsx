"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { LINKS } from "@/data/links";
import { EMAIL, PHONE, TEL } from "@/lib/data";
import s from "./ContactNode.module.css";

/** How long with no interaction before the card closes and the node tucks into the edge. */
const IDLE_MS = 5500;
/** Grace period after the mouse leaves, so crossing from node to card does not close it. */
const LEAVE_MS = 250;
/** Mouse movement this close to the right edge brings a tucked node back. */
const EDGE_PX = 140;

const QUICK_LINKS = [
  { label: "Company", href: LINKS.about },
  { label: "Contact Us", href: LINKS.contact },
  { label: "Careers", href: LINKS.careers },
];

/**
 * Floating contact node on the right edge (bottom-right on phones). A single node on a short
 * strand of the network; hover, click or tap opens the contact card.
 */
export function ContactNode() {
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [copied, setCopied] = useState<"" | "done" | "failed">("");
  const root = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);
  /** Set once the visitor clicks the node, so that a second click closes what hover opened. */
  const pinned = useRef(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const leaveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const cardId = useId();
  const path = usePathname();

  /** Keyboard users are never minimised from under their focus. */
  const keyboardInside = () => !!root.current?.querySelector(":focus-visible");

  const close = useCallback(() => {
    pinned.current = false;
    setOpen(false);
  }, []);

  const wake = useCallback(() => {
    setTucked(false);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(function rest() {
      // a resting mouse or keyboard focus means the card is still being read
      if (hovering.current || keyboardInside()) {
        idleTimer.current = setTimeout(rest, IDLE_MS);
        return;
      }
      close();
      setTucked(true);
    }, IDLE_MS);
  }, [close]);

  useEffect(() => {
    wake();
    let lastY = window.scrollY;
    const onScroll = () => {
      const delta = window.scrollY - lastY;
      if (Math.abs(delta) < 8) return;
      lastY = window.scrollY;
      if (delta < 0) return wake();
      if (keyboardInside()) return;
      hovering.current = false;
      close();
      setTucked(true);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.clientX > window.innerWidth - EDGE_PX) wake();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      clearTimeout(idleTimer.current);
      clearTimeout(leaveTimer.current);
    };
  }, [wake, close]);

  useEffect(() => close(), [path, close]);

  useEffect(() => {
    if (!open) return setCopied("");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) button.current?.focus();
      close();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  const copy = async () => {
    wake();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  };

  return (
    <aside
      ref={root}
      aria-label="Contact Soothsayer Analytics"
      className={s.root}
      data-open={open || undefined}
      data-tucked={(tucked && !open) || undefined}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        clearTimeout(leaveTimer.current);
        wake();
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        leaveTimer.current = setTimeout(() => {
          if (!keyboardInside()) close();
        }, LEAVE_MS);
      }}
      onPointerDown={wake}
      onPointerMove={wake}
      onKeyDown={wake}
      onFocus={wake}
      onBlur={(e) => {
        if (e.relatedTarget && !root.current?.contains(e.relatedTarget)) close();
      }}
    >
      {/* the strand that ties the node into the page's network */}
      <svg className={s.strand} viewBox="0 0 76 260" aria-hidden="true" focusable="false">
        <g className={s.edges}>
          <path d="M50 130 L22 82 L58 38 L76 8" />
          <path d="M50 130 L28 186 L62 222 L76 254" />
          <path d="M22 82 L76 96 M28 186 L76 170" />
        </g>
        <g className={s.signals}>
          <path d="M76 8 L58 38 L22 82 L50 130" pathLength="100" />
          <path d="M76 254 L62 222 L28 186 L50 130" pathLength="100" />
        </g>
        <g className={s.points}>
          <circle cx="22" cy="82" r="2.5" />
          <circle cx="58" cy="38" r="1.8" />
          <circle cx="28" cy="186" r="2.2" />
          <circle cx="62" cy="222" r="1.6" />
        </g>
      </svg>

      <button
        ref={button}
        type="button"
        className={s.node}
        aria-label={open ? "Close contact card" : "Open contact card"}
        aria-expanded={open}
        aria-controls={cardId}
        onClick={() => {
          wake();
          if (open && pinned.current) return close();
          pinned.current = true;
          setOpen(true);
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
          )}
        </svg>
      </button>

      <div id={cardId} className={s.card} inert={!open}>
        <p className={s.label}>Phone</p>
        <a className={s.phone} href={`tel:${TEL}`} aria-label={`Call ${PHONE}`}>
          {PHONE.replace("SOOTH", "")}
          <span>SOOTH</span>
        </a>

        <p className={s.label}>Email</p>
        <a className={s.email} href={LINKS.email}>{EMAIL}</a>
        <button type="button" className={s.copy} onClick={copy} aria-label="Copy email address">
          {copied === "done" ? "Copied" : copied === "failed" ? "Not copied" : "Copy"}
        </button>
        <span className="sr-only" role="status">
          {copied === "done" ? "Email address copied" : copied === "failed" ? "Email address could not be copied" : ""}
        </span>

        <ul className={s.links}>
          {QUICK_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
