"use client";

import { motion } from "framer-motion";
import { AVANTIQ_PAGE } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { Heading } from "../../page/Shared";
import { EASE, Ico, Rise, useCycle, useStage } from "../kit";

/**
 * "Start with one valuable workflow": one workflow is followed through all four steps.
 * It is picked out of a crowd, mapped, demonstrated, then handed to the team.
 * Each step is a one-shot entrance that replays whenever the step is shown.
 */
const INK = "#1B2B28";
const TEAL = "#28574F";
const BRAND = "#4F8A7E";
const SOFT = "#D5DFDB";

type SceneProps = { instant: boolean; namedUsers?: boolean };

/** Shared entrance: rise and fade, or appear at once for reduced motion. */
function In({ i = 0, x = 0, y = 14, instant, children }: { i?: number; x?: number; y?: number; instant: boolean; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, x, y }} animate={{ opacity: 1, x: 0, y: 0 }} transition={instant ? { duration: 0 } : { duration: 0.55, delay: i * 0.12, ease: EASE }}>
      {children}
    </motion.g>
  );
}

const Icon = ({ name, x, y, s = 24, color = TEAL }: { name: string; x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x - s / 2} ${y - s / 2})`} color={color}><svg width={s} height={s}><Ico name={name} className="size-full" /></svg></g>
);

function Text({ x, y, children, size = 14, color = INK, anchor = "start", weight = 600 }: {
  x: number; y: number; children: React.ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number;
}) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily="var(--font-sans)">{children}</text>;
}

const Panel = ({ x, y, w, h, r = 16, fill = "#fff", stroke = SOFT }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} filter="url(#st-shadow)" />
);

function Tick({ x, y, i, instant }: { x: number; y: number; i: number; instant: boolean }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={instant ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.35, delay: 0.5 + i * 0.35 }}
      style={{ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" }}>
      <circle cx={x} cy={y} r="12" fill="#28574F" />
      <path d={`M${x - 5.5} ${y}l4 4 7-8`} fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>
  );
}

/* 1 · many candidates, one problem chosen, with the people who have it */
function Select({ instant, namedUsers }: SceneProps) {
  const tiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const pos = (i: number) => ({ x: 40 + (i % 3) * 166, y: 40 + Math.floor(i / 3) * 94 });
  const chosen = pos(4);
  return (
    <g>
      {tiles.filter((i) => i !== 4).map((i) => {
        const p = pos(i);
        return (
          <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: instant ? 0.42 : [0, 1, 1, 0.42] }} transition={instant ? { duration: 0 } : { duration: 1.7, delay: i * 0.04, times: [0, 0.2, 0.62, 1] }}>
            <rect x={p.x} y={p.y} width="148" height="76" rx="14" fill="#fff" stroke={SOFT} />
            {[0, 1, 2].map((k) => <circle key={k} cx={p.x + 30 + k * 44} cy={p.y + 30} r="9" fill="#E5ECE9" />)}
            <path d={`M${p.x + 39} ${p.y + 30}h26M${p.x + 83} ${p.y + 30}h26`} stroke="#DCE6E2" strokeWidth="2.500" />
            <rect x={p.x + 20} y={p.y + 52} width={[96, 72, 108][i % 3]} height="7" rx="3.500" fill="#E5ECE9" />
          </motion.g>
        );
      })}
      <motion.g initial={{ scale: 1, opacity: 0 }} animate={{ scale: 1.14, opacity: 1 }} transition={instant ? { duration: 0 } : { scale: { type: "spring", duration: 0.8, bounce: 0.3, delay: 0.85 }, opacity: { duration: 0.4 } }}
        style={{ transformOrigin: `${chosen.x + 74}px ${chosen.y + 38}px`, transformBox: "view-box" }}>
        <rect x={chosen.x} y={chosen.y} width="148" height="76" rx="14" fill="url(#st-ink)" filter="url(#st-lift)" />
        {["docs", "spark", "check"].map((n, k) => (
          <g key={n}>
            <circle cx={chosen.x + 30 + k * 44} cy={chosen.y + 38} r="15" fill="#fff" fillOpacity="0.14" />
            <Icon name={n} x={chosen.x + 30 + k * 44} y={chosen.y + 38} s={20} color="#fff" />
          </g>
        ))}
        <path d={`M${chosen.x + 46} ${chosen.y + 38}h12M${chosen.x + 90} ${chosen.y + 38}h12`} stroke="#FFCB05" strokeWidth="2.500" />
      </motion.g>
      {/* the selection frame closes on it */}
      <motion.rect x={chosen.x - 22} y={chosen.y - 18} width="192" height="112" rx="24" fill="none" stroke={BRAND} strokeWidth="2.500" strokeDasharray="26 18"
        initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={instant ? { duration: 0 } : { duration: 0.7, delay: 0.75, ease: EASE }}
        style={{ transformOrigin: `${chosen.x + 74}px ${chosen.y + 38}px`, transformBox: "view-box" }} />
      <In i={11} instant={instant}>
        <path d="M280 250v52" stroke={BRAND} strokeWidth="2" strokeDasharray="4 6" />
        <Panel x={namedUsers ? 164 : 214} y={304} w={namedUsers ? 232 : 132} h={64} r={32} />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <circle cx={(namedUsers ? 200 : 252) + k * 28} cy="336" r="19" fill={["#1B3F39", "#28574F", "#4F8A7E"][k]} stroke="#fff" strokeWidth="3" />
            <Icon name="human" x={(namedUsers ? 200 : 252) + k * 28} y={336} s={21} color="#fff" />
          </g>
        ))}
        {namedUsers && <Text x={287} y={341} size={15}>Named users</Text>}
      </In>
    </g>
  );
}

/* 2 · everything the workflow touches is mapped around it */
function MapIt({ instant }: SceneProps) {
  const around = [
    { label: "Data", icon: "docs", x: 40, y: 56 },
    { label: "Permissions", icon: "key", x: 352, y: 56 },
    { label: "Policies", icon: "shield", x: 40, y: 308 },
    { label: "Human decisions", icon: "human", x: 352, y: 308 },
  ];
  return (
    <g>
      {around.map((a, i) => {
        const d = `M280 210C280 ${a.y + 30} ${a.x < 200 ? 250 : 310} ${a.y + 30} ${a.x < 200 ? a.x + 168 : a.x} ${a.y + 30}`;
        return (
          <g key={a.label}>
            <motion.path d={d} fill="none" stroke={BRAND} strokeWidth="2.200" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={instant ? { duration: 0 } : { duration: 0.7, delay: 0.2 + i * 0.28, ease: EASE }} />
            <In i={4 + i * 2.3} x={a.x < 200 ? -18 : 18} y={0} instant={instant}>
              <Panel x={a.x} y={a.y} w={168} h={60} />
              <rect x={a.x + 12} y={a.y + 12} width="36" height="36" rx="11" fill="#E6EEEB" />
              <Icon name={a.icon} x={a.x + 30} y={a.y + 30} s={23} />
              <Text x={a.x + 56} y={a.y + 35} size={a.label.length > 12 ? 12.5 : 14.5}>{a.label}</Text>
            </In>
          </g>
        );
      })}
      <In instant={instant}>
        <circle cx="280" cy="210" r="76" fill={BRAND} opacity="0.12" />
        <circle cx="280" cy="210" r="56" fill="url(#st-ink)" filter="url(#st-lift)" />
        <Icon name="flow" x={280} y={200} s={40} color="#fff" />
        <Text x={280} y={240} size={12} color="#FAFBF9" anchor="middle">Workflow</Text>
      </In>
    </g>
  );
}

/* 3 · from Initializr to a running application, its trace and the admin analytics */
function Demonstrate({ instant }: SceneProps) {
  const spans = [[0, 196], [18, 66], [62, 94], [140, 56]];
  const bars = [30, 46, 38, 62, 54, 76];
  return (
    <g>
      <In instant={instant}>
        <Panel x={36} y={34} w={168} h={52} r={14} fill={INK} stroke={INK} />
        <Icon name="template" x={64} y={60} s={24} color="#FFCB05" />
        <Text x={86} y={65} color="#fff" size={14.5}>Initializr</Text>
      </In>
      <motion.path d="M204 60H262V92" fill="none" stroke={BRAND} strokeWidth="2.500" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={instant ? { duration: 0 } : { duration: 0.5, delay: 0.35 }} />
      <In i={5} instant={instant}>
        <Panel x={96} y={94} w={332} h={150} />
        <path d="M96 124h332" stroke={SOFT} />
        {["#B3C8C1", "#C9D8D3", "#DCE6E2"].map((c, k) => <circle key={c} cx={116 + k * 16} cy="109" r="4.500" fill={c} />)}
        <Text x={262} y={114} size={12.5} anchor="middle" color="#465B57">Working application</Text>
        <rect x="116" y="142" width="132" height="12" rx="6" fill="#DCE6E2" />
        <rect x="204" y="166" width="204" height="30" rx="12" fill="#E6EEEB" />
        <rect x="218" y="178" width="150" height="7" rx="3.500" fill="#8FB2A9" />
        {[208, 222].map((y, k) => (
          <motion.rect key={y} x="116" y={y} width={[236, 172][k]} height="8" rx="4" fill={TEAL} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
            transition={instant ? { duration: 0 } : { duration: 0.6, delay: 1 + k * 0.35, ease: EASE }} style={{ originX: 0, transformBox: "fill-box" }} />
        ))}
      </In>
      <In i={11} instant={instant}>
        <Panel x={36} y={266} w={238} h={142} />
        <Text x={54} y={292} size={13}>Trace</Text>
        {spans.map(([o, w], k) => (
          <motion.rect key={k} x={54 + o} y={306 + k * 23} width={w} height="12" rx="6" fill={k === 0 ? INK : k === 2 ? BRAND : "#8FB2A9"} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
            transition={instant ? { duration: 0 } : { duration: 0.5, delay: 1.55 + k * 0.2, ease: EASE }} style={{ originX: 0, transformBox: "fill-box" }} />
        ))}
      </In>
      <In i={13} instant={instant}>
        <Panel x={290} y={266} w={234} h={142} />
        <Text x={308} y={292} size={13}>Admin analytics</Text>
        {bars.map((h, k) => (
          <motion.rect key={k} x={308 + k * 34} y={390 - h} width="22" height={h} rx="6" fill={k === bars.length - 1 ? BRAND : "#B3C8C1"} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
            transition={instant ? { duration: 0 } : { duration: 0.55, delay: 1.7 + k * 0.1, ease: EASE }} style={{ originY: 1, transformBox: "fill-box" }} />
        ))}
      </In>
    </g>
  );
}

/* 4 · agree how the team takes it on */
function Enable({ instant }: SceneProps) {
  const items = [["teams", "Developer training"], ["spark", "Adoption"], ["audit", "Readiness checks"]];
  return (
    <g>
      <In instant={instant}>
        <Panel x={70} y={44} w={420} h={332} r={22} />
        <rect x="94" y="68" width="52" height="52" rx="16" fill="url(#st-ink)" />
        <Icon name="teams" x={120} y={94} s={32} color="#fff" />
        <Text x={162} y={90} size={18}>Your developers</Text>
        <Text x={162} y={113} size={13.5} color="#5E736F" weight={500}>Ready to build the next one</Text>
        <path d="M70 146h420" stroke={SOFT} />
      </In>
      {items.map(([icon, label], i) => (
        <In key={label} i={2 + i * 2} x={-16} y={0} instant={instant}>
          <rect x="94" y={166 + i * 66} width="372" height="52" rx="14" fill="#F4F7F5" stroke="#E1EAE6" />
          <Icon name={icon} x={122} y={192 + i * 66} s={26} />
          <Text x={148} y={197 + i * 66} size={15.5}>{label}</Text>
          <Tick x={438} y={192 + i * 66} i={i + 0.6} instant={instant} />
        </In>
      ))}
    </g>
  );
}

const SCENES = [Select, MapIt, Demonstrate, Enable];

type StartData = { heading: string; steps: { title: string; text: string }[]; note?: string };

export function Start({ d = AVANTIQ_PAGE.start, namedUsers = true }: { d?: StartData; namedUsers?: boolean }) {
  const { ref, seen, running, reduce } = useStage(0.25);
  const { active, setActive, hold } = useCycle(d.steps.length, running, 4800);
  const Scene = SCENES[active];
  return (
    <div ref={ref}>
      <Heading className="max-w-[640px]">{d.heading}</Heading>
      <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12">
        <ol {...hold} className="space-y-2.5">
          {d.steps.map((s, i) => {
            const on = i === active;
            return (
              <Rise as="li" key={s.title} seen={seen} i={i}>
                <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={cn("relative flex w-full gap-4 overflow-hidden rounded-[16px] border p-5 text-left transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out active:scale-[0.99]", on ? "border-brand/45 bg-white shadow-lift" : "border-transparent hover:bg-white/70")}>
                  <span aria-hidden className={cn("grid size-11 shrink-0 place-items-center rounded-full font-mono text-sm font-semibold transition-colors duration-300", on ? "bg-brand text-white" : i < active ? "bg-[#1B3F39] text-white" : "border border-brand/40 bg-white text-[#007a96]")}>{i + 1}</span>
                  <span>
                    <span className="block font-display text-[20px] font-semibold text-ink">{s.title}</span>
                    <span className="mt-1 block text-[15.5px] leading-[1.6] text-ink-soft">{s.text}</span>
                  </span>
                  {on && running && <motion.span key={active} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 4.8, ease: "linear" }} />}
                </button>
              </Rise>
            );
          })}
        </ol>

        <div className="overflow-hidden rounded-[26px] border border-brand/25 bg-[radial-gradient(90%_90%_at_50%_40%,#ffffff_0%,#F3F6F4_62%,#E8EFEC_100%)] p-2 shadow-lift sm:p-4">
          <svg viewBox="0 0 560 440" className="h-auto w-full" aria-hidden>
            <defs>
              <linearGradient id="st-ink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#357568" /><stop offset="1" stopColor="#1B3F39" /></linearGradient>
              <pattern id="st-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#28574F" opacity="0.13" /></pattern>
              <filter id="st-shadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#1B2B28" floodOpacity="0.08" /></filter>
              <filter id="st-lift" x="-40%" y="-40%" width="180%" height="200%"><feDropShadow dx="0" dy="12" stdDeviation="11" floodColor="#1B2B28" floodOpacity="0.28" /></filter>
            </defs>
            <rect width="560" height="440" fill="url(#st-dots)" />
            {/* remounting on `seen` replays the first scene as it scrolls into view */}
            <g key={seen ? active : "waiting"}><Scene instant={!!reduce} namedUsers={namedUsers} /></g>
          </svg>
        </div>
      </div>
      {d.note && (
        <p className="mt-8 flex items-start gap-3 text-[16.5px] font-medium leading-[1.6] text-ink">
          <Ico name="shield" className="mt-0.5 size-6 shrink-0 text-brand" />
          <span className="max-w-[760px]">{d.note}</span>
        </p>
      )}
    </div>
  );
}
