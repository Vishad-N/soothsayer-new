"use client";

import { motion } from "framer-motion";
import { SOOTHCRM_PAGE } from "@/data/solutions";
import { BR, CY, EASE, Flow, INK, LINE, PALE, loop, originCenter, originLeft } from "../kit";
import { Icon, In, Lines, Tick, Word } from "../soothmarket/art";
import { GOLD, MINT, Person, Pill, ROSE, Sheet, Slab } from "./iso";

type SceneProps = { play: boolean; instant: boolean };
const draw = (instant: boolean, delay = 0, duration = 0.8) => ({
  initial: { pathLength: 0 }, animate: { pathLength: 1 },
  transition: instant ? { duration: 0 } : { duration, delay, ease: EASE },
});
const bob = (play: boolean, delay = 0, by = -8) => loop(play, { y: [0, by, 0] }, { y: 0 }, { duration: 3.4, delay });

/* ============================================== why: four drawings (440 x 240) */

export function WhyArt({ name, play }: { name: string; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 440 240" className="h-auto w-full">
      {name === "gate" && (
        <g>
          <path d="M40 176H400" stroke={LINE} strokeWidth="10" strokeLinecap="round" />
          <Person x={62} y={108} r={30} ring={ROSE} />
          <Word x={62} y={158} size={12}>owner</Word>
          <path d="M96 76l28 28M124 76l-28 28" stroke={ROSE} strokeWidth="6" strokeLinecap="round" />
          <path d="M176 176V86a44 44 0 0188 0v90" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
          <motion.circle cx="220" cy="100" r="28" fill={INK} style={originCenter} {...loop(play, { scale: [1, 1.12, 1] }, { scale: 1 }, { duration: 2 })} />
          <Icon name="shield" x={220} y={100} s={32} color="#fff" />
          <Person x={372} y={108} r={30} ring={MINT} />
          <Tick x={398} y={82} r={13} instant={!play} delay={0.6} />
          <Word x={372} y={158} size={12}>independent</Word>
          <motion.circle cy="176" r="11" fill={GOLD} stroke="#fff" strokeWidth="3" initial={{ cx: 60 }} animate={play ? { cx: [60, 190, 190, 380] } : { cx: 190 }} transition={play ? { duration: 4.5, times: [0, 0.3, 0.6, 1], repeat: Infinity } : { duration: 0 }} />
          <Word x={220} y={214} size={12}>before conversion</Word>
        </g>
      )}
      {name === "control" && (
        <g>
          {[["docs", 70, 52], ["teams", 70, 188], ["check", 370, 52], ["deploy", 370, 188]].map(([icon, x, y], i) => (
            <g key={icon as string}>
              <Flow d={`M${x} ${y}C220 ${y} 220 ${y} 220 120`} play={play} color={BR} delay={i * 0.3} />
              <circle cx={x as number} cy={y as number} r="30" fill="#fff" stroke={BR} strokeWidth="2.5" />
              <Icon name={icon as string} x={x as number} y={y as number} s={30} />
              <Word x={x as number} y={(y as number) < 120 ? 104 : 144} size={11.5}>{["Proposals", "team assignments", "closing approvals", "delivery acceptance"][i]}</Word>
            </g>
          ))}
          <motion.g {...bob(play)}>
            <Slab x={220} y={108} w={132} h={28} />
            <Word x={220} y={112} size={12.5} color="#fff">opportunity</Word>
          </motion.g>
        </g>
      )}
      {name === "ask" && (
        <g>
          <rect x="20" y="24" width="216" height="46" rx="23" fill={INK} />
          <Icon name="spark" x={46} y={47} s={24} color={CY} />
          {[0, 1].map((i) => <motion.rect key={i} x="66" y={38 + i * 12} height="6" rx="3" width={[140, 96][i]} fill={PALE} style={originLeft} {...loop(play, { scaleX: [0, 1, 1] }, { scaleX: 1 }, { duration: 3.6, delay: i * 0.4, times: [0, 0.3, 1] })} />)}
          <Flow d="M128 70C128 130 180 130 214 130" play={play} color={BR} />
          <rect x="214" y="66" width="206" height="148" rx="18" fill="#fff" stroke={BR} strokeWidth="2.5" />
          <Lines x={236} y={90} widths={[160, 124, 142]} gap={18} h={7} />
          <motion.g style={originCenter} {...loop(play, { scale: [1, 1.07, 1] }, { scale: 1 }, { duration: 1.8 })}>
            <Pill x={317} y={176} w={162} label="Confirm & Save" icon="check" fill="#0e7a5b" />
          </motion.g>
          {[0, 1, 2].map((i) => <g key={i}><ellipse cx="74" cy={196 - i * 26} rx="48" ry="13" fill={i === 2 ? "#17829c" : INK} stroke={CY} strokeOpacity="0.5" /></g>)}
          <Word x={74} y={228} size={11.5}>permitted records</Word>
        </g>
      )}
      {name === "editions" && (
        <g>
          {[[118, "International", true], [322, "US", false]].map(([cx, label, intl], i) => (
            <g key={label as string}>
              <motion.g {...bob(play, i * 0.6, -7)}>
                <Slab x={cx as number} y={112} w={168} h={44} />
                <circle cx={cx as number} cy="68" r="36" fill="#fff" stroke={BR} strokeWidth="2.5" />
                <Icon name={intl ? "globe" : "bank"} x={cx as number} y={68} s={40} />
              </motion.g>
              <Word x={cx as number} y={210} size={14}>{label as string}</Word>
              <Word x={cx as number} y={230} size={11.5} color="#4c6772">{intl ? "multi-currency · FX rates" : "USD"}</Word>
            </g>
          ))}
          <path d="M220 40V190" stroke={BR} strokeWidth="2" strokeDasharray="4 8" className={play ? "animate-dash" : undefined} />
        </g>
      )}
    </svg>
  );
}

