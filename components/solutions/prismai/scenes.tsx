"use client";

import { motion } from "framer-motion";
import { AMBER, BR, CY, EASE, Flow, INK, LINE, PALE, loop, originCenter, originBottom, originLeft } from "../kit";
import { Icon, In, Lines, Tick, Word } from "../soothmarket/art";
import { Node, PANEL, RED, SAFE } from "./art";

type SceneProps = { play: boolean; instant: boolean };
const draw = (instant: boolean, delay = 0, duration = 0.8) => ({
  initial: { pathLength: 0 }, animate: { pathLength: 1 },
  transition: instant ? { duration: 0 } : { duration, delay, ease: EASE },
});
const SPIN = (x: number, y: number) => ({ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" as const });

/** Turns its children around (x, y): an unseen circle keeps the pivot at the middle of the box. */
function Pivot({ x, y, r, play, angles, rest, duration }: { x: number; y: number; r: number; play: boolean; angles: number[]; rest: number; duration: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g {...loop(play, { rotate: angles }, { rotate: rest }, { duration, ease: "linear" })}>
        <circle r={r} fill="none" />
        <line y2={-r} stroke={r > 60 ? SAFE : "#fff"} strokeWidth={r > 60 ? 2 : 4} strokeLinecap="round" />
      </motion.g>
    </g>
  );
}

/* ============================================== why: four drawings (420 x 220) */

export function WhyArt({ name, play }: { name: string; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 420 220" className="h-auto w-full">
      {name === "triage" && (
        <g>
          {Array.from({ length: 30 }, (_, i) => {
            const x = 18 + (i % 5) * 24 + (i % 3) * 4, y = 22 + Math.floor(i / 5) * 33 + (i % 2) * 7;
            return <motion.circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 7 : 4.5} fill={i % 7 === 0 ? RED : "#9fc3cd"}
              {...loop(play, { opacity: [0.25, 1, 0.25] }, { opacity: 0.8 }, { duration: 1.6 + (i % 4) * 0.4, delay: (i % 9) * 0.18 })} />;
          })}
          {[36, 110, 184].map((y, i) => <Flow key={y} d={`M148 ${y}C200 ${y} 196 110 236 110`} play={play} color={BR} delay={i * 0.2} dur={1.2} />)}
          <circle cx="266" cy="110" r="34" fill={INK} />
          <Icon name="filter" x={266} y={112} s={34} color="#fff" />
          <Flow d="M300 110H330" play={play} color={BR} dur={0.8} />
          <rect x="330" y="46" width="78" height="128" rx="16" fill="#fff" stroke={BR} strokeWidth="2" />
          {["trace", "eye", "target"].map((icon, i) => <Icon key={icon} name={icon} x={369} y={74 + i * 36} s={26} color={INK} />)}
        </g>
      )}
      {name === "shift" && (
        <g>
          <rect x="12" y="52" width="104" height="116" rx="14" fill="#fff" stroke={LINE} />
          <Icon name="code" x={64} y={84} s={34} />
          <Lines x={30} y={112} widths={[68, 52, 60]} />
          <Word x={64} y={192} size={12}>Terraform / Bicep</Word>
          <Flow d="M116 110H178" play={play} color={AMBER} dur={1} />
          <motion.g {...loop(play, { opacity: [0.65, 1, 0.65] }, { opacity: 1 }, { duration: 1.8 })}>
            <path d="M210 36l34 14v52c0 40-16 66-34 78-18-12-34-38-34-78V50z" fill={INK} stroke={BR} strokeWidth="2.5" />
            <Icon name="cross" x={210} y={104} s={36} color={RED} />
          </motion.g>
          <motion.path d="M244 110C272 110 272 110 300 110" fill="none" stroke={SAFE} strokeWidth="3" {...loop(play, { pathLength: [0, 1, 1] }, { pathLength: 1 }, { duration: 2.4 })} />
          <rect x="302" y="52" width="106" height="116" rx="14" fill="#eafaf3" stroke={SAFE} strokeWidth="2" />
          <Icon name="shield" x={355} y={94} s={42} color="#0e7a5b" />
          <Lines x={320} y={128} widths={[70, 50]} color="#9fdcc3" />
          <Word x={355} y={192} size={12}>safer alternative</Word>
        </g>
      )}
      {name === "human" && (
        <g>
          <circle cx="78" cy="100" r="46" fill={INK} />
          <Icon name="agent" x={78} y={100} s={50} color="#fff" />
          <Word x={78} y={176} size={12}>AI investigates</Word>
          <Flow d="M126 100H172" play={play} color={BR} dur={1} />
          <rect x="172" y="20" width="236" height="180" rx="18" fill="#fff" stroke={LINE} />
          <Icon name="human" x={206} y={52} s={34} />
          <Word x={232} y={58} anchor="start" size={13}>SOC analyst</Word>
          <path d="M250 112a40 40 0 0180 0" fill="none" stroke={LINE} strokeWidth="9" strokeLinecap="round" />
          <motion.path d="M250 112a40 40 0 0180 0" fill="none" stroke={AMBER} strokeWidth="9" strokeLinecap="round" {...loop(play, { pathLength: [0.1, 0.8, 0.8] }, { pathLength: 0.8 }, { duration: 2.8 })} />
          <Word x={290} y={130} size={11} color="#4c6772">risk score</Word>
          {["Approve", "Reject", "Review"].map((label, i) => (
            <motion.g key={label} style={originCenter} {...loop(play, { scale: [1, 1.09, 1, 1] }, { scale: 1 }, { duration: 3.6, delay: i * 1.2, times: [0, 0.1, 0.2, 1] })}>
              <rect x={186 + i * 72} y="142" width="66" height="38" rx="10" fill={["#0e7a5b", "#c0392b", INK][i]} />
              <Word x={219 + i * 72} y={166} size={12.5} color="#fff">{label}</Word>
            </motion.g>
          ))}
        </g>
      )}
      {name === "unified" && (
        <g>
          <circle cx="210" cy="110" r="84" fill="none" stroke={BR} strokeOpacity="0.4" strokeDasharray="4 8" className={play ? "animate-dash" : undefined} />
          {[["deploy", 58, 40], ["scope", 362, 40], ["tray", 58, 180], ["identity", 362, 180]].map(([icon, x, y], i) => (
            <g key={icon as string}>
              <Flow d={`M${x} ${y}C${x} 110 150 110 ${(x as number) < 210 ? 164 : 256} 110`} play={play} color={BR} delay={i * 0.3} />
              <circle cx={x as number} cy={y as number} r="27" fill="#fff" stroke={BR} strokeWidth="2" />
              <Icon name={icon as string} x={x as number} y={y as number} s={28} />
            </g>
          ))}
          <rect x="158" y="62" width="104" height="96" rx="20" fill={INK} />
          {[34, 52, 28, 62, 44].map((h, i) => <motion.rect key={i} x={174 + i * 15} y={132 - h} width="10" height={h} rx="3" fill={i === 3 ? CY : "#3f93a8"} style={originBottom} {...loop(play, { scaleY: [0.55, 1, 0.55] }, { scaleY: 1 }, { duration: 2.4, delay: i * 0.2 })} />)}
          <Word x={210} y={150} size={11} color={PALE}>Admin</Word>
        </g>
      )}
    </svg>
  );
}

/* =============================================== how it works (560 x 440) */

function Ingest({ instant, play }: SceneProps) {
  const rows = ["Azure Activity Logs", "Event Hub", "Cosmos DB", "SQL telemetry", "SIEM/EDR signals"];
  return (
    <g>
      {rows.map((r, i) => (
        <g key={r}>
          <Flow d={`M236 ${52 + i * 58}C320 ${52 + i * 58} 300 168 372 168`} play={play} color={BR} delay={i * 0.25} />
          <In i={i} x={-16} y={0} instant={instant}>
            <rect x="26" y={28 + i * 58} width="210" height="48" rx="12" fill="#fff" stroke={LINE} />
            <Icon name={["tray", "flow", "scope", "table", "eye"][i]} x={52} y={52 + i * 58} s={24} />
            <Word x={74} y={57 + i * 58} anchor="start">{r}</Word>
          </In>
        </g>
      ))}
      <circle cx="450" cy="168" r="78" fill={INK} />
      <motion.circle cx="450" cy="168" r="96" fill="none" stroke={BR} strokeWidth="2.5" strokeDasharray="40 18" style={SPIN(450, 168)} {...loop(play, { rotate: 360 }, { rotate: 0 }, { duration: 18, ease: "linear" })} />
      <Icon name="tray" x={450} y={168} s={72} color="#fff" />
      <In i={7} instant={instant}>
        <rect x="26" y="336" width="508" height="78" rx="16" fill="#fff6e0" stroke={AMBER} strokeWidth="2" />
        <Icon name="code" x={64} y={375} s={36} color="#8a5a00" />
        <Word x={94} y={370} anchor="start" size={15}>Terraform / Bicep</Word>
        <Word x={94} y={392} anchor="start" size={13} color="#6b5320">before deployment</Word>
      </In>
      <motion.path d="M450 336V268" fill="none" stroke={AMBER} strokeWidth="4" {...draw(instant, 1)} />
    </g>
  );
}

function Evaluate({ instant, play }: SceneProps) {
  return (
    <g>
      <Word x={30} y={44} anchor="start" size={15}>Enterprise Security Policies</Word>
      {Array.from({ length: 15 }, (_, i) => {
        const x = 30 + (i % 5) * 102, y = 62 + Math.floor(i / 5) * 56, hit = i === 3 || i === 11;
        return (
          <In key={i} i={i * 0.5} instant={instant}>
            <rect x={x} y={y} width="92" height="46" rx="10" fill={hit ? INK : "#fff"} stroke={hit ? INK : LINE} />
            <Word x={x + 46} y={y + 28} size={11} color={hit ? "#fff" : INK}>{`POL-AZ-0${String(i + 1).padStart(2, "0")}`}</Word>
          </In>
        );
      })}
      <motion.rect x="26" y="58" width="100" height="54" rx="12" fill="none" stroke={BR} strokeWidth="3"
        {...loop(play, { x: [0, 102, 204, 306, 408, 0], y: [0, 56, 0, 112, 56, 0] }, { x: 306, y: 0 }, { duration: 7.5, ease: "easeInOut" })} />
      {[["target", "MITRE ATT&CK"], ["identity", "identity"], ["scope", "asset baselines"]].map(([icon, label], i) => (
        <g key={label}>
          <motion.path d={`M${106 + i * 174} 316C${106 + i * 174} 276 280 276 280 232`} fill="none" stroke={BR} strokeWidth="3" {...draw(instant, 0.7 + i * 0.2)} />
          <In i={9 + i} instant={instant}><Node x={30 + i * 174} y={316} w={152} h={92} icon={icon} label={label} /></In>
        </g>
      ))}
    </g>
  );
}

function Investigate({ instant, play }: SceneProps) {
  const nodes = [[90, 90, "docs"], [90, 240, "eye"], [240, 165, "agent"], [390, 90, "gauge"], [390, 240, "build"]] as const;
  const edges = ["M90 90L240 165", "M90 240L240 165", "M240 165L390 90", "M240 165L390 240", "M390 90V240"];
  return (
    <g>
      <Word x={30} y={36} anchor="start" size={15}>LangGraph / AvantiQ Core</Word>
      {edges.map((d, i) => <g key={d}><motion.path d={d} stroke={LINE} strokeWidth="3" fill="none" {...draw(instant, i * 0.2)} /><Flow d={d} play={play} color={BR} delay={i * 0.3} /></g>)}
      {nodes.map(([x, y, icon], i) => (
        <In key={icon} i={i * 2} instant={instant}>
          <circle cx={x} cy={y} r={i === 2 ? 52 : 36} fill={INK} stroke={CY} strokeOpacity="0.5" strokeWidth="2" />
          <Icon name={icon} x={x} y={y} s={i === 2 ? 56 : 36} color="#fff" />
        </In>
      ))}
      {/* blast radius spreading from the affected asset */}
      {[0, 1, 2].map((i) => <motion.circle key={i} cx="480" cy="165" r="24" fill="none" stroke={RED} strokeWidth="2" style={originCenter} {...loop(play, { scale: [0.6, 2.6], opacity: [0.9, 0] }, { scale: 1 + i * 0.5, opacity: 0.35 }, { duration: 2.4, delay: i * 0.8, ease: "easeOut" })} />)}
      <circle cx="480" cy="165" r="13" fill={RED} />
      <Word x={480} y={250} size={12.5}>blast radius</Word>
      <In i={9} instant={instant}>
        <rect x="30" y="314" width="240" height="100" rx="16" fill="#fff" stroke={LINE} />
        <Word x={50} y={346} anchor="start">attack paths</Word>
        <motion.path d="M50 384L100 366L148 392L196 362L246 378" fill="none" stroke={RED} strokeWidth="3.5" strokeLinejoin="round" {...draw(instant, 1.1, 1.2)} />
      </In>
      <In i={11} instant={instant}>
        <rect x="290" y="314" width="240" height="100" rx="16" fill="#fff" stroke={LINE} />
        <Word x={310} y={346} anchor="start">dynamic risk score</Word>
        <rect x="310" y="368" width="200" height="14" rx="7" fill="#eef5f7" />
        <motion.rect x="310" y="368" width="166" height="14" rx="7" fill={AMBER} style={originLeft} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={instant ? { duration: 0 } : { duration: 1.2, delay: 1.2, ease: EASE }} />
      </In>
    </g>
  );
}

function Approve({ instant, play }: SceneProps) {
  return (
    <g>
      <rect x="26" y="40" width="190" height="360" rx="18" fill="#eef5f7" />
      <Lines x={48} y={70} widths={[146, 110, 130]} gap={18} />
      {[0, 1, 2].map((i) => <rect key={i} x="48" y={140 + i * 80} width="146" height="64" rx="12" fill="#fff" stroke={i === 0 ? RED : LINE} />)}
      <Icon name="shield" x={121} y={172} s={34} color="#c0392b" />
      <motion.g initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={instant ? { duration: 0 } : { duration: 0.5, ease: [0.32, 0.72, 0, 1] }}>
        <rect x="236" y="22" width="300" height="396" rx="22" fill="#fff" stroke={BR} strokeWidth="2.5" />
        <Word x={262} y={60} anchor="start" size={16}>SOC Human Approval</Word>
        <path d="M236 80h300" stroke={LINE} />
        <circle cx="386" cy="142" r="40" fill={INK} />
        <Icon name="human" x={386} y={142} s={46} color="#fff" />
        <Lines x={282} y={202} widths={[208, 208, 150]} gap={16} color="#b9d7df" h={7} />
        {["Approve", "Reject", "Review"].map((label, i) => (
          <g key={label}>
            <rect x="262" y={264 + i * 48} width="248" height="40" rx="11" fill={["#0e7a5b", "#c0392b", INK][i]} />
            <Word x={386} y={289 + i * 48} color="#fff" size={14}>{label}</Word>
          </g>
        ))}
      </motion.g>
      <Tick x={488} y={284} delay={1.2} instant={instant} />
      <motion.circle cx="386" cy="284" r="18" fill="none" stroke="#fff" strokeWidth="2.5" style={originCenter} {...loop(play, { scale: [0.4, 2], opacity: [0.9, 0] }, { opacity: 0 }, { duration: 2, delay: 1 })} />
    </g>
  );
}

function Observe({ instant, play }: SceneProps) {
  const spans = [[30, 420], [64, 150], [190, 180], [230, 110], [350, 100], [390, 120]];
  return (
    <g>
      <In instant={instant}>
        <rect x="26" y="26" width="508" height="214" rx="18" fill={PANEL} />
        <Word x={50} y={58} anchor="start" size={15} color="#fff">Langfuse Cloud</Word>
        {spans.map(([x, w], i) => (
          <motion.rect key={i} x={x + 20} y={78 + i * 25} width={w} height="15" rx="5" fill={i === 0 ? CY : i === 4 ? AMBER : BR} fillOpacity={i === 0 ? 1 : 0.8} style={originLeft}
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={instant ? { duration: 0 } : { duration: 0.5, delay: 0.2 + i * 0.18, ease: EASE }} />
        ))}
        <motion.line x1="50" x2="50" y1="72" y2="228" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" {...loop(play, { x: [0, 460] }, { x: 460 }, { duration: 3.4, ease: "linear" })} />
      </In>
      <In i={6} instant={instant}>
        <rect x="26" y="260" width="244" height="154" rx="18" fill="#fff" stroke={LINE} />
        <Word x={48} y={292} anchor="start">audit trails</Word>
        {[0, 1, 2].map((i) => <g key={i}><Icon name="lock" x={58} y={322 + i * 32} s={20} /><rect x="78" y={317 + i * 32} width={[160, 128, 148][i]} height="9" rx="4.5" fill="#b9d7df" /></g>)}
      </In>
      <In i={9} instant={instant}>
        <rect x="290" y="260" width="244" height="154" rx="18" fill="#fff" stroke={LINE} />
        <Word x={312} y={292} anchor="start">PrismAI Admin</Word>
        <motion.path d="M312 380L348 358L380 368L416 328L450 346L512 312" fill="none" stroke={BR} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" {...draw(instant, 1, 1.4)} />
        <Word x={312} y={402} anchor="start" size={11.5} color="#4c6772">health and cost</Word>
      </In>
    </g>
  );
}

export const HOW_SCENES = [Ingest, Evaluate, Investigate, Approve, Observe];

/* ============================================== build (560 x 440), one per item */

export function BuildScene({ index, play, instant }: SceneProps & { index: number }) {
  if (index === 0) return (
    <g>
      <In instant={instant}>
        <rect x="24" y="80" width="190" height="280" rx="18" fill="#fff" stroke={LINE} />
        <Word x={44} y={114} anchor="start">web form or CLI</Word>
        {[0, 1, 2].map((i) => <rect key={i} x="44" y={134 + i * 46} width="150" height="32" rx="8" fill="#f3f9fa" stroke={LINE} />)}
        <rect x="44" y="296" width="150" height="40" rx="10" fill={INK} />
        <Icon name="bolt" x={119} y={316} s={24} color="#fff" />
      </In>
      <Flow d="M214 220H268" play={play} color={BR} dur={0.9} />
      {["FastAPI", "LangGraph", "Docker", "CI/CD", "Admin client", "observability"].map((label, i) => (
        <In key={label} i={3 + i} x={26} y={0} instant={instant}>
          <rect x={268 + (i % 2) * 8} y={34 + i * 64} width="260" height="52" rx="13" fill={i % 2 ? "#0f5568" : "#0a3342"} />
          <Icon name={["code", "flow", "build", "swap", "teams", "eye"][i]} x={300 + (i % 2) * 8} y={60 + i * 64} s={26} color={CY} />
          <Word x={326 + (i % 2) * 8} y={65 + i * 64} anchor="start" color="#fff" size={14}>{label}</Word>
        </In>
      ))}
    </g>
  );
  if (index === 1) return (
    <g>
      {[["agent", "Agents"], ["tool", "tools"], ["docs", "security policies"], ["prompt", "prompts"], ["flow", "workflows"]].map(([icon, label], i) => {
        const [x, y] = [[40, 240], [210, 240], [380, 240], [125, 110], [295, 110]][i];
        return (
          <motion.g key={label} initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} transition={instant ? { duration: 0 } : { type: "spring", duration: 0.7, bounce: 0.25, delay: i * 0.18 }}>
            <rect x={x} y={y} width="140" height="116" rx="16" fill={INK} stroke={CY} strokeOpacity="0.5" />
            <rect x={x + 20} y={y - 10} width="32" height="14" rx="5" fill={BR} />
            <rect x={x + 88} y={y - 10} width="32" height="14" rx="5" fill={BR} />
            <Icon name={icon} x={x + 70} y={y + 48} s={40} color="#fff" />
            <Word x={x + 70} y={y + 96} color="#fff">{label}</Word>
          </motion.g>
        );
      })}
      <rect x="24" y="374" width="512" height="14" rx="7" fill={LINE} />
      <Word x={280} y={420} size={14}>explicit, testable code</Word>
    </g>
  );
  if (index === 2) return (
    <g>
      <circle cx="280" cy="220" r="76" fill={INK} />
      <Icon name="tool" x={280} y={208} s={52} color="#fff" />
      <Word x={280} y={260} color={PALE}>Shared Tools</Word>
      <circle cx="280" cy="220" r="160" fill="none" stroke={BR} strokeOpacity="0.35" strokeDasharray="5 9" className={play ? "animate-dash" : undefined} />
      {["search", "shield", "lock", "mail", "scope", "identity"].map((icon, i) => {
        const a = (i / 6) * Math.PI * 2, x = Math.round(280 + Math.cos(a) * 160), y = Math.round(220 + Math.sin(a) * 160);
        return (
          <g key={icon}>
            <Flow d={`M280 220L${x} ${y}`} play={play} color={BR} delay={i * 0.25} />
            <In i={i} instant={instant}>
              <circle cx={x} cy={y} r="34" fill="#fff" stroke={BR} strokeWidth="2" />
              <Icon name={icon === "search" ? "eye" : icon} x={x} y={y} s={32} />
            </In>
          </g>
        );
      })}
      <circle cx="280" cy="220" r="76" fill={INK} />
      <Icon name="tool" x={280} y={208} s={52} color="#fff" />
      <Word x={280} y={260} color={PALE}>Shared Tools</Word>
    </g>
  );
  return (
    <g>
      <In instant={instant}>
        <rect x="24" y="120" width="220" height="200" rx="18" fill="#fff" stroke={LINE} />
        <Word x={134} y={156} size={12.5}>usecase-manifest.yaml</Word>
        <Lines x={48} y={182} widths={[150, 110, 168, 96, 134]} gap={22} color="#b9d7df" h={7} />
      </In>
      <Flow d="M244 220H356" play={play} color={BR} dur={1.1} />
      <circle cx="300" cy="220" r="28" fill="#0e7a5b" />
      <Icon name="lock" x={300} y={220} s={28} color="#fff" />
      <Word x={300} y={276} size={12}>secret scanning</Word>
      <In i={5} instant={instant}>
        <rect x="356" y="120" width="180" height="200" rx="18" fill={INK} />
        <Icon name="build" x={446} y={200} s={76} color="#fff" />
        <Word x={446} y={292} color={PALE}>core platform</Word>
      </In>
      <Tick x={522} y={134} r={16} delay={1.2} instant={instant} />
    </g>
  );
}

