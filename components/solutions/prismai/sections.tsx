"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PRISMAI_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { ArrowRight } from "../../ui/Icons";
import { BR, CY, Flow, Ico, PALE, Rise, Tile, loop, originCenter, useCycle, useStage } from "../kit";
import { Icon, Word } from "../soothmarket/art";
import { Banner, pick } from "../soothmarket/sections";
import { Boundaries } from "./Boundaries";
import { BuildScene, Dashboard, HOW_SCENES, SessionArt, WhyArt } from "./scenes";

const P = PRISMAI_PAGE;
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

export function How() {
  const d = P.how;
  const { ref, seen, running, reduce } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 5600);
  const Scene = HOW_SCENES[active];
  return (
    <div ref={ref}>
      <Heading dark className="max-w-[820px]">{d.heading}</Heading>
      <div {...hold} className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
        <ol className="space-y-2.5">
          {d.steps.map((s, i) => {
            const on = i === active;
            return (
              <Rise as="li" key={s.title} seen={seen} i={i}>
                <button {...pick(setActive, i, on)}
                  className={cn("relative flex w-full gap-4 overflow-hidden rounded-[16px] border p-4 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99] sm:p-5", on ? "border-brand bg-brand/10" : "border-white/12 bg-white/[0.04]")}>
                  <span aria-hidden className={cn("grid size-12 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300", i <= active ? "border-brand bg-[#0f5568] text-white" : "border-white/20 text-brand-300")}>
                    <Ico name={s.icon} className="size-7" />
                  </span>
                  <span>
                    <span className="block font-display text-[19px] font-semibold text-white"><span className="mr-2 font-mono text-[13px] text-brand-300">{i + 1}</span>{s.title}</span>
                    <span className="mt-1 block text-[15px] leading-[1.6] text-white/80">{s.text}</span>
                  </span>
                  {on && running && <motion.span key={active} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5.6, ease: "linear" }} />}
                </button>
              </Rise>
            );
          })}
        </ol>
        {/* above the list on a phone, so a tapped step shows its picture */}
        <div className={cn(STAGE, "max-lg:order-first lg:sticky lg:top-28")}>
          <svg aria-hidden viewBox="0 0 560 440" className="h-auto w-full">
            <g key={seen ? active : "waiting"}><Scene instant={reduce} play={running} /></g>
          </svg>
        </div>
      </div>
    </div>
  );
}

export function Build() {
  const d = P.build;
  const { ref, seen, running, reduce } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.items.length, running, 5200);
  return (
    <div ref={ref}>
      <Heading className="max-w-[820px]">{d.heading}</Heading>
      <div {...hold} className="mt-12 grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
        <div className={cn(STAGE, "border-line")}>
          <svg aria-hidden viewBox="0 0 560 440" className="h-auto w-full">
            <g key={seen ? active : "waiting"}><BuildScene index={active} play={running} instant={reduce} /></g>
          </svg>
        </div>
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
      </div>
    </div>
  );
}

