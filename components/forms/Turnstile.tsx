"use client";

import { useEffect, useRef } from "react";

/** Public key, read while building. Without it no captcha is loaded and the forms work as before. */
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export const TOKEN_FIELD = "cf-turnstile-response";

type Api = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string | undefined;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
const api = () => (window as unknown as { turnstile?: Api }).turnstile;

let loading: Promise<void> | undefined;
function load() {
  return (loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(new Error("turnstile did not load"));
    };
    document.head.appendChild(script);
  }));
}

/**
 * The token to send with `form`. The check runs in the background, so someone who presses Send
 * straight away is held for a moment. Empty if it never finishes; the server then refuses the form.
 */
export async function turnstileToken(form: HTMLFormElement, wait = 15_000) {
  if (!SITE_KEY) return "";
  const until = Date.now() + wait;
  for (;;) {
    const token = form.querySelector<HTMLInputElement>(`[name="${TOKEN_FIELD}"]`)?.value;
    if (token || Date.now() > until) return token || "";
    await new Promise((r) => setTimeout(r, 200));
  }
}

/**
 * Cloudflare Turnstile, to be placed inside a <form>. It loads once the form is on screen (forms in
 * closed pop-ups cost nothing) and shows itself only if the visitor has to do something.
 * A token works once, so pass `failed` to get a new one after a send that did not go through.
 */
export function Turnstile({ failed, className }: { failed: boolean; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string>(undefined);

  useEffect(() => {
    const el = box.current;
    const form = el?.closest("form");
    if (!SITE_KEY || !el || !form) return;
    let gone = false;
    const start = () => {
      load()
        .then(() => {
          if (gone || widget.current) return;
          widget.current = api()?.render(el, { sitekey: SITE_KEY, appearance: "interaction-only", size: "flexible" });
        })
        .catch(() => undefined);
    };
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        seen.disconnect();
        start();
      }
    }, { rootMargin: "200px" });
    seen.observe(form);
    // also start on first use, in case the observer is late
    form.addEventListener("focusin", start, { once: true });
    return () => {
      gone = true;
      seen.disconnect();
      form.removeEventListener("focusin", start);
      if (widget.current) api()?.remove(widget.current);
      widget.current = undefined;
    };
  }, []);

  useEffect(() => {
    if (failed && widget.current) api()?.reset(widget.current);
  }, [failed]);

  return SITE_KEY ? <div ref={box} className={className} /> : null;
}
