"use client";

import { motion } from "framer-motion";
import { AMBER, BR, CY, EASE, PALE, loop, originCenter } from "../kit";
import { Icon, Word } from "../soothmarket/art";
import { SAFE } from "./art";

const C = 260;
const OFF = "#2c6c7c";
/** Boundary radii, outermost first: human, policy, identity, models. */
const R = [226, 188, 148, 106];
const at = (r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(Math.cos(a) * r).toFixed(1), +(Math.sin(a) * r).toFixed(1)];
};
const arc = (r: number, from: number, to: number) => `M${at(r, from).join(" ")}A${r} ${r} 0 0 1 ${at(r, to).join(" ")}`;
const hex = (r: number) => Array.from({ length: 6 }, (_, i) => at(r, i * 60).join(",")).join(" ");

/** Turns what is inside around the middle; the unseen circle keeps the pivot there. */
function Spin({ r, play, duration, back, children }: { r: number; play: boolean; duration: number; back?: boolean; children: React.ReactNode }) {
  return (
    <g transform={`translate(${C} ${C})`}>
      <motion.g {...loop(play, { rotate: back ? -360 : 360 }, { rotate: 0 }, { duration, ease: "linear" })}>
        <circle r={r} fill="none" />
        {children}
      </motion.g>
    </g>
  );
}

const Badge = ({ x, y, icon, on }: { x: number; y: number; icon: string; on: boolean }) => (
  <g>
    <circle cx={x} cy={y} r="18" fill={on ? BR : "#0b2d37"} stroke={on ? "#fff" : CY} strokeWidth={on ? 2 : 1} />
    <Icon name={icon} x={x} y={y} s={21} color="#fff" />
  </g>
);

/**
 * Four different kinds of boundary around one locked core: a guarded gate, fifteen policy plates,
 * a hexagonal perimeter and an orbit of approved models. `active` 4 is the trace through all of them.
 */
