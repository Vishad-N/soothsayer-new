import { SOLUTION_LOGOS, type SolutionKey } from "@/data/solutionsHub";
import { cn } from "@/lib/cn";

/**
 * Isometric illustrations for the solutions index, one per solution, in the site's cyans.
 * Plain server-rendered SVG: the only motion is two CSS classes, switched off for reduced motion.
 */

const CY = "#6fdcf0";
const BR = "#00b4d8";
const PALE = "#d9f5fb";

type P = [number, number, number];
const iso = ([x, y, z]: P) => `${((x - y) * 0.866).toFixed(1)} ${((x + y) * 0.5 - z).toFixed(1)}`;
const poly = (...p: P[]) => `M${p.map(iso).join("L")}Z`;

type Tone = "glass" | "solid" | "bright";
const FACES: Record<Tone, [string, string, string]> = {
  /* top, left, right */
  glass: ["url(#s-glass)", "#0d4a59", "#093844"],
  solid: ["url(#s-top)", "#0f6578", "#0a4655"],
  bright: ["url(#s-lit)", "#0091b3", "#007391"],
};

/** A block with its back-left corner at x,y,z: width w, depth d, height h. */
function Box({ x, y, z = 0, w, d, h, tone = "solid" }: { x: number; y: number; z?: number; w: number; d: number; h: number; tone?: Tone }) {
  const [top, left, right] = FACES[tone];
  const t = z + h;
  return (
    <g strokeLinejoin="round" stroke={PALE} strokeWidth="1">
      <path d={poly([x, y + d, t], [x + w, y + d, t], [x + w, y + d, z], [x, y + d, z])} fill={left} strokeOpacity="0.18" />
      <path d={poly([x + w, y, t], [x + w, y + d, t], [x + w, y + d, z], [x + w, y, z])} fill={right} strokeOpacity="0.14" />
      <path d={poly([x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t])} fill={top} strokeOpacity="0.55" />
    </g>
  );
}

const Flow = ({ d }: { d: string }) => (
  <path d={d} fill="none" stroke={CY} strokeWidth="1.6" strokeDasharray="4 8" strokeLinecap="round" className="sol-flow" />
);

const Floor = ({ y = 70, rx = 170 }: { y?: number; rx?: number }) => (
  <>
    <ellipse cx="0" cy={y} rx={rx} ry={rx * 0.34} fill="url(#s-floor)" />
    <ellipse cx="0" cy={y} rx={rx * 0.9} ry={rx * 0.3} fill="none" stroke={CY} strokeOpacity="0.22" />
  </>
);

/** Gradients shared by every drawing on the page; rendered once. */
export function ArtDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="s-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3fb9d4" /><stop offset="1" stopColor="#12758c" /></linearGradient>
        <linearGradient id="s-lit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f4fd" /><stop offset="1" stopColor="#2fcdea" /></linearGradient>
        <linearGradient id="s-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2596ad" /><stop offset="1" stopColor="#0c4c5c" /></linearGradient>
        <radialGradient id="s-floor"><stop offset="0" stopColor="#00b4d8" stopOpacity="0.38" /><stop offset="1" stopColor="#00b4d8" stopOpacity="0" /></radialGradient>
      </defs>
    </svg>
  );
}

/* three planes: infrastructure, governance, reasoning */
function Augent() {
  return (
    <>
      <Floor y={88} />
      <g transform="translate(0 18)">
        <Box x={-70} y={-70} z={-36} w={140} d={140} h={14} tone="glass" />
        <Box x={-62} y={-62} z={8} w={124} d={124} h={12} tone="solid" />
        <Box x={-52} y={-52} z={52} w={104} d={104} h={10} tone="glass" />
        <g className="sol-float">
          <Box x={-18} y={-18} z={86} w={36} d={36} h={26} tone="bright" />
        </g>
        <Flow d="M-72 -8V44M72 -8V44M0 -34V-52" />
      </g>
    </>
  );
}

/* a shared base carrying applications of different heights */
function Avantiq() {
  return (
    <>
      <Floor y={78} />
      <g transform="translate(0 20)">
        <Box x={-90} y={-60} z={-22} w={180} d={120} h={18} tone="glass" />
        <Box x={-74} y={-44} z={-4} w={38} d={38} h={46} />
        <Box x={-20} y={-44} z={-4} w={38} d={38} h={86} />
        <Box x={34} y={-44} z={-4} w={38} d={38} h={30} />
        <Box x={-46} y={8} z={-4} w={38} d={38} h={28} />
        <g className="sol-float"><Box x={10} y={8} z={8} w={38} d={38} h={46} tone="bright" /></g>
      </g>
    </>
  );
}

