"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AVANTIQ_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { ArrowRight } from "../../ui/Icons";
import { EASE, Ico, Rise, useCycle, useStage } from "../kit";

/**
 * "Your team builds the next application": one line of progress through two sessions into the
 * lab. Each card has a scene of what happens in it, which replays when the line reaches it:
 * pieces snap into an application, then the application is plugged in, then it is yours.
 */
const dur = (reduce: boolean, delay = 0, d = 0.55) => (reduce ? { duration: 0 } : { duration: d, delay, ease: EASE });

const Icon = ({ name, x, y, s = 22, color }: { name: string; x: number; y: number; s?: number; color: string }) => (
  <g transform={`translate(${x - s / 2} ${y - s / 2})`} color={color}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
);

const Word = ({ x, y, children, color = "#1B2B28", size = 12.5, anchor = "middle" }: { x: number; y: number; children: React.ReactNode; color?: string; size?: number; anchor?: "start" | "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight="600" fill={color} fontFamily="var(--font-sans)">{children}</text>
);

function Pass({ x, y, delay, reduce }: { x: number; y: number; delay: number; reduce: boolean }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.35, delay }} style={{ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" }}>
      <circle cx={x} cy={y} r="10" fill="#FFCB05" />
      <path d={`M${x - 4.5} ${y}l3.500 3.500 6-7`} fill="none" stroke="#1B2B28" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>
  );
}

