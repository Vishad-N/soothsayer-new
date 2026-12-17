"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

/** Groups of people side by side in one window, with a switch that slides between them. */
export function PeopleTabs({ tabs }: { tabs: { label: string; panel: ReactNode }[] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const [height, setHeight] = useState<number>();
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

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
    <div className="ptabs" style={{ "--i": active, "--n": tabs.length } as CSSProperties}>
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