/* a shield, scanned, with signals arriving from three sides */
function Prismai() {
  return (
    <>
      <Floor y={82} />
      <g fill="none" stroke={CY}>
        <circle cy="-6" r="92" strokeOpacity="0.14" />
        <circle cy="-6" r="68" strokeOpacity="0.24" />
      </g>
      <Flow d="M-150 -50L-56 -22M150 -56L56 -22M-130 54L-44 22" />
      {[[-150, -50], [150, -56], [-130, 54]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 11}l11 11-11 11-11-11z`} fill="#0d4a59" stroke={CY} strokeWidth="1.4" />
      ))}
      <g className="sol-float">
        <path d="M10 -78L66 -56V-8C66 30 42 56 10 68-22 56-46 30-46-8V-56Z" fill="#083a47" />
        <path d="M0 -82L56 -60V-12C56 26 32 52 0 64-32 52-56 26-56-12V-60Z" fill="url(#s-glass)" stroke={PALE} strokeOpacity="0.7" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M0 -82L-56 -60V-12C-56 26 -32 52 0 64Z" fill={PALE} opacity="0.08" />
        <path d="M-22 -12l16 17 30-34" fill="none" stroke="url(#s-lit)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

/* one piece of content published to four channels */
function Soothmarket() {
  const ends: [number, number][] = [[-132, -54], [132, -54], [-132, 42], [132, 42]];
  return (
    <>
      <Floor y={80} />
      {ends.map(([x, y]) => (
        <Flow key={`${x}${y}`} d={`M${x < 0 ? -44 : 44} -8C${x * 0.6} -8 ${x * 0.6} ${y} ${x} ${y}`} />
      ))}
      {ends.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y + 12})`}>
          <Box x={-17} y={-17} w={34} d={34} h={14} tone={i === 1 ? "bright" : "solid"} />
        </g>
      ))}
      <g className="sol-float">
        <rect x="-38" y="-62" width="88" height="110" rx="12" fill="#083a47" />
        <rect x="-46" y="-68" width="88" height="110" rx="12" fill="url(#s-glass)" stroke={PALE} strokeOpacity="0.65" strokeWidth="1.4" />
        <rect x="-34" y="-55" width="64" height="48" rx="6" fill="url(#s-lit)" />
        <path d="M-10 -42l18 11-18 11z" fill="#064557" />
        <path d="M-34 7H30M-34 19H14M-34 31H22" stroke={PALE} strokeOpacity="0.7" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </>
  );
}

