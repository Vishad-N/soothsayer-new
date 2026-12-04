"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SOOTHCRM_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { ArrowRight } from "../../ui/Icons";
import { Flow, Ico, PALE, Rise, Tile, loop, useCycle, useStage } from "../kit";
import { Word } from "../soothmarket/art";
import { Banner, pick } from "../soothmarket/sections";
import { MINT, Slab } from "./iso";
import { AskScene, ExecArt, GovernMap, HOW_SCENES, SessionArt, WhyArt } from "./scenes";

const P = SOOTHCRM_PAGE;
const CARD = "rounded-[18px] border border-line bg-white shadow-card";
const STAGE = "rounded-[26px] border border-brand-300/25 bg-[radial-gradient(90%_90%_at_50%_40%,#ffffff_0%,#eef8fb_62%,#daeff5_100%)] p-2 shadow-[0_40px_90px_-40px_rgb(0_180_216/0.6)] sm:p-4";

export function Why() {
  const d = P.why;
  const { ref, seen, running } = useStage(0.12);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[820px]">{d.heading}</Heading>
      <ul className="mt-12 grid gap-5 lg:grid-cols-2">
        {d.items.map((it, i) => (
          <Rise as="li" key={it.title} seen={seen} i={i} className={cn(CARD, "flex flex-col overflow-hidden")}>
            <div className="flex-1 bg-[radial-gradient(90%_110%_at_50%_30%,#ffffff,#e6f6fa)] p-4 sm:px-10 sm:py-7">
              <div className="mx-auto max-w-[440px]"><WhyArt name={it.art} play={running} /></div>
            </div>
            <div className="border-t border-line p-6 sm:p-8">
              <h3 className="text-[21px] font-semibold text-ink">{it.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-ink-soft">{it.text}</p>
            </div>
          </Rise>
        ))}
      </ul>
      <Banner icon="human" text={d.closing} play={running} />
    </div>
  );
}

