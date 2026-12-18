"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AUGENT_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { ArrowRight } from "../../ui/Icons";
import { EASE, Ico, Rise, Tile, loop, originBottom, originCenter, useCycle, useStage } from "../kit";
import { AMBER, BR, CY, DEEP, LINE, PALE } from "./palette";
import { AppArt } from "./AppArt";
import { IdpStage } from "./IdpScenes";
import { PlaneRings } from "./PlaneRings";
import { RunLoop } from "./RunLoop";
import { IdpResult } from "./DataArt";

type Apps = { heading: string; apps: { art: string; title: string; text: string; link?: { label: string; href: string } }[]; note: string };
type Planes = { heading: string; intro: string; items: { name: string; role?: string; text: string }[]; closing?: string };
type IdpData = {
  heading: string;
  intro?: string;
  steps: { title: string; text: string }[];
  features?: typeof AUGENT_PAGE.idp.features;
  where?: typeof AUGENT_PAGE.idp.where;
  /** A line on its own is drawn; the older form carries its own title and figures. */
  results: string | typeof AUGENT_PAGE.idp.results;
};

/* ---------------------------------------------------- why a platform --- */

/** Towers of the same four layers: apart they repeat everything; on AuGENT they share it. */
function StackDiagram({ shared, play, seen }: { shared: boolean; play: boolean; seen: boolean }) {
  const xs = [30, 112, 194, 276];
  return (
    <svg viewBox="0 0 380 230" className="h-auto w-full" aria-hidden>
      <ellipse cx="190" cy="214" rx="168" ry="9" fill={DEEP} opacity="0.1" />
      {shared ? (
        <>
          <motion.g initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.6, ease: EASE }}>
            <rect x="18" y="150" width="344" height="58" rx="12" fill="url(#why-base)" />
            <image href="/images/solutions/augent-emblem.png" x="164" y="165" width="52" height="28" />
            {["identity", "shield", "audit", "gauge"].map((n, i) => (
              <g key={n} transform={`translate(${[48, 102, 246, 300][i]} 163)`} color={PALE}><svg width="32" height="32"><Ico name={n} className="size-full" /></svg></g>
            ))}
          </motion.g>
          {xs.map((x, i) => (
            <motion.g key={x} initial={{ opacity: 0, y: -30 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.6, delay: 0.3 + i * 0.16, ease: EASE }}>
              <rect x={x} y="76" width="74" height="60" rx="10" fill="#fff" stroke={BR} strokeWidth="1.6" />
              <rect x={x + 14} y="92" width="46" height="7" rx="3.500" fill={BR} />
              <rect x={x + 14} y="108" width="30" height="6" rx="3" fill={LINE} />
              <path d={`M${x + 37} 136v14`} stroke={BR} strokeWidth="4" strokeLinecap="round" />
              <motion.circle cx={x + 37} cy="150" r="4" fill="#fff" stroke={BR} strokeWidth="2.400" style={originCenter}
                {...loop(play, { scale: [1, 1.45, 1] }, { scale: 1 }, { duration: 1.8, delay: i * 0.3 })} />
            </motion.g>
          ))}
        </>
      ) : (
        xs.map((x, i) => (
          <motion.g key={x} initial={{ opacity: 0, y: 24 }} animate={seen ? { opacity: i === 3 ? 0.55 : 1, y: 0 } : undefined} transition={{ duration: 0.6, delay: i * 0.18, ease: EASE }}>
            {[0, 1, 2, 3].map((l) => (
              <rect key={l} x={x + (l % 2 ? 3 : 0)} y={172 - l * 32} width="70" height="27" rx="6" fill={l === 3 ? "#fff" : "#ede6f0"} stroke="#cdbed4" strokeDasharray={i === 3 ? "4 4" : undefined} />
            ))}
            {["identity", "shield", "audit"].map((n, l) => (
              <g key={n} transform={`translate(${x + 26} ${176 - l * 32})`} color="#8d7996"><svg width="19" height="19"><Ico name={n} className="size-full" /></svg></g>
            ))}
            <rect x={x + 17} y="86" width="36" height="6" rx="3" fill="#b3a1bb" />
          </motion.g>
        ))
      )}
      {!shared && (
        <motion.g style={originCenter} {...loop(play, { scale: [1, 1.18, 1], opacity: [0.85, 1, 0.85] }, { scale: 1, opacity: 1 }, { duration: 1.6 })}>
          <circle cx="342" cy="58" r="17" fill={AMBER} />
          <path d="M337 52v12M347 52v12" stroke={DEEP} strokeWidth="3.600" strokeLinecap="round" />
        </motion.g>
      )}
      {shared && (
        <defs>
          <linearGradient id="why-base" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d2c87" /><stop offset="1" stopColor="#2e013c" /></linearGradient>
        </defs>
      )}
    </svg>
  );
}

