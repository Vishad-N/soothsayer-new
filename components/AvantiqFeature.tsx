"use client";

import { Inter, Outfit } from "next/font/google";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./AvantiqFeature.module.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-outfit", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

/* Wording is that of the reviewed AvantiQ option 2. */
const PILLARS = [
  { name: "Build", text: "A reviewable starter project, generated from a form or the command line", Art: BuildArt },
  { name: "Govern", text: "Approved models, scoped data and guardrails across every agent", Art: GovernArt },
  { name: "Operate", text: "Runs, health, tokens and model cost for every application in one view", Art: OperateArt },
];

const APPS = [
  { name: "Financial research", steps: ["Evidence collection", "Analysis", "Research report"] },
  { name: "Customer support", steps: ["Customer context", "Support reasoning", "Response"] },
  { name: "Red-flag detection", steps: ["Case inputs", "Risk analysis", "Findings"] },
  { name: "Production disruption", steps: ["Operational evidence", "Impact", "Response guidance"] },
  { name: "Dealership finance", steps: ["Business question", "Guarded data query", "Answer"] },
];

/** The Q of the AvantiQ mark, built from blocks. The last three are its tail, in off white. */
const Q = ["0111110", "1111111", "1100011", "1100011", "1100111", "1111111", "0111110", "0000011"];

const BTN = "inline-flex min-h-12 items-center justify-center rounded-[10px] px-2 text-center text-[13.5px] sm:px-6 sm:text-[15px] font-semibold transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2";
const DEEP = "bg-[linear-gradient(145deg,#2f685d_0%,#1b3f39_52%,#0e2620_100%)] text-[#fafbf9]";

