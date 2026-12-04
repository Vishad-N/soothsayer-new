"use client";

import { motion } from "framer-motion";
import { SOOTHMARKET_PAGE } from "@/data/solutions";
import { AMBER, BR, CY, EASE, Flow, GREEN, INK, LINE, PALE, loop, originCenter, originLeft } from "../kit";
import { CHANNEL, Creative, Icon, In, Lines, Mark, Tick, Word, type Channel } from "./art";

const P = SOOTHMARKET_PAGE;
const CHANNELS = P.channels as Channel[];

type SceneProps = { play: boolean; instant: boolean };

const Card = ({ x, y, w, h, r = 14, fill = "#fff", stroke = LINE }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} />
);

/* =============================================== how it works: one per step */

function Define({ instant }: SceneProps) {
  const rows = [["docs", "description"], ["human", "audience notes"], ["target", "call to action"]];
  return (
    <g>
      <In instant={instant}>
        <Card x={90} y={36} w={380} h={368} r={20} />
        <Creative x={114} y={60} w={92} h={72} />
        <Word x={222} y={90} anchor="start" size={17}>product or service</Word>
        <Lines x={222} y={104} widths={[200, 142]} />
      </In>
      {rows.map(([icon, label], i) => (
        <In key={label} i={2 + i * 3} x={-18} y={0} instant={instant}>
          <rect x="114" y={156 + i * 78} width="332" height="64" rx="14" fill="#f3f9fa" stroke="#dcebf0" />
          <Icon name={icon} x={142} y={188 + i * 78} s={26} />
          <Word x={168} y={182 + i * 78} anchor="start" size={14}>{label}</Word>
          <Lines x={168} y={194 + i * 78} widths={[[218, 172, 124][i]]} color="#b9d7df" />
          <Tick x={424} y={176 + i * 78} delay={0.6 + i * 0.3} instant={instant} />
        </In>
      ))}
    </g>
  );
}

function Plan({ instant }: SceneProps) {
  const day = (i: number) => ({ x: 62 + (i % 7) * 64, y: 190 + Math.floor(i / 7) * 30 });
  return (
    <g>
      <In instant={instant}>
        <Card x={40} y={34} w={480} h={96} />
        <Word x={62} y={60} anchor="start">channels</Word>
      </In>
      {CHANNELS.map((c, i) => (
        <In key={c} i={2 + i} instant={instant}>
          <Mark name={c} x={80 + i * 118} y={95} s={36} />
          <Word x={102 + i * 118} y={99} anchor="start" size={11.5}>{c}</Word>
        </In>
      ))}
      <In i={6} instant={instant}>
        <Card x={40} y={148} w={480} h={178} />
        <Word x={62} y={176} anchor="start">start and end dates</Word>
        {Array.from({ length: 28 }, (_, i) => <rect key={i} {...day(i)} width="54" height="24" rx="7" fill="#eef5f7" />)}
      </In>
      {Array.from({ length: 11 }, (_, k) => (
        <motion.rect key={k} {...day(k + 9)} width="54" height="24" rx="7" fill={k === 0 || k === 10 ? INK : BR}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={instant ? { duration: 0 } : { duration: 0.25, delay: 0.9 + k * 0.07 }} />
      ))}
      <In i={12} instant={instant}>
        <Card x={40} y={344} w={480} h={64} fill={INK} stroke={INK} />
        <Word x={62} y={382} anchor="start" color="#fff" size={15}>budget</Word>
        <Word x={498} y={384} anchor="end" color={PALE} size={21}>$0 for organic posts</Word>
      </In>
    </g>
  );
}

