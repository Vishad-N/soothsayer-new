"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

/** Groups of people side by side in one window, with a switch that slides between them. */
export function PeopleTabs({ tabs, anchor }: { /** The id of the whole block, so a link can land on it. */ anchor?: string; tabs: { label: string; panel: ReactNode; /** An address like /about#testimonials opens this group. */ hash?: string }[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [height, setHeight] = useState<number>();
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const tabsRef = useRef(tabs);

  /* a link to /about#testimonials opens that group and brings it into view */
  useEffect(() => {
    const hashes = tabsRef.current.map((tab) => tab.hash);
    const open = () => {
      const at = hashes.findIndex((h) => h && h === window.location.hash.slice(1));
      if (at < 0) return;
      setActive(at);
      window.setTimeout(() => root.current?.scrollIntoView({ block: "start", behavior: "smooth" }), 150);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  /* the window takes the height of the group on show */
  useEffect(() => {
    const panel = panels.current[active];
    if (!panel) return;
    const watch = new ResizeObserver(() => setHeight(panel.offsetHeight));
    watch.observe(panel);
    return () => watch.disconnect();
  }, [active]);

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="ptabs" id={anchor} ref={root} style={{ "--i": active, "--n": tabs.length } as CSSProperties}>
      <div className="ptabs-switch" role="tablist" onKeyDown={onKey}>
        <span className="ptabs-pill" aria-hidden="true" />
        {tabs.map((tab, i) => (
          <button key={tab.label} ref={(el) => { buttons.current[i] = el; }} type="button" role="tab"
            id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`} aria-selected={i === active}
            tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
            {tab.label}
          </button>
        ))}
      </div>
      <div className="ptabs-window" style={{ height }}>
        <div className="ptabs-track">
          {tabs.map((tab, i) => (
            <div key={tab.label} ref={(el) => { panels.current[i] = el; }} className="ptabs-panel" role="tabpanel"
              id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} inert={i !== active}>
              {tab.panel}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
