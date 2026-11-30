"use client";

import { AnimatePresence, motion } from "framer-motion";
import { EASE, Ico } from "../kit";
import { ThinkingOrb } from "./ThinkingOrb";

/**
 * The hero scene. One orb, three beats that follow the headline:
 *   0 Retrieve  - text, tables, images and audio stream into the orb
 *   1 Automate  - it works harder and settles on one of several paths
 *   2 Execute   - checked actions leave it
 * Underneath, the three model providers: the choice changes, the orb stays.
 */
const C = { x: 320, y: 232 };
const MINT = "#7ff0c4";

const SOURCES = [
  { icon: "text", label: "Text", x: 62, y: 96 },
  { icon: "table", label: "Tables", x: 40, y: 186 },
  { icon: "image", label: "Images", x: 40, y: 278 },
  { icon: "audio", label: "Audio", x: 62, y: 368 },
];
const PATHS = [{ x: 468, y: 88 }, { x: 540, y: 232 }, { x: 468, y: 376 }];
const ACTIONS = [{ y: 126, w: 74 }, { y: 232, w: 58 }, { y: 338, w: 66 }];
const MODELS = ["Azure OpenAI", "Anthropic Claude", "Google Gemini"];

/** Curve from a point on the left into the edge of the orb. */
const intake = (x: number, y: number) => `M${x + 26} ${y}C${x + 120} ${y} ${C.x - 170} ${C.y + (y - C.y) * 0.25} ${C.x - 96} ${C.y + (y - C.y) * 0.18}`;

/** A bead of light travelling along a path. */
function Bead({ d, delay, dur, color, size = 4 }: { d: string; delay: number; dur: number; color: string; size?: number }) {
  return (
    <circle r={size} fill={color} opacity="0">
      <animateMotion path={d} dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.25 1" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
    </circle>
  );
}