/* stages stepping up, with a gate before the last */
function Soothcrm() {
  return (
    <>
      <Floor y={80} />
      <g transform="translate(-6 8)">
        <Box x={-96} y={4} z={-10} w={46} d={46} h={20} tone="glass" />
        <Box x={-46} y={-22} z={-10} w={46} d={46} h={46} />
        <Box x={4} y={-48} z={-10} w={46} d={46} h={74} />
        <Box x={54} y={-74} z={-10} w={46} d={46} h={106} tone="bright" />
      </g>
      <Flow d="M-108 -8C-66 -42 -20 -54 12 -72S66 -104 92 -112" />
      <g className="sol-float" transform="translate(98 -112)">
        <circle r="17" fill="#083a47" stroke={CY} strokeWidth="1.6" />
        <path d="M-7 0l5 5 9-10" fill="none" stroke={PALE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

/* a globe, a leaf and a rising measure */
function Esg() {
  return (
    <>
      <Floor y={80} />
      <g transform="translate(-48 -8)">
        <circle r="64" fill="url(#s-glass)" stroke={PALE} strokeOpacity="0.6" strokeWidth="1.4" />
        <g fill="none" stroke={PALE} strokeOpacity="0.3">
          <ellipse rx="28" ry="64" />
          <path d="M-64 0H64M-55 -32H55M-55 32H55" />
        </g>
        <path className="sol-float" d="M-24 24C-26 -8 -2 -30 30 -28 30 6 8 28 -24 24ZM-24 24L12 -10" fill="url(#s-lit)" stroke="#064557" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <g transform="translate(78 40)">
        <Box x={-30} y={10} w={24} d={24} h={30} tone="glass" />
        <Box x={0} y={-8} w={24} d={24} h={58} />
        <Box x={30} y={-26} w={24} d={24} h={90} tone="bright" />
      </g>
      <Flow d="M22 -40C52 -66 80 -72 118 -80" />
    </>
  );
}

/* one idea, checked three ways at once, comes out as a case */
function Arcfolios() {
  return (
    <>
      <Floor y={80} />
      {[-62, 0, 62].map((y) => (
        <Flow key={y} d={`M-112 0C-80 0 -76 ${y} -44 ${y}H-20C8 ${y} 8 0 40 0`} />
      ))}
      <g transform="translate(-126 12)"><Box x={-15} y={-15} w={30} d={30} h={26} tone="bright" /></g>
      {[-62, 0, 62].map((y) => (
        <g key={y} transform={`translate(-32 ${y + 8})`}><Box x={-14} y={-14} w={28} d={28} h={12} /></g>
      ))}
      <g className="sol-float">
        <rect x="50" y="-62" width="96" height="124" rx="12" fill="#083a47" />
        <rect x="42" y="-68" width="96" height="124" rx="12" fill="url(#s-glass)" stroke={PALE} strokeOpacity="0.65" strokeWidth="1.4" />
        <rect x="56" y="-53" width="46" height="9" rx="4.5" fill="url(#s-lit)" />
        {[-24, -2, 20, 42].map((y) => (
          <g key={y}>
            <circle cx="62" cy={y - 4} r="6" fill="url(#s-lit)" />
            <path d={`M76 ${y - 4}H122`} stroke={PALE} strokeOpacity="0.7" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </>
  );
}

const DRAWINGS: Record<SolutionKey, () => React.ReactNode> = {
  augent: Augent,
  avantiq: Avantiq,
  prismai: Prismai,
  soothmarket: Soothmarket,
  soothcrm: Soothcrm,
  esg: Esg,
  arcfolios: Arcfolios,
};

export function SolutionArt({ name, className }: { name: SolutionKey; className?: string }) {
  const Drawing = DRAWINGS[name];
  return (
    <svg aria-hidden viewBox="-180 -140 360 270" className={cn("h-full w-full", className)}>
      <Drawing />
    </svg>
  );
}

/** The hero: all seven solutions standing on one foundation, joined to a core. */
export function HubArt({ labels }: { labels: { name: string; key: SolutionKey; href: string }[] }) {
  /* in order of priority: the first stands at the top, the next two beside it */
  const spots: [number, number][] = [[0, -190], [-196, -104], [196, -104], [206, 42], [96, 170], [-96, 170], [-206, 42]];
  return (
    <svg viewBox="-290 -250 580 500" className="h-auto w-full overflow-visible" role="group" aria-label="Soothsayer AI solutions">
      <ellipse aria-hidden cx="0" cy="20" rx="270" ry="190" fill="url(#s-floor)" />
      <g aria-hidden fill="none" stroke={CY}>
        <ellipse rx="196" ry="150" strokeOpacity="0.28" />
        <ellipse rx="112" ry="84" strokeOpacity="0.16" />
      </g>
      <g aria-hidden>
        {spots.map(([x, y]) => <Flow key={`${x}${y}`} d={`M0 0L${x} ${y}`} />)}
        <g transform="translate(0 26)">
          <Box x={-52} y={-52} z={-22} w={104} d={104} h={18} tone="glass" />
          <Box x={-38} y={-38} z={2} w={76} d={76} h={16} />
          <g className="sol-float"><Box x={-20} y={-20} z={34} w={40} d={40} h={34} tone="bright" /></g>
        </g>
      </g>
      {labels.map((l, i) => {
        const [x, y] = spots[i];
        const logo = SOLUTION_LOGOS[l.key];
        return (
          <a key={l.key} href={l.href} aria-label={l.name} className="group outline-none" {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <g transform={`translate(${x} ${y})`}>
              {/* the products with their own logo stand out on white; the rest are drawn on the dark tile */}
              {logo ? (
                <>
                  <rect x="-72" y="-44" width="144" height="94" rx="14" fill="#fff" stroke={BR} strokeWidth="3" className="drop-shadow-[0_0_14px_rgb(0_180_216/0.55)] transition-[fill,stroke] group-hover:fill-[#e6f9fd] group-focus-visible:fill-[#e6f9fd] group-focus-visible:stroke-white" />
                  <image href={logo.light} x="-62" y="-17" width="124" height="40" preserveAspectRatio="xMidYMid meet" />
                </>
              ) : (
                <>
                  <rect x="-72" y="-44" width="144" height="94" rx="14" fill="#07252d" stroke={BR} strokeOpacity="0.5" className="transition-[stroke-opacity,fill] group-hover:fill-[#0b3a46] group-hover:[stroke-opacity:1] group-focus-visible:fill-[#0b3a46] group-focus-visible:stroke-white" />
                  <g transform="translate(0 -9) scale(0.22)">
                    {DRAWINGS[l.key]()}
                  </g>
                  <text y="39" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="600">{l.name}</text>
                </>
              )}
            </g>
          </a>
        );
      })}
    </svg>
  );
}
