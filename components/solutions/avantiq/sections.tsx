"use client";

import { motion } from "framer-motion";
import { AVANTIQ_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { EASE, Flow, Ico, Rise, loop, originBottom, originCenter, originLeft, useCycle, useStage } from "../kit";
import { AMBER, BR, CY, DEEP, GREEN, LINE, PALE, Tile } from "./brand";

/** shapes that were the deep teal are the brand green */
const INK = GREEN;

const CARD = "rounded-[18px] border border-line bg-white shadow-card";

/* ------------------------------------------------------- why avantiq --- */

export function Why({ d = AVANTIQ_PAGE.why }: { d?: typeof AVANTIQ_PAGE.why }) {
  const { ref, seen, running } = useStage(0.2);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[760px]">{d.heading}</Heading>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {d.items.map((it, i) => (
          <Rise as="li" key={it.title} seen={seen} i={i} className="flex flex-col">
            <div className={cn(CARD, "flex-1 p-6")}>
              <Tile name={it.icon} />
              <h3 className="mt-6 text-[19px] font-semibold leading-snug text-ink">{it.title}</h3>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-soft">{it.text}</p>
            </div>
            <span aria-hidden className="mx-auto hidden h-8 w-[3px] bg-[linear-gradient(180deg,rgb(40_87_79/0.25),#28574F)] lg:block" />
          </Rise>
        ))}
      </ul>
      {/* the one foundation all four rest on */}
      <Rise seen={seen} i={4} className="av-dark relative mt-4 overflow-hidden rounded-[18px] bg-[linear-gradient(120deg,#28574F,#1B3F39)] p-6 sm:p-8 lg:mt-0">
        {running && <motion.span aria-hidden className="absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.1),transparent)]" animate={{ x: ["-100%", "500%"] }} transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }} />}
        <p className="relative flex flex-col items-center gap-4 text-center font-display text-[19px] font-medium leading-[1.55] text-white sm:flex-row sm:justify-center sm:text-left sm:text-[22px]">
          <span aria-hidden className="flex shrink-0 items-end gap-1.5">
            <span className="size-6 rounded-full border-2 border-brand-300" /><span className="size-6 rounded-[6px] border-2 border-brand-300" /><span className="size-0 border-x-[13px] border-b-[24px] border-x-transparent border-b-brand-300" />
          </span>
          <span className="max-w-[860px]">{d.closing}</span>
        </p>
      </Rise>
    </div>
  );
}

/* ------------------------------------------------------ how it works --- */

