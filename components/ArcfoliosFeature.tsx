"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { arcfoliosHref } from "@/data/productPages";
import { Weave } from "./arcfolios-weave";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-jakarta", display: "swap" });

const STATS = [
  { value: "6", text: "stages from first conversation to reviewer dossier" },
  { value: "3", text: "checks run in parallel: internal, external and strategy" },
  { value: "4", text: "scores on every idea: originality, internal overlap, strategy fit and timing" },
];

/** ArcFolios on the home page: the offer, the threads that reweave themselves through the six stages, and the three counts. */
export function ArcfoliosFeature() {
  return (
    <div className={`af ${jakarta.variable} flex flex-col justify-center bg-[var(--af-off)] text-[var(--af-charcoal)] lg:min-h-[646px]`}>
      <div className="container-page grid gap-3 pb-20 pt-6 lg:gap-4">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
          <div className="flex min-w-0 flex-col justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/solutions/arcfolios-logo.svg" alt="ArcFolios" width={2252} height={527} className="h-auto w-[176px] xl:w-[200px]" />
            <p className="mt-4 text-[13px] font-semibold text-[var(--af-crimson)]">ArcFolios: AI Idea Intake and Validation</p>
            <h2 className="mt-2 text-balance font-display text-[28px] leading-[1.14] tracking-[-0.02em] sm:text-[34px]">
              From a first conversation to a case a reviewer can act on.
            </h2>
            <p className="mt-3 max-w-[30em] text-[15px] leading-[1.6] text-[var(--af-text)]">
              ArcFolios researches every employee idea against your own documents, the outside market and your strategy, then hands
              reviewers an evidence-backed dossier.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:gap-3">
              <Link href={`${arcfoliosHref}#cta-form`} className={`${BUTTON} bg-[var(--af-crimson)] text-white [@media(hover:hover)]:hover:bg-[color-mix(in_srgb,var(--af-crimson)_84%,black)]`}>
                Book a demo
              </Link>
              <Link href={`${arcfoliosHref}#demo`} className={`${BUTTON} border-[1.5px] border-[var(--af-charcoal)] [@media(hover:hover)]:hover:bg-[var(--af-charcoal)] [@media(hover:hover)]:hover:text-white`}>
                <svg aria-hidden viewBox="0 0 12 12" className="size-2.5 fill-current"><path d="M1 0l11 6-11 6z" /></svg>
                Watch the demo
              </Link>
            </div>
          </div>

          <Weave />
        </div>

        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {STATS.map((stat) => (
            <li key={stat.value} className="flex min-w-0 items-center gap-4 rounded-[16px] border border-[var(--af-line)] bg-white px-4 py-3">
              <b className="w-5 shrink-0 font-display text-[34px] font-bold leading-none text-[var(--af-crimson)]">{stat.value}</b>
              <span className="text-[13px] leading-[1.4] text-[var(--af-text)]">{stat.text}</span>
            </li>
          ))}
          <li className="flex items-center rounded-[16px] bg-[var(--af-charcoal)] px-4 py-3 text-[13px] font-semibold leading-[1.45] text-white">
            In use for idea intake at a global industrial manufacturer since April 2026.
          </li>
        </ul>
      </div>
    </div>
  );
}

const BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-3 text-[13.5px] font-semibold transition-[background-color,color,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--af-crimson)] active:scale-[0.97] sm:px-6 sm:text-[15px]";
