/*
 * Animated line art for the "When you need this" cards, dealt out by page and position.
 * Everything is drawn in currentColor, and every movement is a CSS animation behind
 * motion-safe, so visitors who ask for reduced motion get a still drawing.
 */

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const delay = (s: number) => ({ animationDelay: `${-s}s` });
const spin = "origin-center [transform-box:view-box] motion-safe:animate-[scene-spin_var(--t)_linear_infinite]";
const flow = "motion-safe:animate-[scene-flow_2.4s_linear_infinite]";
const pulse = "motion-safe:animate-[scene-pulse_2.8s_ease-in-out_infinite]";
const float = "motion-safe:animate-[scene-float_4s_ease-in-out_infinite]";

/** Satellites circling a core. */
function Orbit() {
  return (
    <>
      {[34, 60, 86].map((r, i) => (
        <g key={r} className={spin} style={{ "--t": `${9 + i * 6}s` } as React.CSSProperties}>
          <circle cx="200" cy="90" r={r} {...line} strokeOpacity={0.5 - i * 0.12} strokeDasharray={i ? "3 7" : undefined} />
          <circle cx={200 + r} cy="90" r={6 - i} fill="currentColor" />
          {i === 1 && <circle cx={200 - r} cy="90" r="3.500" fill="currentColor" opacity="0.7" />}
        </g>
      ))}
      <circle cx="200" cy="90" r="20" fill="currentColor" opacity="0.2" className={pulse} />
      <circle cx="200" cy="90" r="10" fill="currentColor" />
    </>
  );
}

/** A network with signals running along its links. */
function Network() {
  const n = [[60, 50], [60, 130], [150, 90], [240, 40], [240, 140], [340, 90]];
  const links = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]];
  return (
    <>
      {links.map(([a, b], i) => {
        const d = `M${n[a]}C${(n[a][0] + n[b][0]) / 2} ${n[a][1]} ${(n[a][0] + n[b][0]) / 2} ${n[b][1]} ${n[b]}`;
        return (
          <g key={i}>
            <path d={d} {...line} strokeOpacity="0.3" />
            <path d={d} {...line} strokeWidth="3" pathLength="100" strokeDasharray="12 88" className={flow} style={delay(i * 0.4)} />
          </g>
        );
      })}
      {n.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="15" fill="currentColor" opacity="0.18" className={pulse} style={delay(i * 0.45)} />
          <circle cx={x} cy={y} r="6" fill="currentColor" />
        </g>
      ))}
    </>
  );
}

/** Isometric plates hovering over one another. */
function Layers() {
  return (
    <>
      <path d="M200 20V165" {...line} strokeDasharray="3 8" className={flow} />
      {[118, 84, 50].map((y, i) => (
        <g key={y} className={float} style={delay(i * 0.7)}>
          <path d={`M200 ${y - 34}L290 ${y}L200 ${y + 34}L110 ${y}Z`} fill="currentColor" fillOpacity={0.08 + i * 0.07} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d={`M110 ${y}v9L200 ${y + 43}L290 ${y + 9}v-9`} {...line} strokeOpacity="0.45" />
          {i === 2 && <path d={`M200 ${y - 14}L237 ${y}L200 ${y + 14}L163 ${y}Z`} fill="currentColor" />}
        </g>
      ))}
    </>
  );
}

/** A radar sweep picking out points. */
function Radar() {
  return (
    <>
      {[28, 52, 78].map((r) => <circle key={r} cx="200" cy="90" r={r} {...line} strokeOpacity="0.3" />)}
      <path d="M110 90H290M200 6V174" {...line} strokeOpacity="0.2" />
      <g className={spin} style={{ "--t": "5s" } as React.CSSProperties}>
        <path d="M200 90L278 90A78 78 0 0 0 255 35Z" fill="currentColor" opacity="0.22" />
        <path d="M200 90H278" {...line} strokeWidth="2.4" />
      </g>
      {[[236, 62], [164, 118], [222, 132], [158, 58]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="currentColor" className={pulse} style={delay(i * 0.7)} />
      ))}
    </>
  );
}

