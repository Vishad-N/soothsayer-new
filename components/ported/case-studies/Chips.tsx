"use client";

import { FILTER_KEYS, SHORT, useCaseFilter } from "./CaseFilter";

export function Chips({ className = "" }: { className?: string }) {
  const { filter, setFilter } = useCaseFilter();
  return (
    <div className={`chips ${className}`.trim()} role="group" aria-label="Filter by industry">
      <button type="button" className="chip" aria-pressed={filter === "all"} data-f="all" onClick={() => setFilter("all")}>
        All
      </button>
      {FILTER_KEYS.map((k) => (
        <button key={k} type="button" className="chip" aria-pressed={filter === k} data-f={k} onClick={() => setFilter(k)}>
          <i className={`k-${k}`} />{SHORT[k]}
        </button>
      ))}
    </div>
  );
}