export function HeroOrb({ beat, play, seen }: { beat: number; play: boolean; seen: boolean }) {
  return (
    <svg viewBox="0 0 640 520" className="h-auto w-full" role="img" aria-label="A thinking orb: text, tables, images and audio flow in, a decision is made, and checked actions flow out, with a choice of three model providers">
      <defs>
        <linearGradient id="ho-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* quiet orbit lines around the orb */}
      <g fill="none" stroke="#6fdcf0">
        <ellipse cx={C.x} cy={C.y} rx="168" ry="58" strokeOpacity="0.22" transform={`rotate(-18 ${C.x} ${C.y})`} />
        <ellipse cx={C.x} cy={C.y} rx="182" ry="50" strokeOpacity="0.14" transform={`rotate(32 ${C.x} ${C.y})`} />
        <circle cx={C.x} cy={C.y} r="154" strokeOpacity="0.1" strokeDasharray="2 9" />
      </g>
      {play && (
        <g fill="#d9f5fb">
          <g transform={`rotate(-18 ${C.x} ${C.y})`}><circle r="3.500"><animateMotion dur="7s" repeatCount="indefinite" path={`M${C.x - 168} ${C.y}a168 58 0 1 0 336 0a168 58 0 1 0 -336 0`} /></circle></g>
          <g transform={`rotate(32 ${C.x} ${C.y})`}><circle r="2.500" opacity="0.8"><animateMotion dur="11s" repeatCount="indefinite" path={`M${C.x + 182} ${C.y}a182 50 0 1 0 -364 0a182 50 0 1 0 364 0`} /></circle></g>
        </g>
      )}

      {/* ---------------------------------------------- knowledge going in */}
      {SOURCES.map((s, i) => (
        <motion.g key={s.label} initial={{ opacity: 0, x: -26 }} animate={seen ? { opacity: beat === 0 ? 1 : 0.38, x: 0 } : undefined} transition={{ duration: 0.55, delay: beat === 0 ? i * 0.07 : 0, ease: EASE }}>
          <path d={intake(s.x, s.y)} fill="none" stroke="#6fdcf0" strokeOpacity={beat === 0 ? 0.45 : 0.18} strokeWidth="1.4" />
          {play && beat === 0 && [0, 1, 2].map((k) => <Bead key={k} d={intake(s.x, s.y)} delay={i * 0.18 + k * 0.52} dur={1.55} color="#d9f5fb" size={k ? 2.8 : 4.2} />)}
          <rect x={s.x - 26} y={s.y - 26} width="52" height="52" rx="15" fill="url(#ho-card)" stroke="#6fdcf0" strokeOpacity={beat === 0 ? 0.85 : 0.4} />
          <g transform={`translate(${s.x - 14} ${s.y - 14})`} color="#d9f5fb"><svg width="28" height="28"><Ico name={s.icon} className="size-full" /></svg></g>
          <text x={s.x} y={s.y + 42} textAnchor="middle" fontSize="12.500" fill="#d9f5fb" opacity="0.85" className="max-sm:hidden">{s.label}</text>
        </motion.g>
      ))}

      {/* ---------------------------------------------------- the decision */}
      <AnimatePresence>
        {beat === 1 && (
          <motion.g key="decide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            {PATHS.map((p, i) => {
              const d = `M${C.x + 78} ${C.y + (p.y - C.y) * 0.34}Q${C.x + 130} ${C.y + (p.y - C.y) * 0.8} ${p.x} ${p.y}`;
              const chosen = i === 1;
              return (
                <g key={p.y}>
                  <motion.path d={d} fill="none" stroke={chosen ? MINT : "#6fdcf0"} strokeWidth={chosen ? 3.4 : 1.6} strokeDasharray={chosen ? undefined : "4 7"}
                    initial={{ pathLength: chosen ? 0 : 1, opacity: 1 }} animate={chosen ? { pathLength: 1 } : { opacity: [1, 1, 0.28] }}
                    transition={chosen ? { duration: 0.8, delay: 1.1, ease: EASE } : { duration: 1.9, times: [0, 0.6, 1] }} />
                  <motion.g initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: chosen ? [0.6, 1, 1, 1.18] : 1, opacity: chosen ? 1 : [0, 1, 1, 0.35] }}
                    transition={{ duration: chosen ? 2 : 1.9, delay: i * 0.1, times: [0, 0.2, 0.62, 1] }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                    <circle cx={p.x} cy={p.y} r="17" fill={chosen ? "#0b4a3c" : "#0b2f38"} stroke={chosen ? MINT : "#6fdcf0"} strokeWidth="2" />
                    <circle cx={p.x} cy={p.y} r="5" fill={chosen ? MINT : "#6fdcf0"} />
                  </motion.g>
                </g>
              );
            })}
          </motion.g>
        )}
      </AnimatePresence>

      {/* --------------------------------------------------- actions going out */}
      <AnimatePresence>
        {beat === 2 && (
          <motion.g key="act" exit={{ opacity: 0, transition: { duration: 0.25 } }}>
            {ACTIONS.map((a, i) => {
              const d = `M${C.x + 90} ${C.y + (a.y - C.y) * 0.2}C${C.x + 150} ${C.y + (a.y - C.y) * 0.3} 440 ${a.y} 486 ${a.y}`;
              return (
                <g key={a.y}>
                  <motion.path d={d} fill="none" stroke={MINT} strokeOpacity="0.6" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, delay: i * 0.18, ease: EASE }} />
                  {play && <Bead d={d} delay={0} dur={1.2} color={MINT} />}
                  <motion.g initial={{ opacity: 0, x: -34 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.3 + i * 0.18, ease: EASE }}>
                    <rect x="486" y={a.y - 30} width="128" height="60" rx="15" fill="url(#ho-card)" stroke={MINT} strokeOpacity="0.75" />
                    <rect x="534" y={a.y - 13} width={a.w - 8} height="7" rx="3.500" fill="#d9f5fb" opacity="0.9" />
                    <rect x="534" y={a.y + 5} width={a.w - 28} height="6" rx="3" fill="#d9f5fb" opacity="0.4" />
                    <circle cx="510" cy={a.y} r="14" fill="#0e9f79" />
                    <motion.path d={`M503.500 ${a.y}l4.500 4.500 8-9`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.75 + i * 0.18 }} />
                  </motion.g>
                </g>
              );
            })}
          </motion.g>
        )}
      </AnimatePresence>

      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={seen ? { opacity: 1, scale: 1 } : undefined} transition={{ duration: 0.9, ease: EASE }} style={{ transformOrigin: `${C.x}px ${C.y}px`, transformBox: "view-box" }}>
        <ThinkingOrb cx={C.x} cy={C.y} r={90} play={play} energy={beat === 1 ? 2.6 : 1} />
      </motion.g>

      {/* ------------------------------------------- your choice of models */}
      <motion.g initial={{ opacity: 0, y: 18 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.6, delay: 0.5, ease: EASE }}>
        <path d={`M${C.x} ${C.y + 100}V438`} stroke="#6fdcf0" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="3 7" className={play ? "animate-dash" : undefined} />
        <rect x="96" y="438" width="448" height="56" rx="28" fill="#071f28" stroke="#6fdcf0" strokeOpacity="0.4" />
        <motion.rect y="445" width="140" height="42" rx="21" fill="#00b4d8" fillOpacity="0.22" stroke="#6fdcf0" initial={false} animate={{ x: 104 + beat * 146 }} transition={{ type: "spring", duration: 0.7, bounce: 0.18 }} />
        {MODELS.map((m, i) => (
          <text key={m} x={174 + i * 146} y="471" textAnchor="middle" fontSize="13.500" fontWeight="600" fill={i === beat ? "#fff" : "#9fd7e4"} fontFamily="var(--font-sans)">{m}</text>
        ))}
      </motion.g>
    </svg>
  );
}