/* Session 1: agents, tools, prompts and workflows snap together, then local tests pass */
function Foundations({ reduce }: { reduce: boolean }) {
  const blocks = [["agent", "Agents", 30, 22, -40, -26], ["tool", "Tools", 166, 22, 40, -26], ["prompt", "Prompts", 30, 82, -40, 18], ["flow", "Workflows", 166, 82, 40, 18]] as const;
  return (
    <g>
      {blocks.map(([icon, label, x, y, fx, fy], i) => (
        <motion.g key={label} initial={{ x: fx, y: fy, opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.75, bounce: 0.22, delay: 0.1 + i * 0.16 }}>
          <rect x={x} y={y} width="124" height="52" rx="13" fill="#fff" stroke="#C9D8D3" />
          <rect x={x + 9} y={y + 10} width="32" height="32" rx="10" fill="#E6EEEB" />
          <Icon name={icon} x={x + 25} y={y + 26} color="#28574F" />
          <Word x={x + 49} y={y + 31} anchor="start">{label}</Word>
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={dur(reduce, 0.95)}>
        <rect x="30" y="148" width="260" height="38" rx="12" fill="#1B2B28" />
        <Word x={48} y={171} anchor="start" color="#FAFBF9" size={12.5}>Local tests</Word>
        {[0, 1, 2, 3].map((i) => <Pass key={i} x={192 + i * 26} y={167} delay={1.3 + i * 0.22} reduce={reduce} />)}
      </motion.g>
    </g>
  );
}

/* Session 2: the application is wired to everything around it */
function Integration({ reduce }: { reduce: boolean }) {
  const ports = [["plug", "APIs", 52, 40], ["identity", "Identity", 52, 104], ["shield", "Guardrails", 52, 168], ["model", "Models", 268, 40], ["trace", "Tracing", 268, 104], ["deploy", "Your CI/CD", 268, 168]] as const;
  return (
    <g>
      {ports.map(([icon, label, x, y], i) => {
        const left = x < 160;
        const d = `M160 104C${left ? 124 : 196} 104 ${left ? 116 : 204} ${y} ${left ? x + 22 : x - 22} ${y}`;
        return (
          <g key={label}>
            <motion.path d={d} fill="none" stroke="#4F8A7E" strokeWidth="2.200" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={dur(reduce, 0.25 + i * 0.2, 0.5)} />
            <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.55, bounce: 0.3, delay: 0.55 + i * 0.2 }} style={{ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" }}>
              <circle cx={x} cy={y} r="22" fill="#fff" stroke="#B3C8C1" strokeWidth="1.500" />
              <Icon name={icon} x={x} y={y} color="#28574F" />
              <Word x={x} y={y + 35} size={11}>{label}</Word>
            </motion.g>
          </g>
        );
      })}
      <circle cx="160" cy="104" r="34" fill="#28574F" />
      <circle cx="160" cy="104" r="43" fill="none" stroke="#4F8A7E" strokeOpacity="0.5" strokeDasharray="4 6" />
      <Icon name="build" x={160} y={104} s={34} color="#fff" />
    </g>
  );
}

/* the lab: their own application goes from generated to reviewed */
function Lab({ reduce }: { reduce: boolean }) {
  const steps = ["Generate", "Connect approved data", "Run and test", "Inspect a trace", "Review readiness"];
  return (
    <g>
      <rect x="22" y="14" width="276" height="188" rx="16" fill="#14302B" stroke="#FFCB05" strokeOpacity="0.45" />
      <path d="M22 44h276" stroke="#FAFBF9" strokeOpacity="0.2" />
      {["#B3C8C1", "#C9D8D3", "#DCE6E2"].map((c, k) => <circle key={c} cx={40 + k * 14} cy="29" r="4" fill={c} />)}
      <Word x={160} y={33} color="#FAFBF9" size={12}>Your application</Word>
      {steps.map((s, i) => (
        <g key={s}>
          <motion.rect x="32" y={52 + i * 29} width="256" height="25" rx="8" fill="#FAFBF9" initial={{ opacity: 0 }} animate={{ opacity: i === steps.length - 1 ? 0.22 : [0, 0.28, 0.07] }} transition={reduce ? { duration: 0 } : { duration: 0.8, delay: 0.3 + i * 0.45 }} />
          <circle cx="48" cy={64.5 + i * 29} r="9" fill="none" stroke="#FAFBF9" strokeOpacity="0.45" />
          <Pass x={48} y={64.5 + i * 29} delay={0.5 + i * 0.45} reduce={reduce} />
          <Word x={66} y={69 + i * 29} anchor="start" color="#FAFBF9" size={12.5}>{s}</Word>
        </g>
      ))}
    </g>
  );
}

const SCENES = [Foundations, Integration, Lab];

type EnablementData = {
  heading: string;
  /** One sentence under the heading, opening with a link. The cards then carry only their names. */
  intro?: { link: { label: string; href: string }; rest: string };
  sessions: { tag?: string; title: string; text?: string }[];
  link?: { label: string; href: string };
};

export function Enablement({ d = AVANTIQ_PAGE.enablement }: { d?: EnablementData }) {
  const { ref, seen, running, reduce } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.sessions.length, running, 4600);
  return (
    <div ref={ref}>
      <Heading className="max-w-[760px]">{d.heading}</Heading>
      {d.intro && (
        <p className="mt-6 max-w-[720px] text-lg leading-[1.7] text-ink-soft">
          <Link href={d.intro.link.href} className="font-medium text-[#28574F] underline underline-offset-4 hover:text-ink">{d.intro.link.label}</Link>
          {d.intro.rest}
        </p>
      )}

      {/* the line of progress, with a marker above each card */}
      <div aria-hidden className="relative mt-10 hidden lg:grid lg:grid-cols-3 lg:gap-5">
        <span className="absolute left-[16.66%] right-[16.66%] top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-line">
          <motion.span className="block h-full rounded-full bg-[linear-gradient(90deg,#9DB9B1,#4F8A7E_50%,#28574F)]" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={seen ? { scaleX: active / 2 } : undefined} transition={dur(!!reduce, 0, 0.8)} />
        </span>
        {d.sessions.map((s, i) => (
          <span key={i} className="flex justify-center">
            <span className={cn("relative grid size-11 place-items-center rounded-full border-2 font-mono text-sm font-semibold transition-colors duration-500", i <= active ? "border-brand bg-brand text-white" : "border-line bg-white text-[#28574F]")}>
              {i === active && running && <motion.span className="absolute inset-0 rounded-full border-2 border-brand" animate={{ scale: [1, 1.6], opacity: [0.7, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }} />}
              {d.intro || i === 2 ? <Ico name={["teams", "plug", "code"][i]} className="size-6" /> : i + 1}
            </span>
          </span>
        ))}
      </div>

      <ol {...hold} className="mt-6 grid gap-5 lg:grid-cols-3">
        {d.sessions.map((s, i) => {
          const on = i === active;
          const lab = i === 2;
          const Scene = SCENES[i];
          return (
            <Rise as="li" key={i} seen={seen} i={i * 1.5} y={32} className="flex">
              <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={cn("flex w-full flex-col overflow-hidden rounded-[22px] border text-left transition-[transform,box-shadow,border-color] duration-300 ease-out",
                  lab ? "av-dark border-transparent bg-[linear-gradient(155deg,#28574F,#1B3F39)] text-white" : "border-line bg-white",
                  on ? "shadow-[0_34px_60px_-30px_rgb(27_43_40/0.4)] lg:-translate-y-2" : "shadow-card",
                  on && !lab && "border-brand/60")}>
                <span className={cn("block p-3", lab ? "bg-white/[0.04]" : "bg-[linear-gradient(180deg,#EEF3F1,#FAFBF9)]")}>
                  <svg viewBox="0 0 320 216" className="mx-auto h-auto w-full max-w-[400px]" aria-hidden>
                    {/* remounts when the line arrives, so the scene plays again */}
                    <g key={seen ? (on ? "live" : "rest") : "waiting"}><Scene reduce={!!reduce || !on} /></g>
                  </svg>
                </span>
                <span className="block flex-1 p-6 sm:p-7">
                  {s.tag && <span className={cn("mb-3 block font-mono text-[13px] uppercase tracking-[0.14em]", lab ? "text-brand-300" : "text-[#28574F]")}>{s.tag}</span>}
                  <span className={cn("block font-display text-[23px] font-semibold leading-snug", lab ? "text-white" : "text-ink")}>{s.title}</span>
                  {s.text && <span className={cn("mt-3 block text-[16px] leading-[1.7]", lab ? "text-white/85" : "text-ink-soft")}>{s.text}</span>}
                </span>
                <span aria-hidden className={cn("block h-1.5", lab ? "bg-white/10" : "bg-brand/15")}>
                  {on && <motion.span key={active} className="block h-full bg-brand" style={{ originX: 0 }} initial={{ scaleX: running ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: running ? 4.6 : 0, ease: "linear" }} />}
                </span>
              </button>
            </Rise>
          );
        })}
      </ol>
      {d.link && <p className="mt-8">
        <Link href={d.link.href} className="group inline-flex min-h-11 items-center gap-2 text-[17px] font-medium text-[#28574F] hover:text-ink">
          {d.link.label}
          <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
        </Link>
      </p>}
    </div>
  );
}