/** AvantiQ, sized to sit on one face of the home page cuboid. */
export function AvantiqFeature() {
  return (
    <div className={`av ${outfit.variable} ${inter.variable} flex items-center bg-[linear-gradient(180deg,#eef2ec,#e2eae4)] font-sans text-ink`}>
      <div className="container-page grid gap-3 pb-20 pt-6 lg:grid-cols-2 lg:gap-4 xl:grid-cols-[minmax(0,1fr)_360px_340px]">
        <div className={`${DEEP} flex min-w-0 flex-col items-start justify-center rounded-[20px] p-5 sm:p-6`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/solutions/avantiq-logo-reverse.svg" alt="AvantiQ" width={1489} height={270} className="h-auto w-[150px] sm:w-[170px]" />
          <h2 className="mt-4 text-balance font-display text-[30px] font-semibold leading-[1.08] sm:text-[38px] xl:text-[40px]">Build AI agents. Own your platform.</h2>
          <p className="mt-3 text-[15px] leading-[1.55] text-white/80">
            AvantiQ is the foundation your developers use to build, govern and operate every AI agent application across the business, with one view of runs, cost and controls.
          </p>
          <div className="mt-4 grid w-full grid-cols-2 gap-2 sm:mt-5 sm:flex sm:w-auto sm:gap-3">
            <Link href="/solutions/avantiq#cta-form" className={`${BTN} bg-[#ffcb05] text-[#1b2b28] hover:bg-[#ffd84a] focus-visible:outline-[#ffcb05]`}>Book a walkthrough</Link>
            <Link href="/solutions/avantiq#how-it-works" className={`${BTN} border-2 border-white/35 hover:border-[#ffcb05] focus-visible:outline-white`}>See how it works</Link>
          </div>
        </div>

        <Mosaic />
        <Applications />

        <div className="grid gap-3 lg:col-span-full lg:grid-cols-3 lg:gap-4">
          {PILLARS.map(({ name, text, Art }) => (
            <div key={name} className="flex min-w-0 items-center gap-4 rounded-[20px] border border-[#d3e0da] bg-[#fafbf9] p-3 sm:px-4">
              <Art />
              <div className="min-w-0">
                <h3 className="font-display text-[19px] font-semibold leading-tight text-brand">{name}</h3>
                <p className="mt-1 text-[13px] leading-[1.45] text-ink-soft">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Mosaic() {
  return (
    <div aria-hidden className="hidden aspect-square min-h-0 place-items-center self-center rounded-[20px] bg-[linear-gradient(145deg,#ffe574_0%,#ffcb05_52%,#eeb300_100%)] xl:grid">
      <svg viewBox="-4 -4 312 356" className="h-auto w-[70%] overflow-visible">
        {Q.flatMap((row, r) =>
          [...row].map((on, c) =>
            on === "1" ? (
              <rect
                key={`${r}-${c}`}
                className={styles.cell}
                x={c * 44}
                y={r * 44}
                width="40"
                height="40"
                rx="11"
                fill={r === 7 || (r === 4 && c === 4) ? "#fafbf9" : "#1b3f39"}
                style={{ "--dx": `${(c - 3) * 38}px`, "--dy": `${(r - 3.5) * 38}px`, animationDelay: `${(r + c) * 0.07}s`, transformOrigin: `${c * 44 + 20}px ${r * 44 + 20}px` } as React.CSSProperties}
              />
            ) : null,
          ),
        )}
      </svg>
    </div>
  );
}

/** The five reference applications: pick a name on the left, its three steps run down the right. */
function Applications() {
  const [app, setApp] = useState(0);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setApp((a) => (a + 1) % APPS.length), 3200);
    return () => clearInterval(timer);
  }, [picked]);

  return (
    <div className={`${DEEP} flex min-w-0 flex-col justify-center rounded-[20px] p-5`}>
      <h3 className="text-balance font-display text-[17px] font-semibold leading-snug">Independent applications. One familiar pattern.</h3>
      <p className="mt-1.5 text-[12.5px] leading-[1.45] text-white/75">Reference applications built on AvantiQ show how the same foundation is reused.</p>

      <div className="mt-4 grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-4">
        <ul className="grid gap-1">
          {APPS.map((a, i) => (
            <li key={a.name}>
              <button
                type="button"
                aria-pressed={i === app}
                onClick={() => {
                  setApp(i);
                  setPicked(true);
                }}
                className="min-h-8 w-full rounded-[8px] px-2.5 text-left text-[12.5px] font-medium leading-tight text-white/80 transition-transform duration-200 ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white active:scale-[0.97] aria-pressed:bg-[#ffcb05] aria-pressed:font-semibold aria-pressed:text-[#1b2b28] [@media(hover:hover)]:hover:bg-white/10 [@media(hover:hover)]:aria-pressed:hover:bg-[#ffcb05]"
              >
                {a.name}
              </button>
            </li>
          ))}
        </ul>
        {/* keyed, so each choice draws its own line from the top */}
        <ol key={app} aria-label={APPS[app].name} className={styles.route}>
          {APPS[app].steps.map((step, i) => (
            <li key={step} style={{ "--stop": i } as React.CSSProperties}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ------------------------------------------------------ small drawings --- */

const ART = "h-auto w-[92px] shrink-0 sm:w-[120px] lg:w-[104px] xl:w-[132px]";

/** A form turns into a project folder. */
function BuildArt() {
  return (
    <svg aria-hidden viewBox="0 0 200 140" className={ART}>
      <rect x="4" y="10" width="80" height="120" rx="10" fill="#fff" stroke="#d8e7e1" strokeWidth="3" />
      {[24, 48, 72].map((y, i) => (
        <rect key={y} className={styles.type} x="16" y={y} width={[56, 40, 62][i] - 6} height="10" rx="5" fill="#28574f" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      <rect className={styles.press} x="16" y="100" width="56" height="18" rx="9" fill="#ffcb05" />
      <path className={styles.dash} d="M92 70h16" stroke="#28574f" strokeWidth="5" strokeLinecap="round" strokeDasharray="3 10" />
      <path d="M116 18h30l8 10h34a7 7 0 017 7v7h-79z" fill="#ffcb05" />
      <rect x="116" y="36" width="80" height="94" rx="10" fill="#1b3f39" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className={styles.file} style={{ animationDelay: `${1.4 + i * 0.25}s` }}>
          <rect x={128 + (i % 2) * 12} y={50 + i * 19} width="10" height="11" rx="2.5" fill="#ffcb05" />
          <rect x={143 + (i % 2) * 12} y={53 + i * 19} width={[34, 26, 40, 30][i]} height="6" rx="3" fill="#d8e7e1" />
        </g>
      ))}
    </svg>
  );
}

/** A shield, and three controls switching on. */
function GovernArt() {
  return (
    <svg aria-hidden viewBox="0 0 200 140" className={ART}>
      <circle className={styles.orbit} cx="64" cy="70" r="58" fill="none" stroke="#28574f" strokeOpacity=".45" strokeWidth="3" strokeDasharray="4 11" />
      <path d="M64 26l36 13v29c0 23-16 40-36 49-20-9-36-26-36-49V39z" fill="#1b3f39" />
      <path className={styles.check} d="M47 70l12 12 24-26" pathLength="100" fill="none" stroke="#ffcb05" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      {[24, 58, 92].map((y, i) => (
        <g key={y}>
          <rect className={styles.track} x="136" y={y} width="58" height="26" rx="13" style={{ animationDelay: `${i * 0.5}s` }} />
          <circle className={styles.knob} cx="149" cy={y + 13} r="9" fill="#fff" style={{ animationDelay: `${i * 0.5}s` }} />
        </g>
      ))}
    </svg>
  );
}

/** One live view. */
function OperateArt() {
  const line = "M6 96C24 90 32 60 50 66S76 100 94 80 122 34 142 46 172 74 184 40 192 22 196 18";
  return (
    <svg aria-hidden viewBox="0 0 200 140" className={ART}>
      {[30, 62, 94].map((y) => <path key={y} d={`M6 ${y}H196`} stroke="#d8e7e1" strokeWidth="2" />)}
      {[24, 40, 30, 52, 36, 62, 46, 70].map((h, i) => (
        <rect key={i} className={styles.col} x={12 + i * 23} y={128 - h} width="13" height={h} rx="4" fill={i % 3 === 2 ? "#ffcb05" : "#cfe0d9"} style={{ animationDelay: `${-i * 0.23}s` }} />
      ))}
      <path className={styles.check} d={line} pathLength="100" fill="none" stroke="#1b3f39" strokeWidth="5" strokeLinecap="round" />
      <circle r="8" fill="#ffcb05" stroke="#1b3f39" strokeWidth="4">
        <animateMotion dur="5s" repeatCount="indefinite" path={line} />
      </circle>
    </svg>
  );
}