/** Bars rising and falling under a travelling trend line. */
function Signal() {
  const h = [44, 70, 52, 96, 64, 118, 88, 134];
  const trend = "M62 120L102 96L142 108L182 68L222 92L262 46L302 70L342 26";
  return (
    <>
      <path d="M40 165H364" {...line} strokeOpacity="0.35" />
      {h.map((v, i) => (
        <rect key={i} x={50 + i * 40} y={165 - v} width="24" height={v} rx="4" fill="currentColor" opacity="0.2" className="origin-bottom [transform-box:fill-box] motion-safe:animate-[scene-bar_3.2s_ease-in-out_infinite]" style={delay(i * 0.35)} />
      ))}
      <path d={trend} {...line} strokeOpacity="0.4" />
      <path d={trend} {...line} strokeWidth="3.500" pathLength="100" strokeDasharray="18 82" className={flow} />
      <circle cx="342" cy="26" r="6" fill="currentColor" className={pulse} />
    </>
  );
}

/** A narrowing funnel with drops falling through it. */
function Funnel() {
  return (
    <>
      {[[26, 150], [66, 108], [106, 66], [146, 30]].map(([y, w], i) => (
        <ellipse key={y} cx="200" cy={y} rx={w} ry={w / 9} {...line} strokeOpacity={0.35 + i * 0.18} />
      ))}
      <path d="M50 26L170 146M350 26L230 146" {...line} strokeOpacity="0.25" />
      {[160, 200, 240].map((x, i) => (
        <path key={x} d={`M${x} 14L200 168`} {...line} strokeWidth="4" pathLength="100" strokeDasharray="6 94" className={flow} style={delay(i * 0.8)} />
      ))}
    </>
  );
}

/** A route climbing through milestones. */
function Route() {
  const path = "M40 150C100 150 90 96 150 96S210 128 250 84S300 40 360 34";
  return (
    <>
      <path d={path} {...line} strokeOpacity="0.35" strokeDasharray="2 8" />
      <path d={path} {...line} strokeWidth="3.5" pathLength="100" strokeDasharray="22 78" className={flow} />
      {[[40, 150], [150, 96], [250, 84], [360, 34]].map(([x, y], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r="14" fill="currentColor" opacity="0.18" className={pulse} style={delay(i * 0.6)} />
          <circle cx={x} cy={y} r="5.5" fill="currentColor" />
        </g>
      ))}
      <path d="M360 34V8L384 15L360 22" {...line} fill="currentColor" />
    </>
  );
}

/** A field of cells lighting up in a diagonal wave. */
function Grid() {
  return (
    <>
      {Array.from({ length: 36 }, (_, i) => {
        const [c, r] = [i % 9, Math.floor(i / 9)];
        return <rect key={i} x={65 + c * 31} y={29 + r * 31} width="22" height="22" rx="5" fill="currentColor" className={pulse} style={delay((8 - c + r) * 0.22)} />;
      })}
    </>
  );
}

/** Two toothed wheels turning against each other. */
function Gears() {
  return (
    <>
      {[[158, 96, 52, 14], [258, 72, 36, 9]].map(([x, y, r, t], i) => (
        <g key={x} className="[transform-box:fill-box] origin-center motion-safe:animate-[scene-spin_var(--t)_linear_infinite]" style={{ "--t": `${t}s`, animationDirection: i ? "reverse" : "normal" } as React.CSSProperties}>
          <circle cx={x} cy={y} r={r} {...line} strokeWidth="11" strokeLinecap="butt" strokeDasharray={`${(Math.PI * r) / 10} ${(Math.PI * r) / 10}`} opacity="0.4" />
          <circle cx={x} cy={y} r={r - 8} {...line} />
          <path d={`M${x - r + 8} ${y}H${x + r - 8}M${x} ${y - r + 8}V${y + r - 8}`} {...line} strokeOpacity="0.4" />
          <circle cx={x} cy={y} r="8" fill="currentColor" />
        </g>
      ))}
    </>
  );
}

/** A shield with checks arriving around it. */
function Shield() {
  const shield = "M200 18L262 42V90C262 128 236 152 200 166C164 152 138 128 138 90V42Z";
  return (
    <>
      <path d={shield} fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d={shield} {...line} strokeWidth="3.5" pathLength="100" strokeDasharray="20 80" className={flow} />
      <path d="M174 90L193 109L228 72" {...line} strokeWidth="7" />
      {[[80, 52], [96, 130], [316, 46], [304, 128]].map(([x, y], i) => (
        <g key={x} className={float} style={delay(i * 0.9)}>
          <circle cx={x} cy={y} r="14" {...line} strokeOpacity="0.45" />
          <path d={`M${x - 6} ${y}l4 4l8 -8`} {...line} strokeWidth="2.2" />
        </g>
      ))}
    </>
  );
}