/** A wide stage with the five steps in a row beneath it. */
export function How() {
  const d = P.how;
  const { ref, seen, running, reduce } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 5600);
  const Scene = HOW_SCENES[active];
  return (
    <div ref={ref}>
      <Heading dark center className="max-w-[820px]">{d.heading}</Heading>
      <div {...hold}>
        <div className={cn(STAGE, "mx-auto mt-12 max-w-[1040px]")}>
          <svg aria-hidden viewBox="0 0 900 320" className="h-auto w-full">
            <g key={seen ? active : "waiting"}><Scene instant={reduce} play={running} /></g>
          </svg>
        </div>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {d.steps.map((s, i) => {
            const on = i === active;
            return (
              <Rise as="li" key={s.title} seen={seen} i={i}>
                <button {...pick(setActive, i, on)}
                  className={cn("relative flex size-full flex-col items-start overflow-hidden rounded-[16px] border p-5 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99]", on ? "border-brand bg-brand/10" : "border-white/12 bg-white/[0.04]")}>
                  <span className="flex w-full items-center justify-between">
                    <Ico name={s.icon} className="size-8 text-brand-300" />
                    <span aria-hidden className="font-mono text-[13px] text-brand-300">{i + 1}</span>
                  </span>
                  <span className="mt-3 font-display text-[18px] font-semibold leading-snug text-white">{s.title}</span>
                  <span className="mt-2 text-[14.5px] leading-[1.6] text-white/80">{s.text}</span>
                  {on && running && <motion.span key={active} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5.6, ease: "linear" }} />}
                </button>
              </Rise>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function Execution() {
  const d = P.execution;
  const { ref, seen, running } = useStage(0.1);
  return (
    <div ref={ref}>
      <Heading className="max-w-[820px]">{d.heading}</Heading>
      <ul className="mt-12 grid gap-5 lg:grid-cols-2">
        {d.items.map((it, i) => (
          <Rise as="li" key={it.title} seen={seen} i={i} className={cn(CARD, "flex flex-col overflow-hidden")}>
            <div className="p-6 pb-4 sm:p-8 sm:pb-5">
              <h3 className="text-[21px] font-semibold text-ink">{it.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-ink-soft">{it.text}</p>
            </div>
            <div className="mt-auto bg-[linear-gradient(180deg,#fbfeff,#e6f6fa)] p-4 sm:p-7">
              <div className="mx-auto max-w-[440px]"><ExecArt name={it.art} play={running} /></div>
            </div>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

export function Govern() {
  const d = P.govern;
  const { ref, seen, running } = useStage(0.15);
  const { active, setActive, hold } = useCycle(d.items.length, running, 4600);
  return (
    <div ref={ref}>
      <Heading dark className="max-w-[860px]">{d.heading}</Heading>
      <div {...hold} className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
        <div className="lg:sticky lg:top-28"><GovernMap active={active} play={running} /></div>
        <ul className="space-y-2.5">
          {d.items.map((it, i) => {
            const on = i === active;
            return (
              <Rise as="li" key={it.title} seen={seen} i={i}>
                <button {...pick(setActive, i, on)}
                  className={cn("flex w-full gap-4 rounded-[16px] border p-5 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99]", on ? "border-brand bg-brand/10" : "border-white/12 bg-white/[0.04]")}>
                  <Ico name={it.icon} className="size-9 shrink-0 text-brand-300" />
                  <span>
                    <span className="block font-display text-[18.5px] font-semibold leading-snug text-white">{it.title}</span>
                    <span className="mt-1.5 block text-[15px] leading-[1.65] text-white/80">{it.text}</span>
                  </span>
                </button>
              </Rise>
            );
          })}
        </ul>
      </div>
      <Banner icon="shield" text={d.closing} play={running} />
    </div>
  );
}

export function Assist() {
  const d = P.ai;
  const { ref, seen, running, reduce } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.items.length, running, 5200);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[820px]">{d.heading}</Heading>
      <div {...hold} className="mt-12 grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
        <ul className="space-y-3">
          {d.items.map((it, i) => {
            const on = i === active;
            return (
              <Rise as="li" key={it.title} seen={seen} i={i}>
                <button {...pick(setActive, i, on)}
                  className={cn("flex w-full gap-4 rounded-[16px] border bg-white p-5 text-left transition-[border-color,box-shadow,transform] duration-300 ease-out active:scale-[0.99]", on ? "border-brand/60 shadow-lift" : "border-line shadow-card")}>
                  <Tile name={it.icon} className="size-11" />
                  <span>
                    <span className="block font-display text-[18px] font-semibold leading-snug text-ink">{it.title}</span>
                    <span className="mt-1.5 block text-[15px] leading-[1.65] text-ink-soft">{it.text}</span>
                  </span>
                </button>
              </Rise>
            );
          })}
        </ul>
        <div className={cn(STAGE, "border-line max-lg:order-first")}>
          <svg aria-hidden viewBox="0 0 560 440" className="h-auto w-full">
            <g key={seen ? active : "waiting"}><AskScene index={active} play={running} instant={reduce} /></g>
          </svg>
        </div>
      </div>
    </div>
  );
}

/** Each workflow is a transit line: its stops are the steps, and a marker rides along. */
export function Workflows() {
  const d = P.workflows;
  const { ref, seen, running } = useStage(0.08);
  const { active, setActive, hold } = useCycle(d.items.length, running, 3600);
  return (
    <div ref={ref}>
      <Heading className="max-w-[760px]">{d.heading}</Heading>
      <p className="mt-4 max-w-[720px] text-[18px] leading-[1.65] text-ink-soft">{d.intro}</p>
      <div aria-hidden className="mt-10 hidden grid-cols-[280px_minmax(0,1fr)] gap-6 px-6 text-[14px] font-semibold text-[#007a96] lg:grid">
        <span>{d.columns[0]}</span><span>{d.columns[1]}</span>
      </div>
      <ul {...hold} className="mt-8 space-y-3 lg:mt-3">
        {d.items.map((w, i) => {
          const on = i === active;
          const edge = 50 / w.flow.length;
          return (
            <Rise as="li" key={w.name} seen={seen} i={i}>
              <div onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={cn("grid items-center gap-5 rounded-[18px] border bg-white p-5 transition-[border-color,box-shadow] duration-300 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6 lg:px-6", on ? "border-brand/70 shadow-lift" : "border-line shadow-card")}>
                <h3 className="flex items-center gap-4 text-[17px] font-semibold leading-snug text-ink"><Tile name={w.icon} className="size-12" />{w.name}</h3>
                <div className="relative">
                  <span aria-hidden className="absolute top-[9px] hidden h-1 rounded-full bg-[#dcebf0] md:block" style={{ left: `${edge}%`, right: `${edge}%` }}>
                    <motion.span className="absolute inset-0 origin-left rounded-full bg-brand" initial={{ scaleX: 0 }} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: on ? 1.6 : 0.2, ease: "easeInOut" }} />
                  </span>
                  <ol className="relative flex flex-col gap-3 md:grid md:gap-2" style={{ gridTemplateColumns: `repeat(${w.flow.length}, minmax(0, 1fr))` }}>
                    {w.flow.map((f, k) => (
                      <li key={f} className="flex items-center gap-3 md:flex-col md:text-center">
                        <span aria-hidden className={cn("size-[22px] shrink-0 rounded-full border-[5px] transition-colors duration-300", on ? "border-brand bg-white" : "border-[#b9d7df] bg-white")} style={{ transitionDelay: on ? `${(k * 1600) / w.flow.length}ms` : "0ms" }} />
                        <span className={cn("text-[14px] font-medium leading-snug", on ? "text-ink" : "text-ink-soft")}>{f}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Rise>
          );
        })}
      </ul>
    </div>
  );
}

/** Two editions, each on its own database, over one pipeline of deployment. */
function Editions({ play }: { play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 480 440" className="mx-auto h-auto w-full max-w-[520px]">
      {[[120, "International"], [360, "US"]].map(([cx, label], i) => {
        const x = cx as number;
        return (
          <g key={label as string}>
            <motion.g {...loop(play, { y: [0, -8, 0] }, { y: 0 }, { duration: 4, delay: i * 0.8 })}>
              <Slab x={x} y={86} w={180} h={36} />
              <Word x={x} y={92} size={15} color="#fff">{label as string}</Word>
            </motion.g>
            <Flow d={`M${x} 170V214`} play={play} delay={i * 0.4} dur={1} />
            {[2, 1, 0].map((k) => (
              <g key={k}>
                <path d={`M${x - 56} ${230 + k * 30}v24c0 10 25 18 56 18s56-8 56-18v-24`} fill="#0b2d37" stroke="#6fdcf0" strokeOpacity="0.5" />
                <ellipse cx={x} cy={230 + k * 30} rx="56" ry="18" fill="#0f5568" stroke="#6fdcf0" />
              </g>
            ))}
            <Word x={x} y={344} size={12} color={PALE}>PostgreSQL</Word>
            <Flow d={`M${x} 356C${x} 392 240 372 240 394`} play={play} delay={i * 0.4} />
          </g>
        );
      })}
      <path d="M240 60V320" stroke="#6fdcf0" strokeOpacity="0.35" strokeDasharray="4 9" />
      <rect x="150" y="394" width="180" height="40" rx="20" fill="#06222b" stroke={MINT} />
      <Word x={240} y={419} size={13} color="#fff">Azure DevOps</Word>
    </svg>
  );
}

export function Ownership() {
  const d = P.ownership;
  const { ref, seen, running } = useStage(0.15);
  return (
    <div ref={ref}>
      <Heading dark className="max-w-[880px]">{d.heading}</Heading>
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <Editions play={running} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {d.items.map((it, i) => (
            <Rise as="li" key={it.title} seen={seen} i={i} className="rounded-[16px] border border-white/12 bg-white/[0.05] p-6">
              <Ico name={it.icon} className="size-9 text-brand-300" />
              <h3 className="mt-4 text-[18.5px] font-semibold leading-snug text-white">{it.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-white/80">{it.text}</p>
            </Rise>
          ))}
        </ul>
      </div>
      <ul aria-label="Technology" className="mt-12 flex flex-wrap justify-center gap-3">
        {d.stack.map((t, i) => (
          <Rise as="li" key={t} seen={seen} i={i * 0.5} y={12} className="rounded-full border border-brand-300/30 bg-brand-300/10 px-4 py-2 text-[14.5px] font-medium text-brand-100">{t}</Rise>
        ))}
      </ul>
    </div>
  );
}

export function Enablement() {
  const d = P.enablement;
  const { ref, seen, reduce } = useStage(0.15);
  return (
    <div ref={ref}>
      <Heading className="max-w-[820px]">{d.heading}</Heading>
      <ol className="mt-12 grid gap-5 lg:grid-cols-3">
        {d.sessions.map((s, i) => (
          <Rise as="li" key={s.title} seen={seen} i={i * 1.5} y={32} className={cn(CARD, "flex flex-col overflow-hidden")}>
            <div className="bg-[linear-gradient(180deg,#e9f8fc,#fbfeff)] p-4"><SessionArt key={seen ? "in" : "waiting"} name={s.art} instant={reduce} /></div>
            <div className="flex-1 border-t border-line p-6 sm:p-7">
              <h3 className="text-[20px] font-semibold leading-snug text-ink">{s.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-ink-soft">{s.text}</p>
            </div>
          </Rise>
        ))}
      </ol>
      <p className="mt-8">
        <Link href={d.link.href} className="group inline-flex min-h-11 items-center gap-2 text-[17px] font-medium text-[#007a96] hover:text-ink">
          {d.link.label}
          <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
        </Link>
      </p>
    </div>
  );
}

/** Four rising steps; each card stands a little higher than the one before. */
export function Start() {
  const d = P.start;
  const { ref, seen, running } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 3600);
  const lift = ["lg:pt-6", "lg:pt-12", "lg:pt-[72px]", "lg:pt-24"];
  return (
    <div ref={ref}>
      <Heading center className="max-w-[760px]">{d.heading}</Heading>
      <ol {...hold} className="mt-12 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {d.steps.map((s, i) => {
          const on = i === active;
          return (
            <Rise as="li" key={s.title} seen={seen} i={i}>
              <button {...pick(setActive, i, on)}
                className={cn("flex w-full flex-col items-start rounded-[18px] border p-6 text-left transition-[border-color,box-shadow,background-color,transform] duration-300 ease-out active:scale-[0.99]", lift[i], on ? "border-[#0f5568] bg-[linear-gradient(160deg,#0f5568,#08222c)] shadow-lift" : "border-line bg-white shadow-card")}>
                <Tile name={s.icon} className="size-14" />
                <span aria-hidden className={cn("mt-5 font-mono text-[14px] font-semibold", on ? "text-brand-300" : "text-ink-mute")}>{i + 1}</span>
                <span className={cn("mt-1 font-display text-[20px] font-semibold", on ? "text-white" : "text-ink")}>{s.title}</span>
                <span className={cn("mt-2 text-[15px] leading-[1.65]", on ? "text-white/80" : "text-ink-soft")}>{s.text}</span>
              </button>
            </Rise>
          );
        })}
      </ol>
    </div>
  );
}