export function How({ d = AVANTIQ_PAGE.how }: { d?: typeof AVANTIQ_PAGE.how }) {
  const { ref, seen, running } = useStage(0.3);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 2800);
  return (
    <div ref={ref} className="av-dark">
      <Heading dark>{d.heading}</Heading>
      <ol {...hold} className="relative mt-14 grid gap-4 lg:grid-cols-5">
        {/* the track the work travels along */}
        <span aria-hidden className="absolute left-[10%] right-[10%] top-9 hidden h-1 rounded-full bg-white/12 lg:block">
          <motion.span className="block h-full rounded-full bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={seen ? { scaleX: active / (d.steps.length - 1) } : undefined} transition={{ duration: 0.6, ease: EASE }} />
        </span>
        {d.steps.map((s, i) => {
          const on = i === active;
          return (
            <Rise as="li" key={s.title} seen={seen} i={i} className="relative">
              <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={cn("flex size-full gap-4 rounded-[16px] border p-4 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99] lg:flex-col lg:items-center lg:border-transparent lg:bg-transparent lg:p-2 lg:text-center", on ? "border-brand bg-white/10" : "border-white/12 bg-white/[0.04]")}>
                <span className={cn("relative grid size-14 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 lg:size-[72px]", i <= active ? "border-brand bg-[#1B3F39] text-white" : "border-white/20 bg-deep text-brand-300")}>
                  {on && running && <motion.span aria-hidden className="absolute inset-0 rounded-full border-2 border-brand-300" animate={{ scale: [1, 1.45], opacity: [0.8, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }} />}
                  <Ico name={s.icon} className="size-8 lg:size-10" />
                </span>
                <span className="lg:mt-3">
                  <span className="block font-display text-[20px] font-semibold text-white"><span className="mr-2 font-mono text-[13px] text-brand-300">{i + 1}</span>{s.title}</span>
                  <span className={cn("mt-2 block text-[15px] leading-[1.65] transition-colors duration-300", on ? "text-white" : "text-white/65")}>{s.text}</span>
                </span>
              </button>
            </Rise>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------- build --- */

function Initializr() {
  const d = AVANTIQ_PAGE.build.initializr;
  const { ref, seen, running } = useStage(0.3);
  return (
    <div ref={ref} className={cn(CARD, "overflow-hidden")}>
      <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="p-6 sm:p-9">
          <h3 className="text-[26px] font-semibold text-ink">{d.title}</h3>
          <p className="mt-4 text-[16.5px] leading-[1.7] text-ink-soft">{d.text}</p>
        </div>
        {/* two ways in, one contract, everything a developer receives */}
        <div className="grid items-center gap-3 av-dark bg-[linear-gradient(150deg,#28574F,#1B3F39)] p-5 text-white sm:grid-cols-[auto_44px_auto_44px_minmax(0,1fr)] sm:gap-0 sm:p-7">
          <ul className="flex gap-3 sm:flex-col">
            {d.inputs.map((t, i) => (
              <Rise as="li" key={t} seen={seen} i={i} className="flex flex-1 items-center gap-2.5 rounded-[12px] border border-white/20 bg-white/[0.07] px-3.5 py-3 text-[14px] font-medium">
                <Ico name={i ? "prompt" : "contract"} className="size-5 text-brand-300" />{t}
              </Rise>
            ))}
          </ul>
          <svg aria-hidden viewBox="0 0 44 120" preserveAspectRatio="none" className="hidden h-full w-full sm:block">
            <Flow d="M0 34C26 34 18 60 44 60" play={running} color={CY} dur={1.3} /><Flow d="M0 86C26 86 18 60 44 60" play={running} delay={0.4} color={CY} dur={1.3} />
          </svg>
          <Rise seen={seen} i={2} className="relative mx-auto grid size-[132px] place-items-center rounded-full border border-brand-300/50 bg-[#1B3F39] p-3 text-center">
            {running && <motion.span aria-hidden className="absolute inset-0 rounded-full border-2 border-brand-300" animate={{ scale: [1, 1.18], opacity: [0.7, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />}
            <p className="text-[13px] font-semibold leading-snug text-brand-100">{d.contract}</p>
          </Rise>
          <svg aria-hidden viewBox="0 0 44 120" preserveAspectRatio="none" className="hidden h-full w-full sm:block"><Flow d="M0 60H44" play={running} delay={0.8} color={CY} dur={1.3} /></svg>
          <ul className="grid grid-cols-2 gap-2">
            {d.outputs.map((t, i) => (
              <Rise as="li" key={t} seen={seen} i={i + 4} className="flex items-center gap-2 rounded-[9px] border border-white/12 bg-white/[0.06] px-2.5 py-2 text-[12.5px] leading-tight">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />{t}
              </Rise>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Sequential and graph execution side by side, between the same two ends. */
function Orchestration({ play }: { play: boolean }) {
  const Node = ({ x, y, d = 0 }: { x: number; y: number; d?: number }) => (
    <motion.g style={originCenter} {...loop(play, { scale: [1, 1.28, 1, 1] }, { scale: 1 }, { duration: 3, delay: d, times: [0, 0.1, 0.22, 1] })}>
      <rect x={x - 13} y={y - 13} width="26" height="26" rx="8" fill={INK} /><circle cx={x} cy={y} r="4" fill={CY} />
    </motion.g>
  );
  return (
    <svg aria-hidden viewBox="0 0 420 190" className="h-auto w-full">
      <Flow d="M30 38H390" play={play} color={BR} dur={3} />
      {[90, 170, 250, 330].map((x, i) => <Node key={x} x={x} y={38} d={i * 0.55} />)}
      <Flow d="M30 132H110C150 132 150 96 190 96H260C300 96 300 132 340 132H390" play={play} color={BR} dur={2.6} />
      <Flow d="M30 132H110C150 132 150 168 190 168H260C300 168 300 132 340 132" play={play} color={BR} dur={2.6} />
      <Flow d="M110 132H340" play={play} color={BR} dur={2.6} />
      <Node x={96} y={132} />
      {[96, 132, 168].map((y) => <Node key={y} x={225} y={y} d={0.8} />)}
      <Node x={356} y={132} d={1.7} />
      {[[30, 38], [390, 38], [30, 132], [390, 132]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill="#fff" stroke={BR} strokeWidth="3" />)}
    </svg>
  );
}

export function Build() {
  const d = AVANTIQ_PAGE.build;
  const { ref, seen, running } = useStage(0.15);
  return (
    <div ref={ref}>
      <Heading className="max-w-[820px]">{d.heading}</Heading>
      <div className="mt-10"><Initializr /></div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className={cn(CARD, "p-6 sm:p-8")}>
          <h3 className="text-[22px] font-semibold text-ink">{d.blocks.title}</h3>
          <p className="mt-3 text-[16px] leading-[1.7] text-ink-soft">{d.blocks.text}</p>
          <ul className="mt-6 grid gap-3 xs:grid-cols-2">
            {d.blocks.items.map((b, i) => (
              <Rise as="li" key={b.name} seen={seen} i={i} y={26} className="flex min-w-0 items-center gap-2.5 rounded-[14px] border border-brand/30 bg-brand-50 p-3 sm:gap-3 sm:p-4">
                <motion.span {...loop(running, { y: [0, -5, 0] }, { y: 0 }, { duration: 2.6, delay: i * 0.35 })}><Tile name={b.icon} className="size-10 sm:size-11" /></motion.span>
                <span className="min-w-0 text-[14.5px] font-semibold text-ink sm:text-[16px]">{b.name}</span>
              </Rise>
            ))}
          </ul>
        </div>
        <div className={cn(CARD, "flex flex-col p-6 sm:p-8")}>
          <h3 className="text-[22px] font-semibold text-ink">{d.orchestrate.title}</h3>
          <p className="mt-3 text-[16px] leading-[1.7] text-ink-soft">{d.orchestrate.text}</p>
          <div className="mt-auto pt-5"><Orchestration play={running} /></div>
        </div>
      </div>
      <div className={cn(CARD, "mt-5 grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]")}>
        <div>
          <h3 className="text-[22px] font-semibold text-ink">{d.studio.title}</h3>
          <p className="mt-3 text-[16px] leading-[1.7] text-ink-soft">{d.studio.text}</p>
        </div>
        <svg aria-hidden viewBox="0 0 520 150" className="h-auto w-full">
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${14 + i * 12} ${22 + i * 12})`}><rect width="74" height="90" rx="9" fill="#fff" stroke={LINE} />{[18, 32, 46].map((y) => <rect key={y} x="12" y={y} width="48" height="5" rx="2.500" fill={LINE} />)}</g>)}
          <Flow d="M118 76H190" play={running} color={BR} dur={1.2} />
          <circle cx="232" cy="76" r="40" fill={INK} /><g transform="translate(212 56)" color="#fff"><svg width="40" height="40"><Ico name="audit" className="size-full" /></svg></g>
          <Flow d="M274 76H342" play={running} color={BR} delay={0.4} dur={1.2} />
          {["v1", "v2", "v3"].map((v, i) => (
            <motion.g key={v} {...loop(running, { y: [0, -5, 0] }, { y: 0 }, { duration: 2.4, delay: i * 0.3 })}>
              <rect x={348 + i * 18} y={30 + i * 26} width="128" height="38" rx="11" fill={i === 2 ? BR : "#fff"} stroke={BR} />
              <circle cx={368 + i * 18} cy={49 + i * 26} r="7" fill={i === 2 ? "#fff" : INK} />
              <rect x={384 + i * 18} y={46 + i * 26} width="52" height="6" rx="3" fill={i === 2 ? "#fff" : LINE} />
              <text x={462 + i * 18} y={53 + i * 26} textAnchor="end" fontSize="12" fontWeight="600" fill={i === 2 ? "#fff" : INK} fontFamily="ui-monospace, monospace">{v}</text>
            </motion.g>
          ))}
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ govern --- */

export function Govern() {
  const d = AVANTIQ_PAGE.govern;
  const { ref, seen, running } = useStage(0.2);
  const { active, setActive, hold } = useCycle(d.items.length, running, 3400);
  return (
    <div ref={ref} className="av-dark">
      <Heading dark className="max-w-[820px]">{d.heading}</Heading>
      {/* a request has to pass every gate */}
      <svg aria-hidden viewBox="0 0 1200 130" className="mt-10 hidden h-auto w-full md:block">
        <path d="M20 65H1180" stroke={PALE} strokeOpacity="0.3" strokeWidth="3" />
        {running && <motion.circle cx="20" cy="65" r="9" fill={PALE} initial={{ cx: 20 }} animate={{ cx: [20, 1180] }} transition={{ duration: 7, repeat: Infinity, ease: "linear" }} />}
        {d.items.map((it, i) => {
          const x = 120 + i * 240;
          const on = i === active;
          return (
            <motion.g key={it.title} initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.5, delay: i * 0.12, ease: EASE }}>
              <rect x={x - 34} y="14" width="68" height="102" rx="18" fill={on ? "#1B3F39" : "#1E463F"} stroke={on ? CY : PALE} strokeOpacity={on ? 1 : 0.4} strokeWidth={on ? 2.5 : 1.2} />
              <g transform={`translate(${x - 21} 44)`} color={on ? "#fff" : CY}><svg width="42" height="42"><Ico name={it.icon} className="size-full" /></svg></g>
              <circle cx={x + 30} cy="20" r="11" fill={on ? GREEN : "#1E463F"} stroke={on ? "#fff" : CY} />
              <path d={`M${x + 25} 20l3.500 3.500 6-7`} fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeOpacity={on ? 1 : 0.5} />
            </motion.g>
          );
        })}
      </svg>
      <ul {...hold} className="mt-6 grid gap-3 md:grid-cols-5">
        {d.items.map((it, i) => (
          <li key={it.title}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={cn("flex size-full flex-col items-start rounded-[16px] border p-5 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99]", i === active ? "border-brand bg-white/10" : "border-white/12 bg-white/[0.04]")}>
              <Ico name={it.icon} className="mb-4 size-8 text-brand-300 md:hidden" />
              <span className="font-display text-[18px] font-semibold leading-snug text-white">{it.title}</span>
              <span className="mt-3 text-[14.5px] leading-[1.65] text-white/75">{it.text}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-10 inline-flex items-center gap-3 rounded-full border border-brand-300/40 bg-white/10 px-5 py-3 text-[16px] font-medium text-brand-100">
        <Ico name="lock" className="size-5 shrink-0 text-brand-300" />
        {d.closing}
      </p>
    </div>
  );
}

/* ----------------------------------------------------------- operate --- */

/** Abstract views of each screen: shapes only, no invented figures. */
function OpsArt({ name, play }: { name: string; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 360 150" className="h-auto w-full">
      <rect x="1" y="1" width="358" height="148" rx="14" fill="#fff" stroke={LINE} />
      <rect x="14" y="14" width="64" height="7" rx="3.500" fill={DEEP} />
      {name === "dashboard" && (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}><rect x={14 + i * 112} y="32" width="104" height="40" rx="9" fill="#F4F7F5" stroke={LINE} /><motion.circle cx={32 + i * 112} cy="52" r="7" fill={i === 1 ? AMBER : GREEN} style={originCenter} {...loop(play, { scale: [1, 1.25, 1] }, { scale: 1 }, { duration: 2, delay: i * 0.4 })} /><rect x={46 + i * 112} y="48" width="58" height="7" rx="3.500" fill={INK} opacity="0.45" /></g>
          ))}
          <motion.path d="M20 132L62 112L104 120L146 96L188 108L230 88L272 100L340 82" fill="none" stroke={BR} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...loop(play, { pathLength: [0, 1, 1] }, { pathLength: 1 }, { duration: 4, times: [0, 0.55, 1] })} />
        </g>
      )}
      {name === "catalog" && [0, 1, 2].map((r) => (
        <motion.g key={r} {...loop(play, { opacity: [0.35, 1, 1, 0.35] }, { opacity: 1 }, { duration: 4, delay: r * 0.4, times: [0, 0.2, 0.85, 1] })}>
          <rect x="14" y={34 + r * 36} width="76" height="28" rx="8" fill={INK} /><rect x="26" y={45 + r * 36} width="52" height="6" rx="3" fill="#fff" opacity="0.85" />
          <path d={`M90 ${48 + r * 36}H128M180 ${48 + r * 36}H218M270 ${48 + r * 36}H300`} stroke={BR} strokeWidth="2" />
          {[128, 218, 300].map((x) => <rect key={x} x={x} y={37 + r * 36} width={x === 300 ? 44 : 52} height="22" rx="7" fill="#EEF3F1" stroke={BR} strokeOpacity="0.6" />)}
        </motion.g>
      ))}
      {name === "cost" && (
        <g>
          {[34, 48, 40, 62, 52, 74, 66, 84].map((h, i) => (
            <g key={i}>
              <motion.rect x={22 + i * 41} y={134 - h} width="26" height={h * 0.62} rx="4" fill={BR} style={originBottom} {...loop(play, { scaleY: [0.2, 1, 1, 0.2] }, { scaleY: 1 }, { duration: 4.4, delay: i * 0.09, times: [0, 0.3, 0.88, 1] })} />
              <rect x={22 + i * 41} y={134 - h * 0.36} width="26" height={h * 0.36} rx="4" fill={INK} />
            </g>
          ))}
          <path d="M16 136H346" stroke={LINE} />
        </g>
      )}
      {name === "traces" && (
        <g>
          {[[14, 190, BR], [52, 128, INK], [96, 104, BR], [150, 74, AMBER], [196, 138, GREEN]].map(([x, w, c], i) => (
            <motion.rect key={i} x={Number(x)} y={34 + i * 21} width={Number(w)} height="13" rx="6.500" fill={String(c)} style={originLeft} {...loop(play, { scaleX: [0, 1, 1] }, { scaleX: 1 }, { duration: 4, delay: i * 0.28, times: [0, 0.25, 1] })} />
          ))}
          <path d="M224 103c34 0 34 26 -22 26" fill="none" stroke={AMBER} strokeWidth="2.200" strokeDasharray="4 5" />
        </g>
      )}
    </svg>
  );
}

export function Operate() {
  const d = AVANTIQ_PAGE.operate;
  const { ref, seen, running } = useStage(0.15);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[780px]">{d.heading}</Heading>
      <ul className="mt-12 grid gap-5 lg:grid-cols-2">
        {d.items.map((it, i) => (
          <Rise as="li" key={it.title} seen={seen} i={i} className={cn(CARD, "overflow-hidden")}>
            <div className="bg-[linear-gradient(180deg,#EEF3F1,#FAFBF9)] px-6 pt-6 sm:px-10">
              <div className="mx-auto max-w-[420px] translate-y-3"><OpsArt name={it.art} play={running} /></div>
            </div>
            <div className="relative border-t border-line bg-white p-6 sm:p-8">
              <h3 className="text-[21px] font-semibold text-ink">{it.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-ink-soft">{it.text}</p>
            </div>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------- ownership --- */

/** A deeper, layered ground for the ownership band: it starts on the band above's green so the join is seamless, then sinks. */
export function OwnershipBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#28574F_0%,#1E4640_30%,#14302B_75%,#0F2622_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_24%_52%,rgb(74_138_125/0.38),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_95%_55%,rgb(255_203_5/0.07),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_110%,rgb(0_0_0/0.35),transparent_70%)]" />
    </div>
  );
}

export function Ownership({ d = AVANTIQ_PAGE.ownership }: { d?: typeof AVANTIQ_PAGE.ownership }) {
  const { ref, seen, running } = useStage(0.2);
  return (
    <div ref={ref} className="av-dark">
      <Heading dark className="max-w-[860px]">{d.heading}</Heading>
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        {/* the core stays sealed; your applications clip onto its extension points */}
        <svg aria-hidden viewBox="0 0 420 380" className="mx-auto h-auto w-full max-w-[460px]">
          <circle cx="210" cy="190" r="128" fill="none" stroke={CY} strokeOpacity="0.25" strokeDasharray="4 9" />
          {[[210, 44], [356, 190], [210, 336], [64, 190]].map(([x, y], i) => (
            <motion.g key={`${x}${y}`} initial={{ opacity: 0, x: (x - 210) * 0.35, y: (y - 190) * 0.35 }} animate={seen ? { opacity: 1, x: 0, y: 0 } : undefined} transition={{ duration: 0.8, delay: 0.2 + i * 0.16, ease: EASE }}>
              <path d={`M210 190L${x} ${y}`} stroke={CY} strokeOpacity="0.5" strokeWidth="3" strokeDasharray="3 8" className={running ? "animate-dash" : undefined} />
              <rect x={x - 38} y={y - 38} width="76" height="76" rx="20" fill="#1B3F39" stroke={PALE} strokeOpacity="0.7" />
              <g transform={`translate(${x - 20} ${y - 20})`} color="#fff"><svg width="40" height="40"><Ico name={["bank", "cart", "factory", "human"][i]} className="size-full" /></svg></g>
            </motion.g>
          ))}
          <motion.circle cx="210" cy="190" r="80" fill={PALE} opacity="0.1" style={originCenter} {...loop(running, { scale: [0.92, 1.1, 0.92] }, { scale: 1 }, { duration: 3.8 })} />
          <circle cx="210" cy="190" r="62" fill="#1B3F39" stroke={CY} strokeWidth="3" />
          <g transform="translate(182 162)" color={PALE}><svg width="56" height="56"><Ico name="lock" className="size-full" /></svg></g>
        </svg>
        <ul className="grid gap-4 sm:grid-cols-2">
          {d.items.map((it, i) => (
            <Rise as="li" key={it.title} seen={seen} i={i} className="rounded-[16px] border border-white/15 bg-[linear-gradient(160deg,rgb(255_255_255/0.1),rgb(255_255_255/0.03))] p-6 shadow-[0_24px_40px_-28px_rgb(0_0_0/0.6)]">
              <Ico name={it.icon} className="size-9 text-brand-300" />
              <h3 className="mt-4 text-[18.5px] font-semibold leading-snug text-white">{it.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-white/75">{it.text}</p>
            </Rise>
          ))}
        </ul>
      </div>
      <ul aria-label="Technology" className="mt-12 flex flex-wrap justify-center gap-3">
        {d.stack.map((t, i) => (
          <Rise as="li" key={t} seen={seen} i={i} y={12} className="rounded-full border border-brand-300/50 bg-black/20 px-4 py-2 text-[14.5px] font-medium text-brand-100">{t}</Rise>
        ))}
      </ul>
    </div>
  );
}