/* =============================================== how it works (900 x 340) */

const Floor = ({ play }: { play: boolean }) => (
  <g>
    <path d="M20 300H880" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
    <path d="M20 300H880" stroke={BR} strokeWidth="2" strokeDasharray="3 14" className={play ? "animate-dash" : undefined} />
  </g>
);

function Capture({ instant, play }: SceneProps) {
  const cards = [["factory", "companies"], ["identity", "customer contacts"], ["teams", "stakeholders"], ["target", "incoming leads"]];
  return (
    <g>
      <Floor play={play} />
      {cards.map(([icon, label], i) => (
        <In key={label} i={i * 1.6} y={-34} instant={instant}>
          <motion.g {...bob(play, i * 0.35)}>
            <Slab x={140 + i * 207} y={190} w={170} h={26} />
            <rect x={85 + i * 207} y="46" width="110" height="110" rx="22" fill="#fff" stroke={BR} strokeWidth="2.5" />
            <Icon name={icon} x={140 + i * 207} y={101} s={58} />
          </motion.g>
          <Word x={140 + i * 207} y={268} size={15}>{label}</Word>
          <Flow d={`M${140 + i * 207} 278V300`} play={play} color={BR} delay={i * 0.3} dur={1.2} />
        </In>
      ))}
    </g>
  );
}

