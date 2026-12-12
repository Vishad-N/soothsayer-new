"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { INDUSTRIES, type CaseStudy, type IndustryKey } from "@/lib/data";

export type Filter = IndustryKey | "all";

export const FILTER_KEYS: IndustryKey[] = ["mfg", "ins", "retail", "energy", "health", "cross"];

export const SHORT: Record<IndustryKey, string> = {
  mfg: "Manufacturing", retail: "Supply chain and retail", ins: "Insurance",
  energy: "Energy", health: "Healthcare", cross: "Cross-industry",
};

/* words a visitor may type that titles say differently */
const SYNONYMS: Record<string, string[]> = {
  forecast: ["forecast", "predict"],
  optimization: ["optim", "efficiency"],
  optimiz: ["optim", "efficiency"],
  detection: ["detect", "inspection", "crack", "dedup"],
  detect: ["detect", "inspection", "crack", "dedup"],
  text: ["text", "email", "notes", "document", "report", "extractor", "resume"],
  vision: ["vision", "visual", "image", "video", "inspection", "crack"],
};

/** Every word typed must be found, in the title or the industry, and the chosen industry must agree. */
export function matches(c: CaseStudy, query: string, filter: Filter) {
  if (filter !== "all" && c.industry !== filter) return false;
  const text = `${c.title} ${INDUSTRIES[c.industry].name} ${SHORT[c.industry]}`.toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((word) => {
    // "forecasting" finds "forecast" and "claims" finds "claim"
    const stem = word.length > 4 ? word.replace(/(ing|s)$/, "") : word;
    return (SYNONYMS[word] ?? SYNONYMS[stem] ?? [stem]).some((s) => text.includes(s));
  });
}

interface State {
  cases: readonly CaseStudy[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  query: string;
  setQuery: (q: string) => void;
}

const Context = createContext<State | null>(null);

/** The industry filter is shared by the dot field and the library; the search text belongs to the library. */
export function CaseFilterProvider({ cases, children }: { cases: readonly CaseStudy[]; children: ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const value = useMemo(() => ({ cases, filter, setFilter, query, setQuery }), [cases, filter, query]);
  return <Context value={value}>{children}</Context>;
}

export function useCaseFilter() {
  const state = useContext(Context);
  if (!state) throw new Error("useCaseFilter needs a CaseFilterProvider above it");
  return state;
}