/* ============================================== operate: the control plane */

export function Dashboard({ play, instant }: SceneProps) {
  const card = (x: number, y: number, w: number, h: number) => <rect x={x} y={y} width={w} height={h} rx="14" fill="#0b2d37" stroke="#2c6c7c" />;
  const pts = (r: number) => Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; return `${(480 + Math.cos(a) * r).toFixed(1)},${(262 + Math.sin(a) * r).toFixed(1)}`; }).join(" ");
  const shape = "480,214 517,241 505,277 480,300 444,283 452,246";
  return (
    <svg aria-hidden viewBox="0 0 620 440" className="h-auto w-full">
      <rect width="620" height="440" rx="20" fill="#061f26" />
      <Word x={22} y={36} anchor="start" size={15} color="#fff">PrismAI Admin Dashboard</Word>
      {["#ff6b6b", AMBER, SAFE].map((c, i) => <circle key={c} cx={552 + i * 22} cy="30" r="6" fill={c} />)}
      {["active use cases", "workflow runs", "readiness health", "token usage", "model cost"].map((label, i) => (
        <g key={label}>
          {card(18 + i * 118, 54, 110, 78)}
          <Word x={73 + i * 118} y={76} size={10.5} color={PALE}>{label}</Word>
          {i === 2 ? <Word x={73 + i * 118} y={114} size={24} color={SAFE}>3/3</Word> : (
            <motion.path d={["M34 114l16-10 14 6 18-18 20 8", "M152 118l14-6 16 2 14-20 22-4", "", "M388 112l18 4 14-14 16 6 20-16", "M506 118l20-4 14-12 16 2 18-14"][i]} fill="none" stroke={CY} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...draw(instant, 0.2 + i * 0.12, 1)} />
          )}
        </g>
      ))}
      {card(18, 144, 342, 140)}
      <Word x={34} y={168} anchor="start" size={11} color={PALE}>30-day event/change volume</Word>
      {Array.from({ length: 30 }, (_, i) => {
        const h = 20 + ((i * 37) % 71);
        return <motion.rect key={i} x={34 + i * 10.4} y={270 - h} width="7" height={h} rx="2" fill={i % 9 === 4 ? AMBER : BR} style={originBottom} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={instant ? { duration: 0 } : { duration: 0.5, delay: 0.4 + i * 0.025, ease: EASE }} />;
      })}
      {card(370, 144, 232, 280)}
      <Word x={386} y={168} anchor="start" size={11} color={PALE}>MITRE ATT&amp;CK radar</Word>
      {[70, 48, 26].map((r) => <polygon key={r} points={pts(r)} fill="none" stroke="#2c6c7c" />)}
      <motion.polygon points={shape} fill={BR} fillOpacity="0.3" stroke={CY} strokeWidth="2" style={SPIN(480, 262)} initial={{ scale: 0.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={instant ? { duration: 0 } : { duration: 0.9, delay: 0.7, ease: EASE }} />
      <Pivot x={480} y={262} r={70} play={play} angles={[0, 360]} rest={40} duration={5} />
      <Word x={386} y={364} anchor="start" size={11} color={PALE}>top policy hits</Word>
      {[190, 140, 96].map((w, i) => <motion.rect key={w} x="386" y={376 + i * 14} width={w} height="8" rx="4" fill={i ? BR : RED} style={originLeft} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={instant ? { duration: 0 } : { duration: 0.6, delay: 1 + i * 0.15 }} />)}
      {card(18, 296, 166, 128)}
      <Word x={34} y={320} anchor="start" size={11} color={PALE}>risk speedometers</Word>
      <path d="M46 398a55 55 0 01110 0" fill="none" stroke={SAFE} strokeWidth="12" />
      <path d="M73 350a55 55 0 0156 0" fill="none" stroke={AMBER} strokeWidth="12" />
      <path d="M129 350a55 55 0 0127 48" fill="none" stroke={RED} strokeWidth="12" />
      <Pivot x={101} y={398} r={42} play={play} angles={[-60, 45, -10, 60, -60]} rest={30} duration={8} />
      <circle cx="101" cy="398" r="7" fill="#fff" />
      {card(194, 296, 166, 128)}
      <Word x={210} y={320} anchor="start" size={11} color={PALE}>disposition</Word>
      <circle cx="277" cy="372" r="36" fill="none" stroke="#2c6c7c" strokeWidth="15" />
      <g transform="rotate(-90 277 372)">
        <motion.circle cx="277" cy="372" r="36" fill="none" stroke={CY} strokeWidth="15" initial={{ pathLength: 0 }} animate={{ pathLength: 0.64 }} transition={instant ? { duration: 0 } : { duration: 1.2, delay: 0.8, ease: EASE }} />
      </g>
    </svg>
  );
}

