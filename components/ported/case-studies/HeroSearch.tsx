"use client";

import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { caseHref, INDUSTRIES } from "@/lib/data";
import { matches, useCaseFilter } from "./CaseFilter";
import { SmartLink } from "../ui/SmartLink";

const SHOWN = 5;

/** Search at the top of the page: the closest studies appear under the box as the visitor types. */
export function HeroSearch() {
  const { cases, filter, query, setQuery } = useCaseFilter();
  const typed = query.trim().length > 0;
  const found = typed ? cases.filter((c) => matches(c, query, filter)) : [];
  const toLibrary = () => document.getElementById("library")?.scrollIntoView();

  return (
    <div className="hsearch">
      <form role="search" onSubmit={(e) => { e.preventDefault(); toLibrary(); }}>
        <label htmlFor="hero-q" className="sr">Search case studies</label>
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <input id="hero-q" type="search" autoComplete="off" enterKeyHint="search" placeholder="Try forecasting, claims or vision"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        {typed && (
          <button type="button" onClick={() => { setQuery(""); document.getElementById("hero-q")?.focus(); }}>Clear</button>
        )}
      </form>
      <p className="sr" role="status">{typed ? `${found.length} case ${found.length === 1 ? "study" : "studies"} found` : ""}</p>
      {typed && (
        <div className="hresults">
          {found.length > 0 ? (
            <ul>
              {found.slice(0, SHOWN).map((c) => (
                <li key={c.slug}>
                  <SmartLink href={caseHref(c.slug)}>
                    <span>{c.title}</span>
                    <em>{INDUSTRIES[c.industry].name}</em>
                    <ArrowIcon />
                  </SmartLink>
                </li>
              ))}
            </ul>
          ) : (
            <p>No case study matches that search. Try another word or choose All.</p>
          )}
          {found.length > SHOWN && (
            <button type="button" onClick={toLibrary}>See all {found.length} in the library</button>
          )}
        </div>
      )}
    </div>
  );
}
