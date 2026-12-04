"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SOOTHMARKET_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { ArrowRight } from "../../ui/Icons";
import { BR, CY, Flow, INK, Ico, LINE, PALE, Rise, Tile, loop, originCenter, useCycle, useStage } from "../kit";
import { Icon, Mark, Word, type Channel } from "./art";
import { CalendarArt, GovernArt, HOW_SCENES, SessionArt, StudioScene, WhyArt } from "./scenes";

const P = SOOTHMARKET_PAGE;
const CHANNELS = P.channels as Channel[];
const CARD = "rounded-[18px] border border-line bg-white shadow-card";

/** A closing sentence set on a deep-teal bar with a slow passing light. */
export function Banner({ icon, text, play }: { icon: string; text: string; play: boolean }) {
  return (
    <div className="relative mt-6 overflow-hidden rounded-[18px] bg-[linear-gradient(120deg,#0f5568,#08222c)] p-6 sm:p-8">
      {play && <motion.span aria-hidden className="absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,transparent,rgb(111_220_240/0.16),transparent)]" animate={{ x: ["-100%", "500%"] }} transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }} />}
      <p className="relative flex flex-col items-center gap-4 text-center font-display text-[19px] font-medium leading-[1.55] text-white sm:flex-row sm:justify-center sm:text-left sm:text-[22px]">
        <Ico name={icon} className="size-10 shrink-0 text-brand-300" />
        <span className="max-w-[860px]">{text}</span>
      </p>
    </div>
  );
}

export const pick = (setActive: (i: number) => void, i: number, on: boolean) => ({
  type: "button" as const,
  "aria-pressed": on,
  onClick: () => setActive(i),
  onFocus: () => setActive(i),
  onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === "mouse") setActive(i); },
});

/* ---------------------------------------------------------------- why --- */

export function Why() {
  const d = P.why;
  const { ref, seen, running } = useStage(0.12);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[760px]">{d.heading}</Heading>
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

/* ------------------------------------------------------- how it works --- */

export function How() {
  const d = P.how;
  const { ref, seen, running, reduce } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 5200);
  const Scene = HOW_SCENES[active];
  return (
    <div ref={ref}>
      <Heading dark className="max-w-[760px]">{d.heading}</Heading>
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
                  {on && running && <motion.span key={active} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 5.2, ease: "linear" }} />}
                </button>
              </Rise>
            );
          })}
        </ol>
        {/* above the list on a phone, so a tapped step shows its picture */}
        <div className="rounded-[26px] border border-brand-300/25 bg-[radial-gradient(90%_90%_at_50%_40%,#ffffff_0%,#eef8fb_62%,#daeff5_100%)] p-2 shadow-[0_40px_90px_-40px_rgb(0_180_216/0.6)] max-lg:order-first sm:p-4 lg:sticky lg:top-28">
          <svg aria-hidden viewBox="0 0 560 440" className="h-auto w-full">
            {/* remounting on the step, and on first sight, replays the scene */}
            <g key={seen ? active : "waiting"}><Scene instant={reduce} play={running} /></g>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------- plan and govern --- */

export function Govern() {
  const d = P.govern;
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
              <GovernArt name={it.art} play={running} />
            </div>
          </Rise>
        ))}
      </ul>
      <Banner icon="shield" text={d.closing} play={running} />
    </div>
  );
}

/* ------------------------------------------------------------- create --- */

