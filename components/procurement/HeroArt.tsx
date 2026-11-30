import { box, iso, planeMatrix, type Pt } from "@/lib/iso";

/**
 * Procurement hero: an AI core on a layered plinth, wired to the three stages of
 * the cycle (source to contract, procure to pay, risk and compliance). Isometric,
 * lit from the top left, in the same language as the other hero scenes.
 * Motion is CSS only, so this stays a server component.
 */
const BR = "#00b4d8";
const CY = "#8fe4f4";

const P = (l: Pt[]) => l.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
const xy = ([a, b]: Pt) => `${a.toFixed(1)} ${b.toFixed(1)}`;

function Slab({ cx, cy, z, size, h, tone = "base" }: { cx: number; cy: number; z: number; size: number; h: number; tone?: "base" | "mid" | "lit" }) {
  const b = box(cx - size / 2, cy - size / 2, z, size, size, h);
  const fills = {
    base: { top: "url(#ph-top)", left: "#0c3440", right: "#082731" },
    mid: { top: "url(#ph-top-mid)", left: "#11505f", right: "#0c3c49" },
    lit: { top: "url(#ph-top-lit)", left: "#0090b2", right: "#007390" },
  }[tone];
  return (
    <g strokeLinejoin="round" stroke="#6fdcf0" strokeOpacity="0.28">
      <polygon points={b.left} fill={fills.left} />
      <polygon points={b.right} fill={fills.right} />
      <polygon points={b.top} fill={fills.top} />
    </g>
  );
}

