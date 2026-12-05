"use client";

import { useEffect, useState } from "react";

/**
 * False at first; true once the page has loaded, `delay` ms have passed and the browser has a free
 * moment. Heavy decoration waits for this, so the words and buttons are never held up by it.
 */
export function useAfterLoad(delay = 0) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer = 0;
    let idle = 0;
    const wait = () => {
      timer = window.setTimeout(() => {
        /* Safari has no requestIdleCallback */
        if ("requestIdleCallback" in window) idle = requestIdleCallback(() => setReady(true), { timeout: 1200 });
        else setReady(true);
      }, delay);
    };
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      window.removeEventListener("load", wait);
      clearTimeout(timer);
      if (idle) cancelIdleCallback(idle);
    };
  }, [delay]);
  return ready;
}