function Approve({ instant }: SceneProps) {
  return (
    <g>
      <In instant={instant}>
        <Card x={30} y={130} w={152} h={184} />
        <Creative x={46} y={146} w={120} h={84} />
        <Lines x={46} y={246} widths={[120, 90]} />
        <Icon name="calendar" x={60} y={288} s={24} />
      </In>
      <motion.path d="M182 222H270" stroke={BR} strokeWidth="3" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={instant ? { duration: 0 } : { duration: 0.7, delay: 0.35 }} />
      <In i={6} instant={instant}>
        <Card x={272} y={46} w={258} h={348} r={20} />
        <path d="M272 100h258" stroke={LINE} />
        <Word x={296} y={79} anchor="start" size={17}>My Approvals</Word>
        <circle cx="401" cy="160" r="36" fill={INK} />
        <Icon name="human" x={401} y={160} s={42} color="#fff" />
        <Word x={401} y={222} size={13.5}>Marketing Manager</Word>
        {[0, 1, 2].map((i) => (
          <g key={i}><rect x="296" y={242 + i * 32} width="210" height="24" rx="8" fill="#f3f9fa" /><rect x="308" y={251 + i * 32} width={[130, 104, 142][i]} height="6" rx="3" fill="#b9d7df" /></g>
        ))}
      </In>
      {[0, 1, 2].map((i) => <Tick key={i} x={490} y={254 + i * 32} r={9} delay={1 + i * 0.28} instant={instant} />)}
      <motion.g initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: 1 }} transition={instant ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.25, delay: 1.9 }} style={{ transformOrigin: "401px 362px", transformBox: "view-box" }}>
        <rect x="326" y="342" width="150" height="40" rx="12" fill={GREEN} />
        <Word x={401} y={368} color="#fff" size={15}>approval</Word>
      </motion.g>
    </g>
  );
}

function Make({ instant, play }: SceneProps) {
  return (
    <g>
      <In instant={instant}>
        <Card x={30} y={30} w={500} h={54} fill={INK} stroke={INK} />
        <Icon name="spark" x={60} y={57} s={26} color={CY} />
        <Word x={84} y={62} anchor="start" color="#fff" size={15}>AI Assistant</Word>
      </In>
      <In i={3} instant={instant}><Creative x={30} y={102} w={140} h={250} play /><Word x={100} y={376} size={12.5}>reels</Word></In>
      <In i={5} instant={instant}><Creative x={186} y={102} w={196} h={116} play tone="amber" /><Word x={284} y={240} size={12.5}>videos</Word></In>
      <In i={7} instant={instant}><Creative x={186} y={254} w={196} h={98} /><Word x={284} y={376} size={12.5}>images</Word></In>
      <In i={9} instant={instant}>
        <Card x={398} y={102} w={132} h={250} />
        <Word x={414} y={128} anchor="start" size={12.5}>captions</Word>
        {[100, 82, 92, 64, 100, 76, 88, 52].map((w, i) => (
          <motion.rect key={i} x="414" y={142 + i * 24} width={w} height="7" rx="3.500" fill={i > 5 ? BR : "#b9d7df"} style={originLeft}
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={instant ? { duration: 0 } : { duration: 0.4, delay: 1.1 + i * 0.12, ease: EASE }} />
        ))}
        <Word x={464} y={376} size={12.5}>one prompt</Word>
      </In>
      <motion.rect x="26" y="98" width="148" height="258" rx="14" fill="none" stroke={BR} strokeWidth="2.500" {...loop(play, { opacity: [0.2, 1, 0.2] }, { opacity: 0 }, { duration: 2 })} />
      <Word x={280} y={414} size={12.5} color="#4c6772">upload custom media from your PC</Word>
    </g>
  );
}

function Track({ instant, play }: SceneProps) {
  return (
    <g>
      <In instant={instant}>
        <Card x={30} y={36} w={230} h={368} r={20} />
        <Word x={50} y={68} anchor="start" size={15}>Preview drawer</Word>
        <Creative x={50} y={84} w={190} h={190} play />
        <Lines x={50} y={292} widths={[190, 164, 118]} />
        <rect x="50" y="342" width="190" height="42" rx="12" fill={INK} />
        <Word x={145} y={368} color="#fff">publish live</Word>
      </In>
      <In i={6} instant={instant}><Word x={292} y={60} anchor="start" size={15}>Social Calendar</Word></In>
      {CHANNELS.map((c, i) => (
        <g key={c}>
          <Flow d={`M260 220C282 220 270 ${112 + i * 82} 292 ${112 + i * 82}`} play={play} color={BR} delay={i * 0.25} />
          <In i={8 + i * 2} x={20} y={0} instant={instant}>
            <Card x={292} y={80 + i * 82} w={238} h={66} />
            <Mark name={c} x={322} y={113 + i * 82} s={36} />
            <Word x={350} y={109 + i * 82} anchor="start">{c}</Word>
            <Word x={350} y={128 + i * 82} anchor="start" size={11} color="#007a96">live links</Word>
          </In>
          <Tick x={506} y={113 + i * 82} delay={1.2 + i * 0.25} instant={instant} />
        </g>
      ))}
    </g>
  );
}