function Validate({ instant, play }: SceneProps) {
  return (
    <g>
      <Floor play={play} />
      <In instant={instant}>
        <Sheet x={80} y={150} w={104} h={126} title="lead" />
      </In>
      <motion.path d="M196 214H360" stroke={BR} strokeWidth="4" strokeDasharray="8 10" fill="none" {...draw(instant, 0.3)} />
      <In i={4} instant={instant}>
        <path d="M376 300V132a74 74 0 01148 0v168" fill="none" stroke={INK} strokeWidth="18" strokeLinecap="round" />
        <motion.path d="M392 292V136a58 58 0 01116 0v156Z" fill={BR} {...loop(play, { opacity: [0.1, 0.4, 0.1] }, { opacity: 0.2 }, { duration: 2 })} />
        <circle cx="450" cy="164" r="44" fill={INK} />
        <Icon name="shield" x={450} y={164} s={50} color="#fff" />
        <Word x={450} y={248} size={14}>qualification</Word>
      </In>
      {["Manager", "Executive", "Administrator"].map((r, i) => (
        <In key={r} i={7 + i * 2} x={30} y={0} instant={instant}>
          <Flow d={`M524 180C600 180 570 ${76 + i * 86} 646 ${76 + i * 86}`} play={play} color={BR} delay={i * 0.3} />
          <rect x="646" y={46 + i * 86} width="220" height="62" rx="31" fill="#fff" stroke={LINE} />
          <Person x={678} y={77 + i * 86} r={22} ring={MINT} />
          <Word x={714} y={82 + i * 86} anchor="start" size={15}>{r}</Word>
          <Tick x={838} y={77 + i * 86} delay={1.3 + i * 0.25} instant={instant} />
        </In>
      ))}
    </g>
  );
}

function Convert({ instant, play }: SceneProps) {
  return (
    <g>
      <Floor play={play} />
      <In instant={instant}>
        <Sheet x={60} y={134} w={96} h={116} title="lead" accent={MINT} />
        <Tick x={156} y={140} r={15} instant={instant} delay={0.5} />
      </In>
      <motion.path d="M172 194H300" stroke={BR} strokeWidth="5" fill="none" {...draw(instant, 0.5)} />
      <In i={6} instant={instant}>
        <motion.g {...bob(play)}>
          <Slab x={410} y={194} w={220} h={20} lit />
          <circle cx="410" cy="132" r="42" fill="#fff" stroke={BR} strokeWidth="3" />
          <Icon name="target" x={410} y={132} s={48} />
        </motion.g>
        <Word x={410} y={290} size={15}>opportunity</Word>
      </In>
      {["sales", "pre-sales"].map((t, i) => (
        <In key={t} i={9 + i} instant={instant}>
          <Person x={364 + i * 92} y={46} r={24} />
          <Word x={364 + i * 92} y={90} size={12.5}>{t}</Word>
        </In>
      ))}
      {[["Proposal", "v1"], ["SOW", "v1"], ["SOW", "v2"]].map(([t, v], i) => (
        <In key={t + v} i={11 + i * 2} x={40} y={0} instant={instant}>
          <Sheet x={590 + i * 96} y={110 - i * 18} w={84} h={112} title={t} />
          <Pill x={632 + i * 96} y={244 - i * 18} w={48} label={v} />
        </In>
      ))}
    </g>
  );
}

function Close({ instant, play }: SceneProps) {
  return (
    <g>
      <Floor play={play} />
      {["saved agreement", "inbound acceptance", "approval checks"].map((label, i) => (
        <In key={label} i={i * 3} x={-24} y={0} instant={instant}>
          <rect x="30" y={40 + i * 82} width="280" height="64" rx="18" fill="#fff" stroke={LINE} />
          <Icon name={["docs", "tray", "shield"][i]} x={66} y={72 + i * 82} s={32} />
          <Word x={96} y={77 + i * 82} anchor="start" size={15}>{label}</Word>
          <Tick x={282} y={72 + i * 82} delay={0.7 + i * 0.35} instant={instant} />
          <Flow d={`M310 ${72 + i * 82}C370 ${72 + i * 82} 350 154 410 154`} play={play} color={BR} delay={i * 0.25} />
        </In>
      ))}
      <In i={9} instant={instant}>
        <circle cx="470" cy="154" r="60" fill={INK} />
        <Icon name="lock" x={470} y={154} s={60} color="#fff" />
        <motion.circle cx="470" cy="154" r="76" fill="none" stroke={BR} strokeWidth="3" strokeDasharray="30 14" style={originCenter} {...loop(play, { rotate: 360 }, { rotate: 0 }, { duration: 20, ease: "linear" })} />
      </In>
      {[["Closed Won", MINT, "#052418"], ["Lost", ROSE, "#2b0505"], ["Hold", GOLD, "#2b1d00"]].map(([label, fill, color], i) => (
        <motion.g key={label} initial={{ opacity: 0, scale: 1.3 }} animate={{ opacity: 1, scale: 1 }} transition={instant ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.25, delay: 1.7 + i * 0.2 }} style={originCenter}>
          <Flow d={`M546 154C610 154 590 ${72 + i * 82} 650 ${72 + i * 82}`} play={play} color={BR} delay={i * 0.3} />
          <rect x="650" y={42 + i * 82} width="220" height="60" rx="18" fill={fill} />
          <Word x={760} y={79 + i * 82} size={18} color={color}>{label}</Word>
        </motion.g>
      ))}
    </g>
  );
}