export function WhyPlatform({ d = AUGENT_PAGE.why }: { d?: typeof AUGENT_PAGE.why }) {
  const { ref, seen, running } = useStage(0.2);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[860px]">{d.heading}</Heading>
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {[false, true].map((on) => (
          <div key={String(on)} className={cn("rounded-[20px] border p-4 sm:p-6", on ? "border-brand/40 bg-[linear-gradient(180deg,#f7f0fa,#ffffff)] shadow-lift" : "border-line bg-mist/70")}>
            <p className={cn("text-center font-display text-[19px] font-semibold", on ? "text-[#7a2e96]" : "text-ink-soft")}>{on ? d.with : d.without}</p>
            <StackDiagram shared={on} play={running} seen={seen} />
          </div>
        ))}
      </div>

      {/* the five contrasts, row against row */}
      <table className="mt-6 block w-full md:table md:border-separate md:border-spacing-y-3">
        <thead className="sr-only"><tr><th scope="col">{d.without}</th><th aria-hidden /><th scope="col">{d.with}</th></tr></thead>
        <tbody className="block md:table-row-group">
          {d.rows.map(([a, b], i) => (
            <motion.tr key={a} className="mb-4 block md:mb-0 md:table-row"
              initial={{ opacity: 0, y: 14 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.45, delay: 0.4 + i * 0.08, ease: EASE }}>
              <td className="block rounded-t-[12px] border border-line bg-white p-4 md:table-cell md:w-[47%] md:rounded-[12px]">
                <span className="flex items-center gap-3 text-[15.5px] leading-snug text-ink-soft">
                  <Ico name="cross" className="size-5 shrink-0 text-[#a5791f]" />
                  <span><span className="font-semibold md:sr-only">{d.without}: </span>{a}</span>
                </span>
              </td>
              <td aria-hidden className="hidden text-center md:table-cell">
                <span className="mx-auto grid size-9 place-items-center rounded-full border border-brand/40 bg-white text-brand"><ArrowRight className="size-4" /></span>
              </td>
              <td className="au-dark block rounded-b-[12px] bg-[linear-gradient(120deg,#561f6d,#2e013c)] p-4 md:table-cell md:w-[47%] md:rounded-[12px]">
                <span className="flex items-center gap-3 text-[15.5px] font-medium leading-snug text-white">
                  <Ico name="check" className="size-5 shrink-0 text-brand-300" />
                  <span><span className="font-semibold text-brand-300 md:sr-only">{d.with}: </span>{b}</span>
                </span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------ what you can run --- */

export function RunOn({ d = AUGENT_PAGE.run }: { d?: Apps }) {
  const { ref, seen, running } = useStage(0.1);
  return (
    <div ref={ref}>
      <Heading center className="max-w-[820px]">{d.heading}</Heading>
      {/* two lead workloads, then four */}
      <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {d.apps.map((a, i) => (
          <Rise as="li" key={a.title} seen={seen} i={i} className={cn("group flex flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-card transition-[box-shadow,border-color] duration-200 hover:border-brand/45 hover:shadow-lift", i < 2 && "lg:col-span-2")}>
            <div className="bg-[linear-gradient(180deg,#f5ecf8,#fefcff)] px-4 pt-4">
              <AppArt name={a.art} play={running} className={cn("mx-auto h-auto w-full", i < 2 ? "max-w-[420px]" : "max-w-[300px]")} />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className={cn("font-semibold leading-snug text-ink", i < 2 ? "text-[23px]" : "text-[19px]")}>{a.title}</h3>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-soft">{a.text}</p>
              {a.link && (
                <a href={a.link.href} className="mt-auto inline-flex min-h-11 items-center gap-2 pt-3 text-[15px] font-medium text-[#7a2e96] hover:text-ink">
                  {a.link.label} <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                </a>
              )}
            </div>
          </Rise>
        ))}
      </ul>
      <p className="mx-auto mt-8 max-w-[760px] text-center text-[17px] leading-[1.65] text-ink-soft">{d.note}</p>
    </div>
  );
}

/* -------------------------------------------------------- the planes --- */

/** Ring colours, matching PlaneRings. */
const PLANE_COLORS = ["#ebbd68", "#d7a9ea", "#fbf0d4"];

export function ThreePlanes({ d = AUGENT_PAGE.planes }: { d?: Planes }) {
  const { ref, seen, running } = useStage(0.25);
  const { active, setActive, hold } = useCycle(3, running, 5200);
  return (
    <div ref={ref}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/solutions/augent-logo-light.png" alt="" width={898} height={140} loading="lazy" className="mb-8 h-auto w-[180px]" />
      <Heading dark>{d.heading}</Heading>
      <p className="mt-6 max-w-[760px] text-lg leading-[1.7] text-white/80">{d.intro}</p>
      <div {...hold} className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <PlaneRings active={active} play={running} onPick={setActive} />
        <ol className="space-y-3">
          {d.items.map((p, i) => {
            const on = i === active;
            return (
              <li key={p.name}>
                <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={cn("w-full rounded-[16px] border p-5 text-left transition-[background-color,border-color,transform] duration-200 ease-out active:scale-[0.99] sm:p-6", on ? "border-brand bg-brand/10" : "border-white/12 bg-white/[0.04]")}>
                  <span className="flex items-baseline gap-3">
                    <span aria-hidden className={cn("size-3 shrink-0 self-center rounded-full")} style={{ background: PLANE_COLORS[i], boxShadow: on ? `0 0 0 4px ${PLANE_COLORS[i]}33` : "none" }} />
                    <span className="font-display text-[20px] font-semibold leading-snug text-white">{p.name}{p.role && <>: <span className="text-brand-300">{p.role}.</span></>}</span>
                  </span>
                  <span className="mt-3 block text-[15.5px] leading-[1.7] text-white/80">{p.text}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      {d.closing && (
        <p className="mt-12 inline-flex items-center gap-3 rounded-full border border-brand-300/30 bg-brand-300/10 px-5 py-3 text-[16px] font-medium text-brand-100">
          <Ico name="shield" className="size-5 shrink-0 text-brand-300" />
          {d.closing}
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- IDP --- */

export function Idp({ d = AUGENT_PAGE.idp }: { d?: IdpData }) {
  const { ref, seen, running } = useStage(0.15);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 5600);
  return (
    <div ref={ref}>
      <Heading className="max-w-[820px]">{d.heading}</Heading>
      {d.intro && <p className="mt-6 max-w-[760px] text-lg leading-[1.7] text-ink-soft">{d.intro}</p>}

      <div {...hold} className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <ol className="space-y-2">
          {d.steps.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title}>
                <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)}
                  className={cn("flex w-full gap-4 rounded-[14px] border p-4 text-left transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out active:scale-[0.99]", on ? "border-brand/45 bg-white shadow-lift" : "border-transparent hover:bg-white/70")}>
                  <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center rounded-full font-mono text-sm font-semibold transition-colors duration-200", on ? "bg-brand text-white" : "border border-brand/40 bg-white text-[#7a2e96]")}>{i + 1}</span>
                  <span>
                    <span className="block font-display text-[18px] font-semibold leading-snug text-ink">{s.title}</span>
                    <span className="mt-1 block text-[15px] leading-[1.6] text-ink-soft">{s.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="au-dark relative overflow-hidden rounded-[22px] bg-[radial-gradient(120%_110%_at_70%_40%,#12485a_0%,#0a2a35_55%,#061b23_100%)] p-3 shadow-[0_40px_70px_-40px_rgb(31_1_41/0.75)] sm:p-5">
          <p className="flex items-center gap-3 px-1 font-mono text-[12px] uppercase tracking-[0.16em] text-brand-300">
            <span aria-hidden className="relative grid size-2.5 place-items-center">
              <span className="size-2.5 rounded-full bg-[#d7a9ea]" />
              {running && <span className="absolute size-2.5 animate-ping rounded-full bg-[#d7a9ea]" />}
            </span>
            {d.steps[active].title}
          </p>
          <IdpStage step={active} play={running} />
          <div aria-hidden className="mt-2 flex gap-1.5">
            {d.steps.map((s, i) => <span key={s.title} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", i <= active ? "bg-brand" : "bg-white/15")} />)}
          </div>
        </div>
      </div>

      {d.features && <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {d.features.map((f, i) => (
          <Rise as="li" key={f.title} seen={seen} i={i} className="rounded-[16px] border border-line bg-white p-6 shadow-card">
            <Tile name={f.icon} />
            <h3 className="mt-6 text-[18px] font-semibold text-ink">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft">{f.text}</p>
          </Rise>
        ))}
      </ul>}

      {typeof d.results === "string" ? <IdpResult text={d.results} /> : d.where && <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="rounded-[20px] border border-line bg-white p-6 shadow-card sm:p-8">
          <h3 className="text-[22px] font-semibold text-ink">{d.where.title}</h3>
          <ul className="mt-5 grid gap-x-6 gap-y-6 sm:grid-cols-2">
            {d.where.items.map((w) => (
              <li key={w.name} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-brand/35 bg-brand-50 text-[#7a2e96]"><Ico name={w.icon} className="size-6" /></span>
                <div>
                  <h4 className="text-[17px] font-semibold text-ink">{w.name}</h4>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {w.docs.map((t) => <li key={t} className="rounded-full border border-line bg-mist px-2.5 py-1 text-[12.5px] text-ink-soft">{t}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="au-dark flex flex-col rounded-[20px] bg-[linear-gradient(150deg,#561f6d,#22022d)] p-6 text-white sm:p-8">
          <h3 className="text-[22px] font-semibold">{d.results.title}</h3>
          <div aria-hidden className="mt-6 grid grid-cols-2 gap-4">
            {d.results.figures.map((f, i) => (
              <Rise key={f} seen={seen} i={i + 2} className="rounded-[14px] border border-white/12 bg-white/[0.06] p-4">
                <p className="font-display text-[52px] font-semibold leading-none text-brand-300">{f}</p>
                <svg viewBox="0 0 100 24" className="mt-3 h-6 w-full">
                  {[6, 10, 13, 18, 23].map((h, k) => <motion.rect key={h} x={k * 21} y={24 - (i ? h : 29 - h)} width="14" height={i ? h : 29 - h} rx="2.500" fill={BR} opacity={0.35 + k * 0.15} style={originBottom} {...loop(running, { scaleY: [0.35, 1, 1] }, { scaleY: 1 }, { duration: 2.8, delay: k * 0.12, times: [0, 0.4, 1] })} />)}
                </svg>
              </Rise>
            ))}
          </div>
          <p className="mt-6 text-[16.5px] leading-[1.7] text-white/90">{d.results.text}</p>
        </div>
      </div>}
    </div>
  );
}

/* -------------------------------------------- built for the enterprise --- */

export function Enterprise({ d = AUGENT_PAGE.enterprise }: { d?: typeof AUGENT_PAGE.enterprise }) {
  const { ref, seen, running } = useStage(0.2);
  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Heading dark>{d.heading}</Heading>
        {/* your boundary: the platform sits inside it, models orbit and swap */}
        <svg viewBox="0 0 360 300" className="mx-auto mt-8 h-auto w-full max-w-[400px]" aria-hidden>
          <motion.rect x="14" y="14" width="332" height="272" rx="34" fill="none" stroke={CY} strokeWidth="2" strokeDasharray="7 9"
            {...loop(running, { strokeDashoffset: [0, -64] }, { strokeDashoffset: 0 }, { duration: 5, ease: "linear" })} />
          <circle cx="180" cy="150" r="108" fill="none" stroke={CY} strokeOpacity="0.2" />
          <motion.g style={{ transformOrigin: "180px 150px", transformBox: "view-box" as const }} {...loop(running, { rotate: [0, 360] }, { rotate: 0 }, { duration: 24, ease: "linear" })}>
            {[[180, 42], [273.5, 204], [86.5, 204]].map(([x, y], i) => (
              <g key={x}>
                <circle cx={x} cy={y} r="22" fill="#2f0a3e" stroke={i === 0 ? PALE : CY} strokeWidth={i === 0 ? 2.5 : 1.4} />
                <circle cx={x} cy={y} r="7" fill={[BR, "#c9a24a", "#d7a9ea"][i]} />
              </g>
            ))}
          </motion.g>
          <motion.circle cx="180" cy="150" r="64" fill={BR} opacity="0.16" style={originCenter} {...loop(running, { scale: [0.9, 1.12, 0.9] }, { scale: 1 }, { duration: 3.6 })} />
          <circle cx="180" cy="150" r="50" fill="#561f6d" stroke={PALE} strokeWidth="2" />
          <g transform="translate(154 124)" color="#fff"><svg width="52" height="52"><Ico name="lock" className="size-full" /></svg></g>
        </svg>
      </div>
      <ul className="grid gap-px overflow-hidden rounded-[20px] border border-white/12 bg-white/12 sm:grid-cols-2">
        {d.items.map((it, i) => (
          <Rise as="li" key={it.title} seen={seen} i={i} className="bg-[#2e013c] p-6 transition-colors duration-200 hover:bg-[#3d0f4f] sm:p-8">
            <Ico name={it.icon} className="size-10 text-brand-300" />
            <h3 className="mt-5 text-[19px] font-semibold leading-snug text-white">{it.title}</h3>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-white/75">{it.text}</p>
          </Rise>
        ))}
      </ul>
    </div>
  );
}

/* -------------------------------------------- we build it and we run it --- */

export function BuildAndRun({ d = AUGENT_PAGE.together }: { d?: typeof AUGENT_PAGE.together }) {
  const { ref, seen, running, reduce } = useStage(0.3);
  const { active, setActive, hold } = useCycle(3, running, 3400);
  const icons = ["deploy", "build", "gauge"];
  return (
    <div ref={ref} className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
      <div>
        <Heading>{d.heading}</Heading>
        <p className="mt-6 text-[19px] leading-[1.75] text-ink-soft sm:text-[21px]">
          {d.text.map((s) => s.href
            ? <Link key={s.t} href={s.href} className="font-medium text-[#7a2e96] underline underline-offset-4 hover:text-ink">{s.t}</Link>
            : <span key={s.t}>{s.t}</span>)}
        </p>
        {/* a timeline: the line under the live step fills until the loop moves on */}
        <ol {...hold} className="relative mt-9">
          <span aria-hidden className="absolute bottom-8 left-[27px] top-8 w-0.5 bg-line" />
          {d.steps.map((s, i) => {
            const on = i === active;
            return (
              <li key={s} className="relative">
                <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className="group flex w-full items-center gap-5 py-3 text-left transition-transform duration-150 ease-out active:scale-[0.99]">
                  <span className={cn("relative z-10 grid size-14 shrink-0 place-items-center rounded-[18px] border transition-[background-color,border-color,color,box-shadow] duration-300", on ? "border-transparent bg-[linear-gradient(150deg,#6d2c87,#2e013c)] text-white shadow-[0_12px_22px_-10px_rgb(46_1_60/0.6)]" : "border-line bg-white text-[#7a2e96]")}>
                    <Ico name={icons[i]} className="size-7" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-[17.5px] font-semibold leading-snug transition-colors duration-300", on ? "text-ink" : "text-ink-soft group-hover:text-ink")}>{s}</span>
                    <span aria-hidden className="mt-2.5 block h-1 overflow-hidden rounded-full bg-line">
                      {on && <motion.span key={active} className="block h-full rounded-full bg-brand" style={{ originX: 0 }} initial={{ scaleX: reduce ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: running ? 3.4 : 0, ease: "linear" }} />}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <Rise seen={seen} className="au-dark overflow-hidden rounded-[26px] bg-[radial-gradient(90%_90%_at_50%_48%,#124c5e_0%,#0a2a35_55%,#061b23_100%)] p-2 shadow-[0_44px_80px_-44px_rgb(31_1_41/0.8)] sm:p-4">
        <RunLoop active={active} play={running} onPick={setActive} />
      </Rise>
    </div>
  );
}