export const HOW_SCENES = [Define, Plan, Approve, Make, Track];

/* ============================================== why: four small drawings */

export function WhyArt({ name, play }: { name: string; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 420 190" className="h-auto w-full">
      {name === "speed" && (
        <g>
          <Card x={14} y={54} w={96} h={82} />
          <Icon name="docs" x={62} y={86} s={36} />
          <Lines x={32} y={112} widths={[60, 42]} />
          <Flow d="M110 95H162" play={play} color={BR} dur={1.1} />
          <circle cx="196" cy="95" r="34" fill={INK} />
          <motion.g style={originCenter} {...loop(play, { scale: [1, 1.2, 1] }, { scale: 1 }, { duration: 1.6 })}><Icon name="bolt" x={196} y={95} s={36} color={PALE} /></motion.g>
          {["videos", "images", "captions"].map((label, i) => (
            <g key={label}>
              <Flow d={`M230 95C260 95 250 ${37 + i * 58} 282 ${37 + i * 58}`} play={play} color={BR} delay={i * 0.2} dur={1.1} />
              <motion.g {...loop(play, { x: [18, 0, 0], opacity: [0, 1, 1] }, { x: 0, opacity: 1 }, { duration: 3.2, delay: i * 0.25, times: [0, 0.25, 1] })}>
                <Card x={282} y={12 + i * 58} w={124} h={50} r={11} />
                <Creative x={290} y={18 + i * 58} w={42} h={38} r={7} play={i === 0} tone={i === 1 ? "amber" : "teal"} />
                <Word x={340} y={42 + i * 58} anchor="start" size={11.5}>{label}</Word>
              </motion.g>
            </g>
          ))}
        </g>
      )}
      {name === "governance" && (
        <g>
          <path d="M30 95H390" stroke={BR} strokeWidth="3" strokeOpacity="0.35" />
          {[["identity", "roles"], ["human", "approvals"], ["calendar", "date windows"], ["shield", "confirmation"]].map(([icon, label], i) => (
            <g key={label}>
              <rect x={22 + i * 100} y="52" width="76" height="86" rx="18" fill={INK} />
              <Icon name={icon} x={60 + i * 100} y={95} s={34} color="#fff" />
              <Word x={60 + i * 100} y={164} size={12}>{label}</Word>
              <motion.g style={originCenter} {...loop(play, { scale: [0.6, 0.6, 1.2, 1, 1], opacity: [0, 0, 1, 1, 1] }, { scale: 1, opacity: 1 }, { duration: 4.2, delay: i * 0.45, times: [0, 0.05, 0.12, 0.18, 1] })}>
                <circle cx={96 + i * 100} cy="54" r="12" fill={GREEN} stroke="#fff" strokeWidth="2" />
                <path d={`M${91 + i * 100} 54l3.500 3.500 6-7`} fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" />
              </motion.g>
            </g>
          ))}
        </g>
      )}
      {name === "visibility" && (
        <g>
          <Card x={14} y={10} w={392} h={170} />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={30 + (i % 7) * 52} y={26 + Math.floor(i / 7) * 52} width="46" height="44" rx="8" fill="#f1f7f9" />)}
          {[[0, 0, 0], [2, 0, 1], [5, 0, 2], [1, 1, 3], [3, 1, 0], [6, 1, 2]].map(([col, row, c], i) => (
            <motion.g key={i} style={originCenter} {...loop(play, { scale: [0.7, 1, 1], opacity: [0, 1, 1] }, { scale: 1, opacity: 1 }, { duration: 4, delay: i * 0.25, times: [0, 0.15, 1] })}>
              <Mark name={CHANNELS[c]} x={53 + col * 52} y={48 + row * 52} s={28} />
            </motion.g>
          ))}
          {[["planned", "#9fb6be"], ["scheduled", AMBER], ["live", GREEN]].map(([label, color], i) => (
            <g key={label}><circle cx={60 + i * 128} cy="153" r="6" fill={color} /><Word x={74 + i * 128} y={158} anchor="start" size={12.5}>{label}</Word></g>
          ))}
        </g>
      )}
      {name === "control" && (
        <g>
          <Card x={14} y={20} w={150} h={150} />
          <Creative x={26} y={32} w={126} h={92} />
          <Word x={89} y={150} size={11.5}>AI-generated media</Word>
          <Card x={256} y={20} w={150} h={150} />
          <Creative x={268} y={32} w={126} h={92} tone="amber" />
          <Word x={331} y={150} size={11.5}>your own images</Word>
          <circle cx="210" cy="78" r="30" fill={INK} />
          <motion.g style={originCenter} {...loop(play, { rotate: [0, 360] }, { rotate: 0 }, { duration: 6, ease: "linear" })}><Icon name="swap" x={210} y={78} s={34} color={PALE} /></motion.g>
          <Word x={210} y={130} size={11} color="#007a96">one prompt</Word>
        </g>
      )}
    </svg>
  );
}