function Handoff({ instant, play }: SceneProps) {
  return (
    <g>
      <Floor play={play} />
      <In instant={instant}>
        <Slab x={150} y={220} w={220} h={40} />
        <Person x={150} y={160} r={42} />
        <Word x={150} y={44} size={15}>sales</Word>
      </In>
      <In i={10} instant={instant}>
        <Slab x={750} y={220} w={220} h={40} tone="mint" />
        <Person x={750} y={160} r={42} ring={MINT} />
        <Word x={750} y={44} size={15}>project teams</Word>
      </In>
      <motion.path d="M215 150C330 40 570 40 685 150" fill="none" stroke={BR} strokeWidth="4" strokeDasharray="6 12" strokeLinecap="round" {...draw(instant, 0.4, 1.2)} />
      {["verified scope", "documents", "commercial history"].map((label, i) => (
        <motion.g key={label} initial={{ opacity: 0, x: -150, y: 26 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={instant ? { duration: 0 } : { duration: 0.9, delay: 0.7 + i * 0.3, ease: EASE }}>
          <Pill x={290 + i * 160} y={[108, 76, 108][i]} w={156} label={label} icon={["check", "docs", "clock"][i]} />
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={instant ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.3, delay: 1.9 }} style={originCenter}>
        <Pill x={450} y={216} w={224} label="Delivery Acceptance" icon="check" fill="#0e7a5b" size={14.5} />
      </motion.g>
    </g>
  );
}

export const HOW_SCENES = [Capture, Validate, Convert, Close, Handoff];

/* ========================================= execution: four (440 x 250) */

export function ExecArt({ name, play }: { name: string; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 440 250" className="h-auto w-full">
      {name === "accounts" && (
        <g>
          <rect x="16" y="18" width="408" height="214" rx="18" fill="#fff" stroke={LINE} />
          {[0, 1, 2, 3].map((i) => <g key={i}><rect x="34" y={38 + i * 46} width="150" height="36" rx="10" fill={i === 1 ? "#d9f5fb" : "#f3f9fa"} /><Icon name="factory" x={54} y={56 + i * 46} s={20} /><rect x="74" y={53 + i * 46} width={[80, 96, 64, 88][i]} height="6" rx="3" fill="#b9d7df" /></g>)}
          <motion.g {...loop(play, { x: [170, 0, 0, 170] }, { x: 0 }, { duration: 6, times: [0, 0.12, 0.9, 1], ease: EASE })}>
            <rect x="206" y="26" width="210" height="198" rx="14" fill={INK} />
            <Person x={238} y={58} r={18} />
            <Lines x={264} y={50} widths={[104, 70]} color={PALE} />
            <path d="M232 96V206" stroke={CY} strokeOpacity="0.5" strokeWidth="2" />
            {[0, 1, 2, 3].map((i) => <g key={i}><circle cx="232" cy={104 + i * 32} r="7" fill={i === 0 ? GOLD : CY} /><rect x="250" y={99 + i * 32} width={[140, 112, 128, 90][i]} height="9" rx="4.5" fill="#2c7488" /></g>)}
          </motion.g>
        </g>
      )}
      {name === "stages" && (
        <g>
          {["submission", "validation", "conversion"].map((label, i) => (
            <g key={label}>
              <rect x={20 + i * 138} y="26" width="124" height="190" rx="16" fill={i === 1 ? "#d9f5fb" : "#fff"} stroke={i === 1 ? BR : LINE} />
              <Word x={82 + i * 138} y={52} size={12.5}>{label}</Word>
              {Array.from({ length: 3 - i }, (_, k) => <rect key={k} x={34 + i * 138} y={114 + k * 34} width="96" height="26" rx="8" fill="#eef5f7" />)}
            </g>
          ))}
          <motion.g initial={{ x: 0 }} animate={play ? { x: [0, 138, 138, 276, 276] } : { x: 138 }} transition={play ? { duration: 6, times: [0, 0.2, 0.55, 0.75, 1], repeat: Infinity, ease: EASE } : { duration: 0 }}>
            <rect x="34" y="68" width="96" height="38" rx="10" fill={INK} />
            <Icon name="target" x={54} y={87} s={22} color="#fff" />
            <rect x="72" y="84" width="46" height="6" rx="3" fill={PALE} />
          </motion.g>
          <circle cx="152" cy="232" r="14" fill={INK} />
          <Icon name="lock" x={152} y={232} s={18} color="#fff" />
          <Word x={176} y={237} anchor="start" size={12}>mandatory validation rules</Word>
        </g>
      )}
      {name === "versions" && (
        <g>
          {[0, 1, 2].map((i) => (
            <motion.g key={i} {...bob(play, i * 0.4, -9)}>
              <Sheet x={18 + i * 98} y={78 - i * 26} w={86} h={132} title={["Proposal", "SOW", "SOW"][i]} />
              <Pill x={61 + i * 98} y={190 - i * 26} w={44} label={`v${[1, 1, 2][i]}`} fill={i === 2 ? "#0e7a5b" : INK} />
            </motion.g>
          ))}
          <Flow d="M304 120H336" play={play} color={BR} dur={1} />
          <circle cx="378" cy="120" r="42" fill={INK} />
          <Icon name="target" x={378} y={120} s={44} color="#fff" />
          <Word x={378} y={186} size={12}>opportunity</Word>
          <Word x={170} y={236} size={12}>version history</Word>
        </g>
      )}
      {name === "currency" && (
        <g>
          <circle cx="130" cy="120" r="86" fill={INK} />
          {[0, 1, 2].map((i) => <motion.ellipse key={i} cx="130" cy="120" ry="86" fill="none" stroke={CY} strokeOpacity="0.5" initial={{ rx: 86 - i * 28 }} animate={{ rx: play ? [86, 0, 86] : 86 - i * 28 }} transition={play ? { duration: 6, delay: i * 2, repeat: Infinity, ease: "linear" } : { duration: 0 }} />)}
          <path d="M44 120H216M56 80H204M56 160H204" stroke={CY} strokeOpacity="0.4" fill="none" />
          <Pill x={130} y={120} w={92} label="FX rate" fill={GOLD} color="#2b1d00" />
          <Flow d="M216 90C250 90 250 58 282 58" play={play} color={BR} />
          <rect x="282" y="28" width="140" height="62" rx="14" fill="#fff" stroke={BR} />
          <Icon name="clock" x={310} y={59} s={28} />
          <Word x={330} y={55} anchor="start" size={11.5}>deal-level</Word>
          <Word x={330} y={70} anchor="start" size={11.5}>rate snapshot</Word>
          <rect x="282" y="108" width="140" height="62" rx="14" fill="#fff" stroke={LINE} />
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={292 + i * 18} y="124" width="13" height="30" rx="4" fill={i < 5 ? BR : "#e3eef1"} />)}
          <Word x={352} y={192} size={11.5}>working weekdays</Word>
          <Pill x={352} y={222} w={140} label="US edition: USD" />
        </g>
      )}
    </svg>
  );
}

/* ====================================== govern: roles through one gate */

export function GovernMap({ active, play }: { active: number; play: boolean }) {
  const roles = SOOTHCRM_PAGE.govern.roles;
  const doors = [["table", "UI"], ["spark", "Ask AI"], ["plug", "public APIs"]];
  const x = (i: number) => 60 + i * 110;
  return (
    <svg aria-hidden viewBox="0 0 560 520" className="mx-auto h-auto w-full max-w-[600px]">
      {roles.map((r, i) => (
        <g key={r}>
          <Flow d={`M${x(i)} 96C${x(i)} 160 280 150 280 204`} play={play} color={active === 1 ? CY : BR} delay={i * 0.22} />
          <motion.g {...bob(play, i * 0.3, -5)}>
            <Person x={x(i)} y={48} r={active === 1 ? 31 : 27} ring={active === 1 ? "#fff" : CY} />
          </motion.g>
          <Word x={x(i)} y={106} size={11.5} color={active === 1 ? "#fff" : PALE}>{r}</Word>
        </g>
      ))}

      {/* the gate in the middle changes with the rule being read */}
      <Slab x={280} y={300} w={300} h={34} lit />
      <motion.g key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
        <circle cx="280" cy="246" r="56" fill="#07262f" stroke={CY} strokeWidth="2.5" />
        <Icon name={["key", "teams", "shield", "table"][active]} x={280} y={246} s={58} color="#fff" />
        <Pill x={280} y={322} w={196} label={["Microsoft Entra ID", "permission profiles", "evidence required", "nine categories"][active]} fill="#06222b" color={PALE} />
        {active === 0 && <Pill x={470} y={246} w={150} label="admin approval" icon="check" fill="#0e7a5b" />}
        {active === 2 && ["agreement", "acceptance", "teams", "approval", "version"].map((t, i) => <Pill key={t} x={i < 3 ? 76 : 480} y={i < 3 ? 204 + i * 42 : 224 + (i - 3) * 42} w={104} label={t} icon="check" fill="#0f5568" size={11.5} />)}
        {active === 3 && Array.from({ length: 9 }, (_, i) => <rect key={i} x={418 + (i % 3) * 36} y={196 + Math.floor(i / 3) * 36} width="30" height="30" rx="7" fill={i % 2 ? "#17829c" : "#0f5568"} stroke={CY} strokeOpacity="0.6" />)}
      </motion.g>
      <motion.circle cx="280" cy="246" r="68" fill="none" stroke={CY} strokeOpacity="0.6" strokeDasharray="22 14" style={originCenter} {...loop(play, { rotate: 360 }, { rotate: 0 }, { duration: 22, ease: "linear" })} />

      {doors.map(([icon, label], i) => (
        <g key={label}>
          <Flow d={`M280 358C280 400 ${100 + i * 180} 380 ${100 + i * 180} 422`} play={play} delay={i * 0.35} />
          <rect x={28 + i * 180} y="422" width="144" height="86" rx="18" fill="#0b2d37" stroke={CY} strokeOpacity="0.5" />
          <Icon name={icon} x={100 + i * 180} y={452} s={32} color={CY} />
          <Word x={100 + i * 180} y={492} size={13.5} color="#fff">{label}</Word>
        </g>
      ))}
    </svg>
  );
}

/* ============================================ Ask AI console (560 x 440) */

export function AskScene({ index, play, instant }: SceneProps & { index: number }) {
  const type = (x: number, y: number, w: number, delay: number, color: string = "#b9d7df") => (
    <motion.rect x={x} y={y} width={w} height="8" rx="4" fill={color} style={originLeft} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={instant ? { duration: 0 } : { duration: 0.5, delay, ease: EASE }} />
  );
  if (index === 0) return (
    <g>
      <rect x="150" y="30" width="380" height="58" rx="29" fill={INK} />
      <Word x={178} y={64} anchor="start" size={13} color={PALE}>company · contact · follow-up</Word>
      {type(400, 55, 100, 0.2, CY)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse cx="90" cy={392 - i * 46} rx="68" ry="20" fill={i === 2 ? "#17829c" : INK} />
          <path d={`M22 ${392 - i * 46}v24c0 11 30 20 68 20s68-9 68-20v-24`} fill={INK} stroke={CY} strokeOpacity="0.4" />
          <ellipse cx="90" cy={392 - i * 46} rx="68" ry="20" fill="#17829c" stroke={CY} />
        </g>
      ))}
      <Word x={90} y={250} size={13}>PostgreSQL records</Word>
      <Flow d="M158 350C220 350 190 230 250 230" play={play} color={BR} />
      <rect x="250" y="124" width="280" height="212" rx="22" fill="#fff" stroke={BR} strokeWidth="2.5" />
      <Icon name="spark" x={282} y={158} s={30} />
      <Word x={306} y={163} anchor="start" size={15}>grounded answer</Word>
      {[220, 190, 232, 160].map((w, i) => <g key={w}>{type(274, 196 + i * 28, w, 0.6 + i * 0.25)}</g>)}
      <Pill x={390} y={308} w={192} label="permitted records only" icon="lock" />
    </g>
  );
  if (index === 1) return (
    <g>
      {["lead updates", "interactions", "stage transitions"].map((label, i) => (
        <In key={label} i={i * 2} x={-24} y={0} instant={instant}>
          <rect x="20" y={70 + i * 106} width="190" height="80" rx="18" fill="#fff" stroke={LINE} />
          <Icon name={["docs", "teams", "swap"][i]} x={54} y={110 + i * 106} s={32} />
          <Word x={82} y={115 + i * 106} anchor="start" size={13}>{label}</Word>
          <Flow d={`M210 ${110 + i * 106}C270 ${110 + i * 106} 250 220 300 220`} play={play} color={BR} delay={i * 0.3} />
        </In>
      ))}
      <In i={7} instant={instant}>
        <rect x="300" y="64" width="240" height="312" rx="24" fill="#fff" stroke={BR} strokeWidth="2.5" />
        <Person x={420} y={128} r={36} ring={MINT} />
        {[180, 150, 170].map((w, i) => <g key={w}>{type(330, 190 + i * 24, w, 1 + i * 0.2)}</g>)}
        <motion.g style={originCenter} {...loop(play, { scale: [1, 1.06, 1] }, { scale: 1 }, { duration: 1.8 })}>
          <Pill x={420} y={296} w={190} label="Confirm & Save" icon="check" fill="#0e7a5b" size={14.5} />
        </motion.g>
        <Word x={420} y={346} size={12} color="#4c6772">nothing saved until confirmed</Word>
      </In>
    </g>
  );
  if (index === 2) return (
    <g>
      <In instant={instant}>
        <rect x="40" y="40" width="480" height="150" rx="26" fill={INK} />
        <circle cx="116" cy="115" r="44" fill="#06222b" stroke={GOLD} strokeWidth="3" />
        <Icon name="key" x={116} y={115} s={48} color={GOLD} />
        <Word x={182} y={102} anchor="start" size={18} color="#fff">scoped time-bound API key</Word>
        {Array.from({ length: 22 }, (_, i) => <motion.circle key={i} cx={188 + i * 14} cy="132" r="4" fill={CY} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={instant ? { duration: 0 } : { delay: 0.4 + i * 0.05 }} />)}
      </In>
      {["1", "3", "6", "12"].map((m, i) => (
        <In key={m} i={4 + i} instant={instant}>
          <rect x={40 + i * 123} y={290 - i * 22} width="111" height={70 + i * 22} rx="14" fill={i === 3 ? "#17829c" : "#fff"} stroke={BR} />
          <Word x={95 + i * 123} y={326 - i * 22} size={24} color={i === 3 ? "#fff" : INK}>{m}</Word>
          <Word x={95 + i * 123} y={346 - i * 22} size={11.5} color={i === 3 ? PALE : "#4c6772"}>month</Word>
        </In>
      ))}
      <Pill x={280} y={402} w={230} label="/api/public/v1/docs" icon="docs" />
    </g>
  );
  return (
    <g>
      <rect x="30" y="30" width="500" height="196" rx="22" fill="#07262f" />
      <Word x={56} y={66} anchor="start" size={14} color="#fff">Langfuse tracing</Word>
      {[[56, 380], [92, 140], [220, 170], [260, 100], [370, 120]].map(([x, w], i) => <g key={i}>{type(x, 92 + i * 24, w, 0.2 + i * 0.2, i === 3 ? GOLD : BR)}</g>)}
      <motion.line x1="56" x2="56" y1="82" y2="214" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" {...loop(play, { x: [0, 440] }, { x: 440 }, { duration: 3.4, ease: "linear" })} />
      <rect x="30" y="248" width="244" height="164" rx="22" fill={INK} />
      <Word x={152} y={332} size={50} color={MINT}>1,100+</Word>
      <Word x={152} y={372} size={14} color={PALE}>backend tests</Word>
      <rect x="290" y="248" width="240" height="164" rx="22" fill="#fff" stroke={LINE} />
      <motion.path d="M310 330h50l18-40 26 72 22-54 14 22h70" fill="none" stroke="#0e9f79" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" {...loop(play, { pathLength: [0, 1, 1] }, { pathLength: 1 }, { duration: 2.6 })} />
      <Word x={410} y={392} size={13.5}>health checks</Word>
    </g>
  );
}