export function Boundaries({ active, play }: { active: number; play: boolean }) {
  const all = active === 4;
  const lit = (i: number) => all || active === i;
  const tone = (i: number) => (lit(i) ? CY : OFF);
  const stop = R[Math.min(active, 3)];
  const heading = 62; // the way the held action tries to leave

  return (
    <svg aria-hidden viewBox="0 0 520 520" className="mx-auto h-auto w-full max-w-[560px]">
      <defs>
        <radialGradient id="pr-vault"><stop offset="0" stopColor={BR} stopOpacity="0.45" /><stop offset="0.5" stopColor={BR} stopOpacity="0.1" /><stop offset="1" stopColor={BR} stopOpacity="0" /></radialGradient>
        <linearGradient id="pr-sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={CY} stopOpacity="0" /><stop offset="1" stopColor={CY} stopOpacity="0.3" /></linearGradient>
        <linearGradient id="pr-gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6fbff" /><stop offset="0.45" stopColor="#35bcd8" /><stop offset="1" stopColor="#07303c" /></linearGradient>
      </defs>
      <circle cx={C} cy={C} r="250" fill="url(#pr-vault)" />

      {/* a slow radar sweep over everything */}
      {play && (
        <Spin r={226} play={play} duration={9}>
          <path d={`M0 0L${at(226, -42).join(" ")}A226 226 0 0 1 ${at(226, 0).join(" ")}Z`} fill="url(#pr-sweep)" />
        </Spin>
      )}

      {/* 1. human: a segmented gate with four guarded posts */}
      {[0, 90, 180, 270].map((deg, k) => (
        <g key={deg} transform={`translate(${C} ${C})`}>
          <motion.path d={arc(R[0], deg + 7, deg + 83)} fill="none" stroke={tone(0)} strokeWidth={lit(0) ? 9 : 4} strokeLinecap="round"
            {...loop(play && lit(0), { opacity: [0.55, 1, 0.55] }, { opacity: 1 }, { duration: 2, delay: k * 0.25 })} />
          <path d={arc(R[0] + 11, deg + 14, deg + 76)} fill="none" stroke={tone(0)} strokeOpacity="0.45" strokeDasharray="2 7" />
          <Badge x={at(R[0], deg)[0]} y={at(R[0], deg)[1]} icon="human" on={lit(0)} />
        </g>
      ))}

      {/* 2. policy: fifteen plates, one for each baseline policy, checked in turn */}
      <Spin r={200} play={play} duration={80}>
        {Array.from({ length: 15 }, (_, k) => (
          <g key={k}>
            <path d={arc(R[1], k * 24 + 2, k * 24 + 20)} fill="none" stroke={lit(1) ? "#17829c" : "#1d4b59"} strokeWidth="15" />
            {play && lit(1) && <motion.path d={arc(R[1], k * 24 + 2, k * 24 + 20)} fill="none" stroke={PALE} strokeWidth="15" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 0.7, delay: k * 0.16, repeat: Infinity, repeatDelay: 1.7 }} />}
            <text transform={`rotate(${k * 24 + 11}) translate(0 ${-R[1] + 3.5})`} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={lit(1) ? "#fff" : "#8fb8c2"} fontFamily="var(--font-sans)">{String(k + 1).padStart(3, "0")}</text>
          </g>
        ))}
      </Spin>

      {/* 3. identity: a hexagonal perimeter with a checkpoint on every corner */}
      <Spin r={170} play={play} duration={60} back>
        <polygon points={hex(R[2])} fill={lit(2) ? "rgb(0 180 216 / 0.08)" : "none"} stroke={tone(2)} strokeWidth={lit(2) ? 5 : 2} strokeLinejoin="round" />
        <polygon points={hex(R[2] - 10)} fill="none" stroke={tone(2)} strokeOpacity="0.5" strokeDasharray="3 8" />
        {Array.from({ length: 6 }, (_, k) => {
          const [x, y] = at(R[2], k * 60);
          return <Badge key={k} x={x} y={y} icon={k % 2 ? "key" : "identity"} on={lit(2)} />;
        })}
      </Spin>

      {/* 4. models: only the approved ones are in orbit */}
      <circle cx={C} cy={C} r={R[3]} fill="none" stroke={tone(3)} strokeWidth={lit(3) ? 3 : 1.5} />
      <Spin r={128} play={play} duration={34}>
        {[0, 90, 180, 270].map((deg) => {
          const [x, y] = at(R[3], deg + 45);
          return <Badge key={deg} x={x} y={y} icon="model" on={lit(3)} />;
        })}
      </Spin>

      {/* the trace: from the core, through every layer, to its evidence */}
      {[24, 144, 264].map((deg, k) => {
        const [x, y] = at(R[0] - 6, deg);
        const d = `M${C} ${C}L${C + x} ${C + y}`;
        return (
          <g key={deg} opacity={all ? 1 : 0} style={{ transition: "opacity .35s ease" }}>
            <path d={d} stroke={SAFE} strokeOpacity="0.5" strokeWidth="2" />
            <motion.path d={d} stroke="#fff" strokeWidth="3.5" strokeLinecap="round" pathLength={1} strokeDasharray="0.1 1" {...loop(play, { strokeDashoffset: [0.1, -1] }, { strokeDashoffset: -0.5 }, { duration: 1.6, delay: k * 0.4, ease: "linear" })} />
            {R.slice(1).map((r) => <circle key={r} cx={C + at(r, deg)[0]} cy={C + at(r, deg)[1]} r="4.5" fill={SAFE} />)}
            <circle cx={C + x} cy={C + y} r="17" fill="#063b2c" stroke={SAFE} strokeWidth="2" />
            <Icon name={["docs", "trace", "audit"][k]} x={C + x} y={C + y} s={19} color="#fff" />
          </g>
        );
      })}

      {/* the core: a cut crystal holding a lock */}
      <circle cx={C} cy={C} r="68" fill="#07232c" stroke={CY} strokeOpacity="0.5" />
      <Spin r={68} play={play} duration={18}>
        <circle r="60" fill="none" stroke={PALE} strokeOpacity="0.6" strokeWidth="2" strokeDasharray="46 17" />
      </Spin>
      <motion.g style={originCenter} {...loop(play, { scale: [1, 1.07, 1] }, { scale: 1 }, { duration: 3 })}>
        <path d={`M${C} ${C - 52}L${C + 45} ${C - 26}V${C + 26}L${C} ${C + 52}L${C - 45} ${C + 26}V${C - 26}Z`} fill="url(#pr-gem)" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <path d={`M${C} ${C - 52}L${C + 24} ${C - 14}L${C + 45} ${C - 26}M${C + 24} ${C - 14}L${C + 24} ${C + 18}L${C + 45} ${C + 26}M${C + 24} ${C + 18}L${C} ${C + 52}L${C - 24} ${C + 18}L${C - 45} ${C + 26}M${C - 24} ${C + 18}V${C - 14}L${C - 45} ${C - 26}M${C - 24} ${C - 14}L${C} ${C - 52}M${C - 24} ${C - 14}H${C + 24}M${C - 24} ${C + 18}H${C + 24}`} fill="none" stroke="#fff" strokeOpacity="0.35" />
        <rect x={C - 24} y={C - 14} width="48" height="32" rx="6" fill="#06222b" />
        <Icon name="lock" x={C} y={C + 2} s={28} color="#fff" />
      </motion.g>

      {/* an action leaves the core and is stopped at the boundary being described */}
      {!all && (
        <g key={active}>
          <motion.circle r="9" fill={AMBER} stroke="#fff" strokeWidth="2"
            initial={{ cx: C + at(70, heading)[0], cy: C + at(70, heading)[1] }}
            animate={play ? { cx: [C + at(70, heading)[0], C + at(stop - 11, heading)[0]], cy: [C + at(70, heading)[1], C + at(stop - 11, heading)[1]] } : { cx: C + at(stop - 11, heading)[0], cy: C + at(stop - 11, heading)[1] }}
            transition={{ duration: 1.1, ease: EASE }} />
          {play && <motion.circle cx={C + at(stop - 4, heading)[0]} cy={C + at(stop - 4, heading)[1]} r="12" fill="none" stroke={AMBER} strokeWidth="3" style={originCenter}
            initial={{ opacity: 0 }} animate={{ scale: [0.4, 2.4], opacity: [0.9, 0] }} transition={{ duration: 1, delay: 0.8, repeat: Infinity, repeatDelay: 0.5 }} />}
        </g>
      )}

      {active === 3 && ["Azure OpenAI", "OpenAI", "OpenRouter", "Ollama"].map((name, k) => {
        const [x, y] = [[70, 22], [450, 22], [450, 506], [70, 506]][k];
        return <Word key={name} x={x} y={y} size={13.5} color={PALE}>{name}</Word>;
      })}
      {active === 1 && <Word x={C} y={512} size={13} color={PALE}>POL-AZ-001 through POL-AZ-015</Word>}
    </svg>
  );
}