/* ============================================== plan and govern */

export function GovernArt({ name, play }: { name: string; play: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 460 240" className="h-auto w-full">
      {name === "catalog" && (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${18 + i * 14} ${26 + i * 16})`}>
              <Card x={0} y={0} w={190} h={158} />
              <Creative x={14} y={14} w={162} h={70} tone={i === 1 ? "amber" : "teal"} />
              <Lines x={14} y={98} widths={[126, 160, 98]} />
              <rect x="14" y="132" width="78" height="14" rx="7" fill={BR} />
            </g>
          ))}
          <Flow d="M238 120H300" play={play} color={BR} dur={1.2} />
          {[["calendar", "campaign planning"], ["prompt", "AI copywriting"]].map(([icon, label], i) => (
            <g key={label}>
              <rect x="300" y={40 + i * 92} width="146" height="68" rx="16" fill={INK} />
              <Icon name={icon} x={373} y={64 + i * 92} s={26} color={CY} />
              <Word x={373} y={96 + i * 92} size={11.5} color="#fff">{label}</Word>
            </g>
          ))}
        </g>
      )}
      {name === "roles" && (
        <g>
          {P.govern.roles.map((r, i) => (
            <g key={r}>
              <Card x={4} y={14 + i * 55} w={220} h={45} r={12} />
              <circle cx="28" cy={36.5 + i * 55} r="14" fill={["#0f5568", "#0089a8", "#00b4d8", "#5d7883"][i]} />
              <Icon name={["key", "audit", "prompt", "eye"][i]} x={28} y={36.5 + i * 55} s={18} color="#fff" />
              <Word x={48} y={41 + i * 55} anchor="start" size={12}>{r}</Word>
            </g>
          ))}
          <Flow d="M224 120H274" play={play} color={BR} dur={1} />
          <circle cx="310" cy="120" r="36" fill="#fff" stroke={BR} strokeWidth="2.500" />
          <Icon name="human" x={310} y={120} s={38} />
          <Word x={310} y={180} size={11.5}>maker-checker</Word>
          <Flow d="M346 120H376" play={play} color={BR} delay={0.4} dur={1} />
          <rect x="376" y="84" width="74" height="72" rx="18" fill={INK} />
          <motion.g {...loop(play, { y: [0, -6, 0] }, { y: 0 }, { duration: 2.2 })}><Icon name="deploy" x={413} y={120} s={38} color="#fff" /></motion.g>
          <Word x={413} y={180} size={11.5}>publishing</Word>
        </g>
      )}
      {name === "guards" && (
        <g>
          <Card x={10} y={14} w={270} h={212} />
          {Array.from({ length: 28 }, (_, i) => {
            const x = 24 + (i % 7) * 35;
            const y = 56 + Math.floor(i / 7) * 40;
            const inside = i >= 11 && i <= 22;
            return (
              <g key={i}>
                <rect x={x} y={y} width="31" height="32" rx="7" fill={inside ? "#dff5fa" : "#f1f4f5"} stroke={inside ? BR : "none"} />
                {i < 9 && <path d={`M${x + 8} ${y + 8}l15 16`} stroke="#a9bcc3" strokeWidth="2.200" strokeLinecap="round" />}
              </g>
            );
          })}
          <Word x={26} y={40} anchor="start" size={12}>date windows</Word>
          <motion.rect x="199" y="136" width="31" height="32" rx="7" fill="none" stroke={INK} strokeWidth="3" {...loop(play, { opacity: [1, 0.2, 1] }, { opacity: 1 }, { duration: 1.6 })} />
          <rect x="296" y="40" width="154" height="52" rx="14" fill="#eef1f2" stroke="#cbd7dc" strokeDasharray="5 5" />
          <Icon name="lock" x={318} y={66} s={20} color="#5f757e" />
          <Word x={336} y={71} anchor="start" size={12.5} color="#5f757e">Publish Live</Word>
          <rect x="296" y="112" width="154" height="52" rx="14" fill={INK} />
          <Icon name="clock" x={318} y={138} s={22} color={CY} />
          <Word x={336} y={143} anchor="start" size={12} color="#fff">future time</Word>
          <rect x="296" y="184" width="154" height="42" rx="21" fill="#e6f8f1" stroke={GREEN} />
          <Tick x={317} y={205} instant />
          <Word x={335} y={210} anchor="start" size={11.5} color="#0b6e55">confirmation</Word>
        </g>
      )}
      {name === "audit" && (
        <g>
          <Card x={10} y={10} w={440} h={220} />
          <Word x={30} y={36} anchor="start">Audit History</Word>
          <path d="M44 66V200" stroke={BR} strokeWidth="2.500" strokeOpacity="0.4" />
          {[["docs", "product edit"], ["calendar", "campaign submission"], ["human", "manager decision"], ["deploy", "live publish action"]].map(([icon, label], i) => (
            <motion.g key={label} {...loop(play, { opacity: [0, 1, 1], x: [-14, 0, 0] }, { opacity: 1, x: 0 }, { duration: 5, delay: i * 0.4, times: [0, 0.1, 1] })}>
              <circle cx="44" cy={66 + i * 44} r="15" fill={INK} />
              <Icon name={icon} x={44} y={66 + i * 44} s={18} color="#fff" />
              <rect x="72" y={48 + i * 44} width="360" height="36" rx="10" fill="#f3f9fa" />
              <Word x={88} y={71 + i * 44} anchor="start" size={12.5}>{label}</Word>
              <Lines x={290} y={63 + i * 44} widths={[[116, 88, 104, 72][i]]} color="#b9d7df" h={6} />
            </motion.g>
          ))}
        </g>
      )}
    </svg>
  );
}

/* ============================================== create: the studio */

/** One per item: the two ways in, the prompt edit, the vision caption, the preview drawer. */
export function StudioScene({ index, play, instant }: SceneProps & { index: number }) {
  const dark = { fill: "#0b2f38", stroke: CY, strokeOpacity: 0.3 };
  if (index === 0) {
    return (
      <g>
        {[["spark", "Generate", 36], ["tray", "up to 150 MB", 250]].map(([icon, label, y], i) => (
          <In key={label} i={i} x={-20} y={0} instant={instant}>
            <rect x="20" y={y} width="162" height="136" rx="20" {...dark} />
            <Icon name={String(icon)} x={101} y={Number(y) + 56} s={50} color={CY} />
            <Word x={101} y={Number(y) + 112} color="#fff" size={14}>{label}</Word>
          </In>
        ))}
        <Flow d="M182 104C240 104 220 210 270 210" play={play} dur={1.4} />
        <Flow d="M182 318C240 318 220 210 270 210" play={play} delay={0.6} dur={1.4} />
        <circle cx="292" cy="210" r="22" fill={BR} />
        <Icon name="flow" x={292} y={210} s={26} color="#fff" />
        <Flow d="M314 210H344" play={play} dur={0.9} />
        <In i={5} instant={instant}><Creative x={344} y={40} w={104} h={188} play /><Word x={396} y={254} size={12} color={PALE}>vertical reels</Word></In>
        <In i={7} instant={instant}><Creative x={462} y={74} w={164} h={96} play tone="amber" /><Word x={544} y={196} size={12} color={PALE}>landscape videos</Word></In>
        <In i={9} instant={instant}><Creative x={430} y={274} w={130} h={112} /><Word x={495} y={410} size={12} color={PALE}>branded graphics</Word></In>
      </g>
    );
  }
  if (index === 1) {
    return (
      <g>
        <In instant={instant}><Creative x={110} y={24} w={420} h={262} r={18} /></In>
        <motion.g {...loop(play, { opacity: [0, 0, 1, 1, 0] }, { opacity: 1 }, { duration: 5, times: [0, 0.35, 0.5, 0.9, 1] })}>
          <Creative x={110} y={24} w={420} h={262} r={18} tone="amber" />
        </motion.g>
        <rect x="138" y="224" width="190" height="16" rx="8" fill="#fff" />
        <rect x="138" y="250" width="128" height="9" rx="4.500" fill="#fff" opacity="0.75" />
        {["colors", "typography", "headlines", "messaging"].map((t, i) => (
          <In key={t} i={3 + i} instant={instant}>
            <rect x={40 + i * 142} y="308" width="134" height="40" rx="20" {...dark} />
            <Word x={107 + i * 142} y={333} color={PALE}>{t}</Word>
          </In>
        ))}
        <rect x="80" y="368" width="480" height="52" rx="26" fill="#fff" />
        <Icon name="prompt" x={112} y={394} s={26} />
        <motion.rect x="136" y="390" width="300" height="8" rx="4" fill="#9fc9d4" style={originLeft} {...loop(play, { scaleX: [0, 1, 1] }, { scaleX: 1 }, { duration: 5, times: [0, 0.35, 1] })} />
        <circle cx="532" cy="394" r="18" fill={BR} />
        <Icon name="spark" x={532} y={394} s={20} color="#fff" />
      </g>
    );
  }
  if (index === 2) {
    return (
      <g>
        <In instant={instant}><Creative x={30} y={50} w={300} h={300} r={18} /></In>
        {[[66, 92, 96, 70], [186, 168, 112, 104], [58, 244, 108, 78]].map(([x, y, w, h], i) => (
          <In key={x} i={4 + i * 2} y={0} instant={instant}>
            <rect x={x} y={y} width={w} height={h} rx="8" fill="none" stroke={CY} strokeWidth="2.500" strokeDasharray="14 10" />
            <circle cx={x} cy={y} r="5" fill={CY} />
          </In>
        ))}
        {play && <motion.rect x="30" width="300" height="3" fill="#fff" initial={{ y: 56 }} animate={{ y: [56, 342, 56] }} transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }} />}
        <Word x={180} y={384} color={PALE}>visual frames</Word>
        <Flow d="M330 200H382" play={play} dur={1.1} />
        <In i={8} x={20} y={0} instant={instant}>
          <rect x="382" y="86" width="238" height="228" rx="18" fill="#fff" />
          <Icon name="eye" x={408} y={114} s={26} />
          <Word x={430} y={119} anchor="start">caption</Word>
          {[196, 176, 190, 128].map((w, i) => (
            <motion.rect key={w} x="402" y={140 + i * 22} width={w} height="8" rx="4" fill="#9fc9d4" style={originLeft} {...loop(play, { scaleX: [0, 1, 1] }, { scaleX: 1 }, { duration: 4.4, delay: i * 0.35, times: [0, 0.2, 1] })} />
          ))}
          <Word x={402} y={248} anchor="start" size={12} color="#007a96">hashtags</Word>
          {[0, 1, 2].map((i) => (
            <g key={i}><rect x={402 + i * 68} y="260" width="60" height="28" rx="14" fill="#e2f6fb" /><Word x={416 + i * 68} y={279} color="#007a96">#</Word><rect x={424 + i * 68} y="271" width="28" height="6" rx="3" fill="#7cc7d9" /></g>
          ))}
        </In>
      </g>
    );
  }
  return (
    <g>
      <rect x="20" y="28" width="600" height="384" rx="18" {...dark} />
      <Lines x={44} y={60} widths={[110, 92, 120, 76, 104]} gap={30} color="rgb(217 245 251 / 0.2)" h={9} />
      {/* the drawer takes 70% of the screen */}
      <motion.g initial={{ x: 240, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={instant ? { duration: 0 } : { duration: 0.6, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}>
        <rect x="200" y="28" width="420" height="384" rx="18" fill="#fff" />
        <Word x={224} y={62} anchor="start" size={15}>Preview drawer</Word>
        <Word x={596} y={62} anchor="end" color="#007a96">70%</Word>
        <Creative x={224} y={78} w={372} h={208} play />
        <Lines x={224} y={304} widths={[372, 328, 220]} h={7} gap={15} />
        {["Edit", "Copy"].map((t, i) => (
          <g key={t}><rect x={224 + i * 98} y="360" width="86" height="34" rx="10" fill="#fff" stroke={INK} strokeWidth="1.500" /><Word x={267 + i * 98} y={382}>{t}</Word></g>
        ))}
        <rect x="510" y="360" width="86" height="34" rx="10" fill={INK} />
        <Word x={553} y={382} color="#fff">publish</Word>
      </motion.g>
    </g>
  );
}

/* ============================================== publish: social calendar */

export function CalendarArt({ play, instant }: SceneProps) {
  // [column, row, channel, state]: state 2 is published, 1 scheduled, 0 planned
  const posts = [[0, 0, 0, 2], [2, 0, 2, 2], [4, 0, 1, 2], [1, 1, 3, 2], [3, 1, 2, 2], [6, 1, 0, 1], [2, 2, 1, 1], [5, 2, 3, 1], [0, 3, 2, 0], [2, 3, 0, 0]];
  const colors = ["#9fb6be", AMBER, GREEN];
  return (
    <svg aria-hidden viewBox="0 0 640 470" className="h-auto w-full">
      <rect x="1" y="1" width="638" height="468" rx="20" fill="#fff" stroke={LINE} />
      <Icon name="calendar" x={34} y={36} s={28} />
      <Word x={56} y={42} anchor="start" size={17}>Social Calendar</Word>
      {CHANNELS.map((c, i) => <Mark key={c} name={c} x={500 + i * 36} y={36} s={28} />)}
      {["planned", "scheduled", "published"].map((t, i) => (
        <g key={t}>
          <rect x={20 + i * 202} y="64" width="196" height="46" rx="12" fill="#f3f9fa" />
          <circle cx={44 + i * 202} cy="87" r="7" fill={colors[i]} />
          <Word x={60 + i * 202} y={92} anchor="start">{t}</Word>
          <rect x={160 + i * 202} y="82" width="38" height="10" rx="5" fill={colors[i]} opacity="0.45" />
        </g>
      ))}
      {Array.from({ length: 28 }, (_, i) => <rect key={i} x={20 + (i % 7) * 86.5} y={124 + Math.floor(i / 7) * 84} width="80" height="78" rx="10" fill="#f6f9fa" stroke="#e6eef1" />)}
      {posts.map(([col, row, c, state], i) => {
        const x = 26 + col * 86.5;
        const y = 132 + row * 84;
        return (
          <motion.g key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={instant ? { duration: 0 } : { duration: 0.45, delay: 0.2 + i * 0.08, ease: EASE }}>
            <rect x={x} y={y} width="68" height="62" rx="9" fill="#fff" stroke={CHANNEL[CHANNELS[c]]} strokeOpacity="0.55" />
            <Mark name={CHANNELS[c]} x={x + 17} y={y + 18} s={24} />
            <circle cx={x + 55} cy={y + 18} r="5.500" fill={colors[state]} />
            <Lines x={x + 7} y={y + 38} widths={[54, 36]} gap={10} />
          </motion.g>
        );
      })}
      {/* a scheduled post (column 5, row 2) turns to published */}
      <motion.g {...loop(play, { opacity: [0, 0, 1, 1, 0] }, { opacity: 0 }, { duration: 4.4, times: [0, 0.4, 0.48, 0.9, 1] })}>
        <circle cx="513.500" cy="318" r="5.500" fill={GREEN} />
        <rect x="458.500" y="300" width="68" height="62" rx="9" fill="none" stroke={GREEN} strokeWidth="3" />
      </motion.g>
      <motion.g {...loop(play, { opacity: [0, 0, 1, 1, 0], y: [8, 8, 0, 0, 0] }, { opacity: 1, y: 0 }, { duration: 4.4, times: [0, 0.45, 0.55, 0.9, 1] })}>
        <rect x="380" y="370" width="224" height="40" rx="20" fill={INK} />
        <Word x={492} y={395} size={12.5} color="#fff">Scheduled to Published</Word>
      </motion.g>
    </svg>
  );
}

/* ============================================== enablement */

export function SessionArt({ name, instant }: { name: string; instant: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 340 210" className="mx-auto h-auto w-full max-w-[400px]">
      {name === "setup" && (
        <g>
          {[["identity", "User roles"], ["docs", "product catalog"], ["calendar", "campaign setup"], ["human", "approval workflow"], ["eye", "Visual User Guide"], ["key", "API credentials"]].map(([icon, label], i) => (
            <In key={label} i={i * 1.4} instant={instant}>
              <rect x={8 + (i % 2) * 166} y={14 + Math.floor(i / 2) * 64} width="158" height="54" rx="13" fill="#fff" stroke="#bfe3ec" />
              <Icon name={icon} x={30 + (i % 2) * 166} y={41 + Math.floor(i / 2) * 64} s={22} />
              <Word x={48 + (i % 2) * 166} y={45 + Math.floor(i / 2) * 64} anchor="start" size={11.5}>{label}</Word>
            </In>
          ))}
        </g>
      )}
      {name === "studio" && (
        <g>
          <In instant={instant}><Creative x={14} y={14} w={96} h={140} play /></In>
          <In i={3} instant={instant}><Creative x={122} y={14} w={96} h={66} tone="amber" /></In>
          <In i={5} instant={instant}>
            <rect x="122" y="88" width="96" height="66" rx="10" fill="#fff" stroke="#bfe3ec" />
            <Lines x={132} y={102} widths={[76, 60, 70, 40]} gap={12} />
          </In>
          <In i={7} instant={instant}>
            <rect x="230" y="14" width="96" height="140" rx="10" fill="#fff" stroke="#bfe3ec" />
            {Array.from({ length: 15 }, (_, i) => <rect key={i} x={238 + (i % 3) * 28} y={24 + Math.floor(i / 3) * 25} width="24" height="20" rx="5" fill={[2, 4, 7, 9, 12].includes(i) ? BR : "#eef5f7"} />)}
          </In>
          <rect x="14" y="166" width="312" height="34" rx="11" fill={INK} />
          <Word x={170} y={188} size={11.5} color="#fff">Social Calendar auto-scheduling</Word>
        </g>
      )}
      {name === "rollout" && (
        <g>
          {(["LinkedIn", "Facebook", "Instagram", "YouTube"] as Channel[]).map((c, i) => (
            <In key={c} i={i * 2.4} instant={instant}>
              <rect x={10 + i * 82} y={140 - i * 30} width="74" height={62 + i * 30} rx="12" fill={i === 0 ? INK : "#d6eff5"} />
              <Mark name={c} x={47 + i * 82} y={112 - i * 30} s={40} />
              <Word x={47 + i * 82} y={188} size={11} color={i === 0 ? "#fff" : INK}>{c}</Word>
            </In>
          ))}
        </g>
      )}
    </svg>
  );
}
