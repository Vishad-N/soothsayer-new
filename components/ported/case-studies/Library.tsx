"use client";

import Link from "next/link";
import { CaseRows } from "../ui/CaseRows";
import { matches, useCaseFilter } from "./CaseFilter";
import { Chips } from "./Chips";

export function Library() {
  const { cases, filter, setFilter, query, setQuery } = useCaseFilter();
  const count = cases.filter((c) => matches(c, query, filter)).length;

  return (
    <>
      <div className="finder">
        <label htmlFor="q" className="sr">Search case studies</label>
        <input id="q" type="search" placeholder="Try forecasting, claims or vision" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Chips className="small" />
      </div>
      <p id="count" aria-live="polite">{filter === "all" && !query.trim() ? "Showing every case study" : count ? "Showing the case studies that match" : "No case study matches"}</p>
      <ul className="rows" id="list"><CaseRows cases={cases} withTag isHidden={(c) => !matches(c, query, filter)} /></ul>
      <p className="empty" hidden={count > 0}>No case study matches that search. <button type="button" onClick={() => { setQuery(""); setFilter("all"); }}>Clear the filters</button>, or <Link href="/contact">ask us about your problem</Link>.</p>
    </>
  );
}