/* ============================================== enablement (360 x 210) */

export function SessionArt({ name, instant }: { name: string; instant: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 360 210" className="h-auto w-full">
      {name === "ops" && [["gauge", "Admin"], ["swap", "Reactive / Proactive"], ["docs", "Policy"], ["human", "Approval"], ["trace", "Langfuse"]].map(([icon, label], i) => (
        <In key={label} i={i} instant={instant}>
          <rect x="30" y={10 + i * 39} width="300" height="33" rx="10" fill={i % 2 ? "#0f5568" : "#0a3342"} />
          <Icon name={icon} x={54} y={26 + i * 39} s={20} color={CY} />
          <Word x={76} y={31 + i * 39} anchor="start" size={13} color="#fff">{label}</Word>
        </In>
      ))}
      {name === "agents" && (
        <g>
          <motion.path d="M60 105H300" stroke={BR} strokeWidth="4" fill="none" {...draw(instant, 0.2, 1.4)} />
          {[["template", "Initializr"], ["target", "policies"], ["plug", "collectors"], ["check", "testing"], ["deploy", "AKS CI/CD"]].map(([icon, label], i) => (
            <In key={label} i={i * 2} instant={instant}>
              <circle cx={40 + i * 70} cy="105" r="28" fill={INK} stroke="#fff" strokeWidth="3" />
              <Icon name={icon} x={40 + i * 70} y={105} s={28} color="#fff" />
              <Word x={40 + i * 70} y={i % 2 ? 160 : 60} size={11.5}>{label}</Word>
            </In>
          ))}
        </g>
      )}
      {name === "lab" && (
        <g>
          <rect x="30" y="12" width="300" height="186" rx="16" fill="#fff" stroke={LINE} />
          {["use case", "telemetry", "detections", "traces", "readiness"].map((label, i) => (
            <g key={label}>
              <Tick x={58} y={40 + i * 33} r={11} delay={0.4 + i * 0.35} instant={instant} />
              <Word x={80} y={45 + i * 33} anchor="start" size={13}>{label}</Word>
              <rect x="184" y={36 + i * 33} width={[120, 96, 132, 84, 110][i]} height="8" rx="4" fill={LINE} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