/* ============================================== enablement (360 x 210) */

export function SessionArt({ name, instant }: { name: string; instant: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 360 210" className="h-auto w-full">
      {name === "sales" && ["Accounts", "qualification", "validation", "Proposals", "handoff"].map((label, i) => (
        <In key={label} i={i * 1.5} instant={instant}>
          <Slab x={52 + i * 64} y={150 - i * 26} w={76} h={16 + i * 6} tone={i === 4 ? "mint" : "teal"} />
          <Word x={52 + i * 64} y={118 - i * 26} size={11}>{label}</Word>
        </In>
      ))}
      {name === "admin" && [["spark", "Ask AI"], ["key", "Entra SSO"], ["table", "master data"], ["swap", "currencies"], ["plug", "Client APIs"]].map(([icon, label], i) => {
        const [x, y] = [[180, 105], [72, 48], [288, 48], [72, 162], [288, 162]][i];
        return (
          <In key={label} i={i} instant={instant}>
            {i > 0 && <path d={`M180 105L${x} ${y}`} stroke={BR} strokeWidth="3" strokeDasharray="4 6" />}
            <circle cx={x} cy={y} r={i ? 28 : 40} fill={INK} stroke="#fff" strokeWidth="3" />
            <Icon name={icon} x={x} y={y} s={i ? 28 : 40} color="#fff" />
            <Word x={x} y={y + (i ? 44 : 58)} size={11.5}>{label}</Word>
          </In>
        );
      })}
      {name === "lab" && (
        <g>
          <path d="M80 105a100 70 0 11200 0a100 70 0 11-200 0" fill="none" stroke={BR} strokeWidth="4" strokeDasharray="8 10" />
          {[["table", "reference data", 180, 35], ["target", "pursuit", 280, 105], ["gauge", "reporting", 180, 175], ["identity", "roles", 80, 105]].map(([icon, label, x, y], i) => (
            <In key={label as string} i={i * 2} instant={instant}>
              <circle cx={x as number} cy={y as number} r="27" fill="#fff" stroke={INK} strokeWidth="3" />
              <Icon name={icon as string} x={x as number} y={y as number} s={28} />
              <Word x={(x as number) + (i === 0 || i === 2 ? 40 : 0)} y={(y as number) + (i === 0 || i === 2 ? 5 : 46)} anchor={i === 0 || i === 2 ? "start" : "middle"} size={11.5}>{label as string}</Word>
            </In>
          ))}
          <Tick x={180} y={105} r={24} delay={1.2} instant={instant} />
        </g>
      )}
    </svg>
  );
}