export function Govern() {
  const d = P.govern;
  const { ref, seen, running } = useStage(0.15);
  const { active, setActive, hold } = useCycle(d.items.length, running, 4200);
  return (
    <div ref={ref}>
      <Heading dark className="max-w-[860px]">{d.heading}</Heading>
      <div {...hold} className="mt-12 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="lg:sticky lg:top-28"><Boundaries active={active} play={running} /></div>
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

export function Operate() {
  const d = P.operate;
  const { ref, seen, running, reduce } = useStage(0.12);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[820px]">{d.heading}</Heading>
      <div className="mx-auto mt-12 max-w-[940px] rounded-[26px] bg-[linear-gradient(150deg,#d9f5fb,#f4fbfd_45%,#cdeef6)] p-2 shadow-lift sm:p-4">
        <Dashboard key={seen ? "in" : "waiting"} play={running} instant={reduce} />
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {d.items.map((it, i) => (
          <Rise as="li" key={it.title} seen={seen} i={i}>
            <Tile name={it.icon} className="size-12" />
            <h3 className="mt-4 text-[18px] font-semibold leading-snug text-ink">{it.title}</h3>
            <p className="mt-2 text-[15px] leading-[1.65] text-ink-soft">{it.text}</p>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

export function Apps() {
  const d = P.apps;
  const { ref, seen, running } = useStage(0.08);
  const { active, setActive, hold } = useCycle(d.items.length, running, 3400);
  return (
    <div ref={ref}>
      <Heading className="max-w-[760px]">{d.heading}</Heading>
      <p className="mt-4 max-w-[720px] text-[18px] leading-[1.65] text-ink-soft">{d.intro}</p>
      <div aria-hidden className="mt-10 hidden grid-cols-[280px_minmax(0,1fr)] gap-6 px-6 text-[14px] font-semibold text-[#007a96] lg:grid">
        <span>{d.columns[0]}</span><span>{d.columns[1]}</span>
      </div>
      <ul {...hold} className="mt-8 space-y-3 lg:mt-3">
        {d.items.map((a, i) => {
          const on = i === active;
          const roadmap = i === d.items.length - 1;
          return (
            <Rise as="li" key={a.name} seen={seen} i={i}>
              <div onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={cn("grid items-center gap-4 rounded-[18px] border bg-white p-5 transition-[border-color,box-shadow] duration-300 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6 lg:px-6", roadmap && "border-dashed", on ? "border-brand/70 shadow-lift" : "border-line shadow-card")}>
                <h3 className="flex items-center gap-4 text-[17px] font-semibold leading-snug text-ink"><Tile name={a.icon} className="size-12" />{a.name}</h3>
                <ol className="flex flex-col gap-1 md:flex-row md:items-stretch md:gap-0">
                  {a.flow.map((f, k) => (
                    <li key={f} className="flex flex-1 flex-col items-center md:flex-row">
                      <span className={cn("flex w-full flex-1 items-center self-stretch rounded-[12px] border px-4 py-3 text-[14px] font-medium leading-snug transition-colors duration-300", on ? "border-brand bg-brand-50 text-ink" : "border-line bg-[#f6f9fa] text-ink-soft")} style={{ transitionDelay: on ? `${k * 120}ms` : "0ms" }}>{f}</span>
                      {k < a.flow.length - 1 && <ArrowRight className={cn("size-4 shrink-0 rotate-90 md:mx-1.5 md:rotate-0", on ? "text-brand" : "text-[#a9bcc3]")} />}
                    </li>
                  ))}
                </ol>
              </div>
            </Rise>
          );
        })}
      </ul>
    </div>
  );
}

/** Your applications, each with its own data store, standing on one open core. */
function Stack({ play }: { play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 480 430" className="mx-auto h-auto w-full max-w-[520px]">
      {[["tray", 92], ["deploy", 240], ["scope", 388]].map(([icon, cx], i) => {
        const x = cx as number;
        return (
          <g key={x}>
            <Flow d={`M${x} 124V158`} play={play} delay={i * 0.3} dur={1.1} />
            <Flow d={`M${x} 232V292`} play={play} delay={i * 0.3} dur={1.3} />
            <motion.g {...loop(play, { y: [0, -8, 0] }, { y: 0 }, { duration: 4, delay: i * 0.5 })}>
              <path d={`M${x - 62} 70L${x} 40L${x + 62} 70L${x} 100Z`} fill="#17829c" stroke={CY} />
              <path d={`M${x - 62} 70V100L${x} 130V100Z`} fill="#0f5568" />
              <path d={`M${x + 62} 70V100L${x} 130V100Z`} fill="#0a3342" />
              <Icon name={icon as string} x={x} y={70} s={28} color="#fff" />
            </motion.g>
            <path d={`M${x - 40} 170V214C${x - 40} 238 ${x + 40} 238 ${x + 40} 214V170`} fill="#0b2d37" stroke={CY} strokeOpacity="0.6" />
            <ellipse cx={x} cy="170" rx="40" ry="13" fill="#0f5568" stroke={CY} />
            <Icon name="lock" x={x} y={204} s={22} color={PALE} />
          </g>
        );
      })}
      <path d="M20 326L240 276L460 326L240 376Z" fill="#15788f" stroke={PALE} strokeWidth="2" />
      <path d="M20 326V354L240 404V376Z" fill="#0f5568" />
      <path d="M460 326V354L240 404V376Z" fill="#0a3342" />
      <motion.ellipse cx="240" cy="326" rx="40" ry="11" fill="none" stroke="#fff" strokeWidth="2" style={originCenter} {...loop(play, { scale: [0.6, 3], opacity: [0.9, 0] }, { opacity: 0 }, { duration: 2.6, ease: "easeOut" })} />
      <Word x={240} y={332} size={18} color="#fff">AvantiQ Core</Word>
      <Word x={240} y={426} size={13} color={CY}>avantiq-core</Word>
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
        <Stack play={running} />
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
      <Heading className="max-w-[780px]">{d.heading}</Heading>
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

export function Start() {
  const d = P.start;
  const { ref, seen, running } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 3600);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[760px]">{d.heading}</Heading>
      {/* one workflow's path to production; the marker follows the step being read */}
      <svg aria-hidden viewBox="0 0 1000 90" className="mt-10 hidden h-auto w-full lg:block">
        <path d="M125 45H875" stroke="#cfe3e9" strokeWidth="6" strokeLinecap="round" />
        <motion.path d="M125 45H875" stroke={BR} strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: Math.max(active / 3, 0.001) }} transition={{ duration: 0.6 }} />
        {d.steps.map((s, i) => (
          <g key={s.title}>
            <circle cx={125 + i * 250} cy="45" r="30" fill={i <= active ? "#0f5568" : "#fff"} stroke={BR} strokeWidth="3" />
            <Icon name={s.icon} x={125 + i * 250} y={45} s={30} color={i <= active ? "#fff" : "#0f5568"} />
            {running && i === active && <motion.circle cx={125 + i * 250} cy="45" r="30" fill="none" stroke={BR} strokeWidth="2" style={originCenter} animate={{ scale: [1, 1.45], opacity: [0.8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />}
          </g>
        ))}
      </svg>
      <ol {...hold} className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-4 lg:grid-cols-4">
        {d.steps.map((s, i) => {
          const on = i === active;
          return (
            <Rise as="li" key={s.title} seen={seen} i={i}>
              <button {...pick(setActive, i, on)}
                className={cn("relative flex size-full flex-col items-start overflow-hidden rounded-[18px] border bg-white p-6 text-left transition-[border-color,box-shadow,transform] duration-300 ease-out active:scale-[0.99]", on ? "border-brand/60 shadow-lift" : "border-line shadow-card")}>
                <span aria-hidden className={cn("font-mono text-[15px] font-semibold", on ? "text-[#007a96]" : "text-ink-mute")}>{i + 1}</span>
                <span className="mt-3 font-display text-[20px] font-semibold text-ink">{s.title}</span>
                <span className="mt-2 text-[15px] leading-[1.65] text-ink-soft">{s.text}</span>
              </button>
            </Rise>
          );
        })}
      </ol>
    </div>
  );
}