/** Upright glyphs for the three stations, drawn around (0, 0). */
const GLYPHS = {
  // a signed contract
  contract: (
    <g>
      <path d="M-24 -34h32l16 16v52h-48z" fill="url(#ph-paper)" />
      <path d="M8 -34v16h16" fill="#bfeaf4" />
      <path d="M-15 -14h18M-15 -4h30M-15 6h30" stroke="#6b9aa8" strokeWidth="3" />
      <path d="M-15 21c4-9 7 5 11-2s5 4 9-1" stroke="#007d9b" strokeWidth="2.6" fill="none" />
      <circle cx="20" cy="27" r="13" fill={BR} stroke="#d9f5fb" strokeWidth="2" />
      <path d="M14 27l4 4 8-9" stroke="#fff" strokeWidth="3" fill="none" />
    </g>
  ),
  // a payment card with its invoice
  payment: (
    <g>
      <path d="M-18 -36h36v44l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="url(#ph-paper)" />
      <path d="M-9 -25h18M-9 -16h18M-9 -7h10" stroke="#6b9aa8" strokeWidth="3" />
      <rect x="-32" y="-2" width="58" height="38" rx="6" fill="url(#ph-card)" stroke="#d9f5fb" strokeWidth="1.5" />
      <path d="M-32 9h58" stroke="#06232e" strokeWidth="7" />
      <rect x="-24" y="20" width="12" height="9" rx="2" fill="#ecd28c" />
      <path d="M-4 27h22" stroke="#d9f5fb" strokeWidth="3" />
    </g>
  ),
  // a shield standing watch
  shield: (
    <g>
      <path d="M0 -38l30 11v24c0 20-12 33-30 41-18-8-30-21-30-41v-24z" fill="url(#ph-paper)" />
      <path d="M0 -28l21 8v17c0 14-8 24-21 30-13-6-21-16-21-30v-17z" fill="url(#ph-card)" />
      <path d="M-10 -2l7 7 14-15" stroke="#fff" strokeWidth="4.5" fill="none" />
    </g>
  ),
};

const STATIONS: { glyph: keyof typeof GLYPHS; x: number; y: number; delay: number }[] = [
  { glyph: "contract", x: -168, y: -168, delay: 0 },
  { glyph: "payment", x: -52, y: 214, delay: 1.1 },
  { glyph: "shield", x: 214, y: -52, delay: 2.2 },
];

function Station({ glyph, x, y, delay, n }: (typeof STATIONS)[number] & { n: number }) {
  const [sx, sy] = iso(x, y, 22);
  return (
    <g>
      <ellipse cx={sx} cy={sy + 44} rx="92" ry="34" fill="#00b4d8" opacity="0.12" filter="url(#ph-blur)" />
      <Slab cx={x} cy={y} z={-12} size={116} h={16} />
      <Slab cx={x} cy={y} z={8} size={92} h={10} tone="mid" />
      <g transform={planeMatrix(sx, sy + 4)}>
        <circle r="30" fill="none" stroke={CY} strokeWidth="2" opacity="0.7" />
        <circle r="19" fill={BR} opacity="0.25" className="animate-glow" style={{ animationDelay: `${delay}s` }} />
      </g>
      {/* light standing between the tile and its glyph */}
      <path d={`M${sx - 26} ${sy + 2}L${sx - 34} ${sy - 62}H${sx + 34}L${sx + 26} ${sy + 2}Z`} fill="url(#ph-beam)" className="animate-beam" />
      <g transform={`translate(${sx.toFixed(1)} ${(sy - 62).toFixed(1)})`}>
        <g className="animate-float" style={{ animationDelay: `${delay}s` }} strokeLinecap="round" strokeLinejoin="round">
          {GLYPHS[glyph]}
          <g transform="translate(-36 -40)">
            <circle r="14" fill="#06232e" stroke={CY} strokeWidth="1.5" />
            <text y="5" textAnchor="middle" fontSize="14" fontWeight="600" fill="#d9f5fb" fontFamily="var(--font-display)">{n}</text>
          </g>
        </g>
      </g>
    </g>
  );
}

export function ProcurementHeroArt({ className }: { className?: string }) {
  const core: Pt = iso(0, 0, 0);
  const [cx, cy] = iso(0, 0, 104);
  const cube = box(-31, -31, 74, 62, 62, 58);
  return (
    <svg viewBox="-320 -332 640 542" className={className} role="img" aria-label="An AI core connected to three procurement stages: source to contract, procure to pay, and risk and compliance">
      <defs>
        <linearGradient id="ph-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a5766" />
          <stop offset="1" stopColor="#0c3541" />
        </linearGradient>
        <linearGradient id="ph-top-mid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2c7f93" />
          <stop offset="1" stopColor="#145262" />
        </linearGradient>
        <linearGradient id="ph-top-lit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7fe3f6" />
          <stop offset="1" stopColor="#00a6c9" />
        </linearGradient>
        <linearGradient id="ph-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d7eef4" />
        </linearGradient>
        <linearGradient id="ph-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22c6e6" />
          <stop offset="1" stopColor="#0083a4" />
        </linearGradient>
        <linearGradient id="ph-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6fdcf0" stopOpacity="0.4" />
          <stop offset="1" stopColor="#6fdcf0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ph-halo">
          <stop offset="0" stopColor="#6fdcf0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#6fdcf0" stopOpacity="0" />
        </radialGradient>
        <filter id="ph-blur" x="-60%" y="-120%" width="220%" height="340%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* orbit rings on the ground plane */}
      <g transform={planeMatrix(core[0], core[1], -12)} fill="none" stroke={CY}>
        <circle r="236" strokeOpacity="0.2" strokeDasharray="2 10" />
        <circle r="300" strokeOpacity="0.09" />
        <circle r="150" strokeOpacity="0.14" />
      </g>

      {/* conduits from the core to each station, with light travelling along them */}
      {STATIONS.map((s) => {
        const d = `M${xy(core)}L${xy(iso(s.x, s.y, 0))}`;
        return (
          <g key={s.glyph} fill="none" strokeLinecap="round">
            <path d={d} stroke="#6fdcf0" strokeOpacity="0.14" strokeWidth="14" />
            <path d={d} stroke={CY} strokeOpacity="0.85" strokeWidth="2.5" strokeDasharray="3 9" className="animate-dash" />
          </g>
        );
      })}

      {/* the far station sits behind the core */}
      <Station {...STATIONS[0]} n={1} />

      {/* core plinth */}
      <ellipse cx={core[0]} cy={core[1] + 52} rx="150" ry="52" fill="#00b4d8" opacity="0.2" filter="url(#ph-blur)" />
      <Slab cx={0} cy={0} z={-12} size={176} h={22} />
      <Slab cx={0} cy={0} z={18} size={134} h={14} tone="mid" />
      <Slab cx={0} cy={0} z={40} size={94} h={12} tone="lit" />

      {/* the AI cube */}
      <circle cx={cx} cy={cy} r="96" fill="url(#ph-halo)" className="animate-glow" />
      <g className="animate-float" style={{ animationDuration: "7s" }}>
        <g strokeLinejoin="round" stroke="#d9f5fb" strokeOpacity="0.7" strokeWidth="1.4">
          <polygon points={cube.left} fill="#0a8fb0" fillOpacity="0.92" />
          <polygon points={cube.right} fill="#056c87" fillOpacity="0.94" />
          <polygon points={cube.top} fill="url(#ph-top-lit)" />
        </g>
        <g transform={planeMatrix(...iso(0, 0, 132))} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
          <path d="M-16 0L0 -16L16 0L0 16ZM0 -16V16M-16 0H16" strokeOpacity="0.8" />
          <circle r="4.5" fill="#fff" stroke="none" />
          {[[-16, 0], [16, 0], [0, -16], [0, 16]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="3.2" fill="#fff" stroke="none" />)}
        </g>
        <polygon points={P([iso(-31, 31, 92), iso(31, 31, 92), iso(31, -31, 92)])} fill="none" stroke="#d9f5fb" strokeOpacity="0.45" />
      </g>

      <Station {...STATIONS[1]} n={2} />
      <Station {...STATIONS[2]} n={3} />

      {/* data motes lifting off the core */}
      {[[-44, -112, 0], [38, -126, 1.2], [12, -150, 2.3], [-18, -138, 3.1]].map(([a, b, d]) => (
        <circle key={d} cx={a} cy={b} r="2.8" fill={CY} className="animate-rise" style={{ animationDelay: `${d}s` }} />
      ))}
    </svg>
  );
}