export function Create() {
  const d = P.create;
  const { ref, seen, running, reduce } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.items.length, running, 5400);
  return (
    <div ref={ref}>
      <Heading dark className="max-w-[820px]">{d.heading}</Heading>
      <div {...hold}>
        <div className="mt-10 rounded-[26px] border border-brand-300/20 bg-[radial-gradient(80%_100%_at_50%_30%,#0f4655,#061c24)] p-3 shadow-[0_40px_90px_-40px_rgb(0_180_216/0.55)] sm:p-8">
          <svg aria-hidden viewBox="0 0 640 440" className="mx-auto h-auto w-full max-w-[820px]">
            <g key={seen ? active : "waiting"}><StudioScene index={active} play={running} instant={reduce} /></g>
          </svg>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((it, i) => {
            const on = i === active;
            return (
              <Rise as="li" key={it.title} seen={seen} i={i}>
                <button {...pick(setActive, i, on)}
                  className={cn("flex size-full flex-col items-start rounded-[16px] border p-5 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99]", on ? "border-brand bg-brand/10" : "border-white/12 bg-white/[0.04]")}>
                  <Ico name={it.icon} className="size-8 text-brand-300" />
                  <span className="mt-4 font-display text-[18px] font-semibold leading-snug text-white">{it.title}</span>
                  <span className="mt-3 text-[14.5px] leading-[1.65] text-white/80">{it.text}</span>
                </button>
              </Rise>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ publish --- */

export function Publish() {
  const d = P.publish;
  const { ref, seen, running, reduce } = useStage(0.15);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[780px]">{d.heading}</Heading>
      <div className="mt-12 grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
        <div className="rounded-[24px] bg-[linear-gradient(150deg,#d9f5fb,#f4fbfd_45%,#cdeef6)] p-2 shadow-lift sm:p-5">
          <CalendarArt key={seen ? "in" : "waiting"} play={running} instant={reduce} />
        </div>
        <ul className="space-y-6">
          {d.items.map((it, i) => (
            <Rise as="li" key={it.title} seen={seen} i={i} className="flex gap-4">
              <Tile name={it.icon} className="size-12" />
              <div>
                <h3 className="text-[19px] font-semibold leading-snug text-ink">{it.title}</h3>
                <p className="mt-2 text-[15.5px] leading-[1.65] text-ink-soft">{it.text}</p>
              </div>
            </Rise>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- workflows --- */

export function Workflows() {
  const d = P.workflows;
  const { ref, seen, running } = useStage(0.1);
  const { active, setActive, hold } = useCycle(d.items.length, running, 2800);
  return (
    <div ref={ref}>
      <Heading className="max-w-[760px]">{d.heading}</Heading>
      <p className="mt-4 max-w-[720px] text-[18px] leading-[1.65] text-ink-soft">{d.intro}</p>
      <div aria-hidden className="mt-10 hidden grid-cols-[300px_minmax(0,1fr)] gap-6 px-6 text-[14px] font-semibold text-[#007a96] lg:grid">
        <span>{d.columns[0]}</span><span>{d.columns[1]}</span>
      </div>
      <ul {...hold} className="mt-8 space-y-3 lg:mt-3">
        {d.items.map((w, i) => {
          const on = i === active;
          return (
            <Rise as="li" key={w.name} seen={seen} i={i}>
              <div onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={cn("grid items-center gap-4 rounded-[16px] border bg-white p-5 transition-[border-color,box-shadow] duration-300 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-6 lg:px-6", on ? "border-brand/60 shadow-lift" : "border-line shadow-card")}>
                <h3 className="flex items-center gap-4 text-[17px] font-semibold leading-snug text-ink">
                  <Tile name={w.icon} className="size-11" />{w.name}
                </h3>
                <ol className="flex flex-col items-start gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-2">
                  {w.flow.map((f, k) => (
                    <li key={f} className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-0">
                      <span className={cn("rounded-full border px-3.5 py-2 text-[14px] font-medium leading-tight transition-colors duration-300", on ? "border-brand bg-brand-50 text-ink" : "border-line bg-[#f6f9fa] text-ink-soft")} style={{ transitionDelay: on ? `${k * 90}ms` : "0ms" }}>{f}</span>
                      {k < w.flow.length - 1 && <ArrowRight className={cn("ml-4 size-4 shrink-0 rotate-90 sm:mx-1.5 sm:rotate-0", on ? "text-brand" : "text-[#a9bcc3]")} />}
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

/* ---------------------------------------------------------- ownership --- */

export function Ownership() {
  const d = P.ownership;
  const { ref, seen, running } = useStage(0.15);
  const spots = [[70, 70], [390, 70], [390, 330], [70, 330]];
  return (
    <div ref={ref}>
      <Heading dark className="max-w-[880px]">{d.heading}</Heading>
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        {/* your workspace in the middle, with your own accounts and models connected to it */}
        <svg aria-hidden viewBox="0 0 460 400" className="mx-auto h-auto w-full max-w-[500px]">
          <rect x="116" y="96" width="228" height="208" rx="30" fill="none" stroke={CY} strokeOpacity="0.4" strokeDasharray="5 9" className={running ? "animate-dash" : undefined} />
          {CHANNELS.map((c, i) => {
            const [x, y] = spots[i];
            return (
              <motion.g key={c} initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : undefined} transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}>
                <Flow d={`M${x} ${y}C${x} 200 ${x < 230 ? 110 : 350} 200 ${x < 230 ? 136 : 324} 200`} play={running} delay={i * 0.35} />
                <motion.g {...loop(running, { y: [0, -6, 0] }, { y: 0 }, { duration: 3.4, delay: i * 0.4 })}><Mark name={c} x={x} y={y} s={62} /></motion.g>
              </motion.g>
            );
          })}
          <rect x="136" y="116" width="188" height="168" rx="24" fill="#0a2f3a" stroke={BR} strokeWidth="2.500" />
          {["database", "users", "audit history"].map((label, i) => (
            <g key={label}>
              <rect x="154" y={144 + i * 40} width="152" height="34" rx="10" fill="#0f5568" />
              <Icon name={["scope", "teams", "audit"][i]} x={174} y={161 + i * 40} s={20} color={PALE} />
              <Word x={192} y={166 + i * 40} anchor="start" color="#fff">{label}</Word>
            </g>
          ))}
          <Flow d="M230 64V116" play={running} />
          <motion.circle cx="230" cy="36" r="28" fill="#0f5568" stroke={PALE} style={originCenter} {...loop(running, { scale: [1, 1.08, 1] }, { scale: 1 })} />
          <Icon name="model" x={230} y={36} s={34} color="#fff" />
          <Word x={230} y={338} color={PALE}>Azure OpenAI models</Word>
        </svg>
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
          <Rise as="li" key={t} seen={seen} i={i} y={12} className="rounded-full border border-brand-300/30 bg-brand-300/10 px-4 py-2 text-[14.5px] font-medium text-brand-100">{t}</Rise>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------- enablement --- */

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

/* -------------------------------------------------------------- start --- */

export function Start() {
  const d = P.start;
  const { ref, seen, running } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 3600);
  const all = active === 3;
  const rows = [28, 75, 122];
  return (
    <div ref={ref}>
      <Heading center>{d.heading}</Heading>
      {/* one channel goes live first; the other three join at the last step */}
      <svg aria-hidden viewBox="130 0 560 160" className="mx-auto mt-8 h-auto w-full max-w-[620px]">
        {rows.map((y) => <path key={y} d={`M232 75C340 75 360 ${y} 480 ${y}H530`} fill="none" stroke={all ? BR : LINE} strokeWidth="2.500" strokeDasharray="5 7" className={all && running ? "animate-dash" : undefined} />)}
        <circle cx="200" cy="75" r="50" fill="#fff" stroke={BR} strokeWidth="2.500" />
        {running && <motion.circle cx="200" cy="75" r="50" fill="none" stroke={BR} strokeWidth="2" style={originCenter} animate={{ scale: [1, 1.3], opacity: [0.7, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />}
        <Mark name="LinkedIn" x={200} y={75} s={56} />
        {(["Facebook", "Instagram", "YouTube"] as Channel[]).map((c, i) => (
          <motion.g key={c} initial={{ opacity: 0.25 }} animate={{ opacity: all ? 1 : 0.25 }} transition={{ duration: 0.4, delay: all ? i * 0.12 : 0 }}>
            <Mark name={c} x={550} y={rows[i]} s={40} />
            <Word x={582} y={rows[i] + 5} anchor="start" color={INK}>{c}</Word>
          </motion.g>
        ))}
        <Word x={200} y={150} color={INK}>LinkedIn</Word>
      </svg>
      <ol {...hold} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {d.steps.map((s, i) => {
          const on = i === active;
          return (
            <Rise as="li" key={s.title} seen={seen} i={i}>
              <button {...pick(setActive, i, on)}
                className={cn("relative flex size-full flex-col items-start overflow-hidden rounded-[18px] border bg-white p-6 text-left transition-[border-color,box-shadow,transform] duration-300 ease-out active:scale-[0.99]", on ? "border-brand/60 shadow-lift" : "border-line shadow-card")}>
                <span className="flex w-full items-center justify-between">
                  <Tile name={s.icon} className="size-12" />
                  <span aria-hidden className={cn("font-mono text-[15px] font-semibold", on ? "text-[#007a96]" : "text-ink-mute")}>{i + 1}</span>
                </span>
                <span className="mt-5 font-display text-[20px] font-semibold text-ink">{s.title}</span>
                <span className="mt-2 text-[15px] leading-[1.65] text-ink-soft">{s.text}</span>
                {on && running && <motion.span key={active} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.6, ease: "linear" }} />}
              </button>
            </Rise>
          );
        })}
      </ol>
    </div>
  );
}