/** Waves running across the card. */
function Wave() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const d = `M20 ${48 + i * 28}c30 -34 60 -34 90 0s60 34 90 0s60 -34 90 0s60 34 90 0`;
        return (
          <g key={i}>
            <path d={d} {...line} strokeOpacity={0.2 + i * 0.12} />
            <path d={d} {...line} strokeWidth="3.5" pathLength="100" strokeDasharray="10 90" className={flow} style={delay(i * 0.5)} />
          </g>
        );
      })}
    </>
  );
}

/** One source branching out into many. */
function Branch() {
  return (
    <>
      {[24, 58, 90, 122, 156].map((y, i) => {
        const d = `M70 90C170 90 200 ${y} 320 ${y}`;
        return (
          <g key={y}>
            <path d={d} {...line} strokeOpacity="0.3" />
            <path d={d} {...line} strokeWidth="3" pathLength="100" strokeDasharray="14 86" className={flow} style={delay(i * 0.45)} />
            <rect x="320" y={y - 8} width="30" height="16" rx="5" fill="currentColor" className={pulse} style={delay(i * 0.5)} />
          </g>
        );
      })}
      <circle cx="70" cy="90" r="24" fill="currentColor" opacity="0.2" className={pulse} />
      <circle cx="70" cy="90" r="12" fill="currentColor" />
    </>
  );
}

/** A target with rings closing in on the centre. */
function Target() {
  return (
    <>
      {[76, 52, 28].map((r, i) => (
        <circle key={r} cx="200" cy="90" r={r} {...line} strokeWidth={1.4 + i} className={pulse} style={delay(i * 0.5)} />
      ))}
      <circle cx="200" cy="90" r="9" fill="currentColor" />
      <path d="M92 90H140M260 90H308M200 2V32M200 148V178" {...line} strokeOpacity="0.4" />
      <g className={float}>
        <path d="M206 84L286 30" {...line} strokeWidth="3.5" />
        <path d="M206 84l5 -17l12 17z" fill="currentColor" />
        <path d="M286 30l4 -17M286 30l18 -2" {...line} strokeWidth="2.4" />
      </g>
    </>
  );
}

/** A loop that keeps coming back round. */
function Loop() {
  const d = "M200 90C240 30 330 30 330 90S240 150 200 90S70 30 70 90S160 150 200 90Z";
  return (
    <>
      <path d={d} {...line} strokeWidth="14" strokeOpacity="0.14" />
      <path d={d} {...line} strokeOpacity="0.45" />
      <path d={d} {...line} strokeWidth="5" pathLength="100" strokeDasharray="16 34" className={flow} />
      {[[70, 90], [200, 90], [330, 90]].map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r="7" fill="currentColor" className={pulse} style={delay(i * 0.8)} />
      ))}
    </>
  );
}

/** Pages stacked and being scanned. */
function Documents() {
  return (
    <>
      {[[112, 34], [156, 22], [200, 10]].map(([x, y], i) => (
        <g key={x} className={float} style={delay(i * 0.8)}>
          <rect x={x} y={y + 12} width="88" height="116" rx="8" fill="currentColor" fillOpacity={0.07 + i * 0.05} stroke="currentColor" strokeWidth="1.4" />
          {[36, 54, 72, 90].map((dy, k) => (
            <path key={dy} d={`M${x + 14} ${y + dy}h${k % 2 ? 40 : 60}`} {...line} strokeWidth="3" pathLength="100" strokeDasharray="60 40" className={flow} style={delay(i + k * 0.3)} />
          ))}
        </g>
      ))}
    </>
  );
}

/* Fifteen drawings. Each page starts at its own point in the list, so no two pages deal the same
   run of them. The step of five, nudged every third page, gives 14 different starting points. */
const SCENES = [Network, Orbit, Layers, Radar, Signal, Funnel, Route, Grid, Gears, Shield, Wave, Branch, Target, Loop, Documents];

export function CardScene({ page, index, className }: { page: number; index: number; className?: string }) {
  const Scene = SCENES[(page * 5 + Math.floor(page / 3) + index) % SCENES.length];
  return (
    <svg aria-hidden viewBox="0 0 400 180" className={className}>
      <Scene />
    </svg>
  );
}
