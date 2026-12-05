import { cn } from "@/lib/cn";

/*
 * Quiet background drawings for the capability pages. Decorative only: hidden from screen readers,
 * never clickable, kept to the margins of each band so no words sit on a busy line.
 * All motion is CSS (see "capability section art" in globals.css), only runs when the visitor has
 * not asked for reduced motion, and stops off screen (see components/ui/PauseOffscreen).
 */

const delay = (s: number) => ({ animationDelay: `${s}s` });

/** A faint line with a short bead of light running along it. */
function Flow({ d, at = 0, dur = 7 }: { d: string; at?: number; dur?: number }) {
  return (
    <>
      <path d={d} opacity="0.4" />
      <path d={d} pathLength={100} className="art-pulse" strokeWidth="3" strokeDasharray="4 96" style={{ animationDelay: `${at}s`, animationDuration: `${dur}s` }} />
    </>
  );
}

function Node({ x, y, r = 4, at = 0 }: { x: number; y: number; r?: number; at?: number }) {
  return <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" className="art-blink" style={delay(at)} />;
}

function Svg({ box, className, children }: { box: string; className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox={box} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className={cn("absolute", className)}>
      {children}
    </svg>
  );
}

/* ------------------------------------------- hero: one per capability --- */

const layer = (y: number) => `M300 ${y}L520 ${y + 70}L300 ${y + 140}L80 ${y + 70}Z`;

const HEROES: Record<string, React.ReactNode> = {
  /* a route climbing past waypoints to a destination */
  "ai-strategy-transformation": (
    <>
      <Flow d="M20 430C120 420 120 330 210 320S300 360 370 270S420 140 560 90" dur={9} />
      <Flow d="M20 470C170 480 250 430 330 440S470 400 580 300" at={2} dur={11} />
      <Node x={210} y={320} at={0.4} />
      <Node x={370} y={270} at={1.2} />
      <Node x={560} y={90} r={7} at={2} />
      <circle cx="560" cy="90" r="22" className="art-ring" />
      <circle cx="560" cy="90" r="22" className="art-ring" style={delay(2)} />
    </>
  ),
  /* stacked data layers with records rising through them */
  "data-ai-foundations": (
    <>
      {[330, 230, 130, 30].map((y, i) => (
        <g key={y} className="art-float" style={delay(i * 0.7)}>
          <path d={layer(y)} opacity={0.9 - i * 0.12} />
          <path d={`M190 ${y + 35}L410 ${y + 105}M410 ${y + 35}L190 ${y + 105}`} opacity="0.3" />
        </g>
      ))}
      <Flow d="M140 470V80" dur={6} />
      <Flow d="M300 500V40" at={2} dur={7} />
      <Flow d="M460 470V80" at={4} dur={8} />
    </>
  ),
  /* a page of text turning into answers */
  "generative-ai-solutions": (
    <>
      <path d="M60 90H220L260 130V420H60Z" />
      <path d="M220 90V130H260" />
      {[170, 205, 240, 275, 310, 345, 380].map((y, i) => (
        <path key={y} d={`M90 ${y}H${i % 3 === 2 ? 180 : 230}`} className="art-blink" style={delay(i * 0.35)} />
      ))}
      <Flow d="M260 180C350 180 360 100 470 100" dur={6} />
      <Flow d="M260 255H490" at={1.5} dur={6} />
      <Flow d="M260 330C350 330 360 420 470 420" at={3} dur={6} />
      {[
        [500, 100],
        [525, 255],
        [500, 420],
      ].map(([x, y], i) => (
        <path key={y} d={`M${x} ${y - 28}Q${x + 5} ${y - 5} ${x + 28} ${y}Q${x + 5} ${y + 5} ${x} ${y + 28}Q${x - 5} ${y + 5} ${x - 28} ${y}Q${x - 5} ${y - 5} ${x} ${y - 28}Z`} className="art-blink" style={delay(i)} />
      ))}
    </>
  ),
  /* agents passing work to one another */
  "agentic-ai": (
    <>
      <Flow d="M300 250L120 110" dur={5} />
      <Flow d="M300 250L490 90" at={1} dur={5} />
      <Flow d="M300 250L520 350" at={2} dur={5} />
      <Flow d="M300 250L110 380" at={3} dur={5} />
      <Flow d="M120 110L490 90L520 350L300 470L110 380Z" dur={14} />
      {[
        [120, 110],
        [490, 90],
        [520, 350],
        [300, 470],
        [110, 380],
      ].map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="18" />
          <Node x={x} y={y} r={6} at={i * 0.6} />
        </g>
      ))}
      <circle cx="300" cy="250" r="46" />
      <circle cx="300" cy="250" r="66" strokeDasharray="6 12" className="art-spin" />
      <Node x={300} y={250} r={10} />
    </>
  ),
  /* live monitoring traces swept by a scan line */
  "ai-reliability-llmops": (
    <>
      {[90, 200, 310, 420].map((y) => (
        <path key={y} d={`M20 ${y + 40}H580`} strokeDasharray="2 10" opacity="0.5" />
      ))}
      <Flow d="M20 110H120L140 70L165 150L185 110H330L350 90L370 110H580" dur={6} />
      <Flow d="M20 220C90 190 130 250 200 220S320 190 390 220S500 250 580 215" at={1.5} dur={8} />
      <Flow d="M20 340H220L245 280L275 380L300 340H580" at={3} dur={7} />
      <Flow d="M20 450L100 430L180 445L260 410L340 425L420 395L500 405L580 380" at={2} dur={9} />
      <path d="M40 50V470" opacity="0.6" className="art-sweep" />
    </>
  ),
  /* a shield inside rings of controls, under review */
  "responsible-ai-governance": (
    <>
      <circle cx="300" cy="260" r="230" strokeDasharray="3 14" className="art-spin" />
      <circle cx="300" cy="260" r="180" opacity="0.5" />
      <circle cx="300" cy="260" r="150" strokeDasharray="60 30" className="art-spin-back" />
      <path d="M300 140L400 176V260C400 322 360 364 300 384C240 364 200 322 200 260V176Z" />
      <Flow d="M300 140L400 176V260C400 322 360 364 300 384C240 364 200 322 200 260V176Z" dur={8} />
      <path d="M255 262L288 295L350 227" strokeWidth="3" className="art-blink" />
      <Node x={300} y={30} />
      <Node x={530} y={260} at={1.1} />
      <Node x={70} y={260} at={2.2} />
    </>
  ),
};

/** Sits behind the whole hero; strongest on the right, where there are no words. */
export function HeroDrawing({ slug }: { slug: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden text-brand-300">
      <Svg box="0 0 600 520" className="-right-24 bottom-0 w-[420px] opacity-[0.14] sm:-right-16 sm:w-[620px] sm:opacity-[0.2] lg:right-[-4%] lg:top-1/2 lg:bottom-auto lg:w-[760px] lg:-translate-y-1/2 lg:opacity-[0.34]">
        {HEROES[slug]}
      </Svg>
    </div>
  );
}

/* ------------------------------------------------------- the sections --- */

function Layer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {children}
    </div>
  );
}

/* the band beside a left-aligned heading: faint on phones, where the heading runs the full width */
const CORNER = "right-0 top-0 w-[260px] opacity-25 sm:w-[420px] sm:opacity-40 lg:w-[560px] lg:opacity-60";

/** "When you need this": systems that nearly connect, and don't. */
export function WhenArt() {
  return (
    <Layer className="text-brand">
      <Svg box="0 0 560 220" className={CORNER}>
        <g strokeDasharray="5 9" className="art-march">
          <path d="M40 60L150 90M205 104L290 70" />
          <path d="M290 70L380 120M425 142L510 100" />
          <path d="M150 90L215 150M255 175L350 185" />
        </g>
        {[
          [40, 60],
          [150, 90],
          [290, 70],
          [380, 120],
          [510, 100],
          [350, 185],
        ].map(([x, y], i) => (
          <g key={x + y} className="art-float" style={delay(i * 0.8)}>
            <circle cx={x} cy={y} r="11" />
            <circle cx={x} cy={y} r="3.5" fill="currentColor" stroke="none" />
          </g>
        ))}
        <path d="M172 90l14 14m0-14l-14 14M398 124l14 14m0-14l-14 14" className="art-blink" />
      </Svg>
    </Layer>
  );
}

/** "What we build": a drafting grid with parts being piped together. */
export function BuildArt() {
  return (
    <Layer className="text-brand">
      <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_65%_55%_at_100%_0%,#000,transparent_75%)]" />
      <Svg box="0 0 560 220" className={CORNER}>
        <Flow d="M60 190V130H190V70H300" dur={6} />
        <Flow d="M300 70H420V120H540" at={2} dur={6} />
        <rect x="300" y="46" width="48" height="48" rx="8" className="art-float" />
        <rect x="166" y="106" width="48" height="48" rx="8" className="art-float" style={delay(1.4)} />
        <rect x="396" y="96" width="48" height="48" rx="8" className="art-float" style={delay(2.8)} />
        <path d="M110 40h16m-8-8v16M470 40h16m-8-8v16M250 180h16m-8-8v16" className="art-blink" />
      </Svg>
    </Layer>
  );
}

/** The dark delivery band: orbits turning off both edges, and a few drifting points of light. */
export function DeliverArt() {
  return (
    <Layer className="text-brand-300">
      {["-left-[230px] top-[8%] sm:-left-[200px]", "-right-[230px] bottom-[6%] sm:-right-[200px]"].map((pos, i) => (
        <Svg key={pos} box="0 0 440 440" className={cn("w-[340px] opacity-20 sm:w-[440px] sm:opacity-30", pos)}>
          <circle cx="220" cy="220" r="210" strokeDasharray="2 12" className={i ? "art-spin-back" : "art-spin"} />
          <circle cx="220" cy="220" r="160" opacity="0.5" />
          <g className={i ? "art-spin" : "art-spin-back"}>
            <circle cx="220" cy="220" r="110" strokeDasharray="120 50" />
            <circle cx="330" cy="220" r="6" fill="currentColor" stroke="none" />
          </g>
        </Svg>
      ))}
      {[
        [6, 70],
        [14, 88],
        [31, 6],
        [67, 4],
        [88, 14],
        [94, 42],
        [3, 44],
        [78, 94],
      ].map(([x, y], i) => (
        <span key={i} className="art-float absolute size-1.5 rounded-full bg-current opacity-50" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.9}s` }} />
      ))}
    </Layer>
  );
}

/** "Success stories": results climbing. */
export function StoriesArt() {
  return (
    <Layer className="text-brand">
      <Svg box="0 0 560 220" className={CORNER}>
        {[80, 150, 220, 290, 360, 430, 500].map((x, i) => (
          <rect key={x} x={x} y={170 - i * 18} width="26" height={30 + i * 18} rx="4" opacity="0.45" className="art-bar" style={delay(i * 0.3)} />
        ))}
        <Flow d="M40 170L93 140L163 130L233 105L303 100L373 68L443 52L525 18" dur={6} />
        <Node x={525} y={18} r={6} />
      </Svg>
    </Layer>
  );
}

/** "What we work with": tools in orbit around one another. */
export function ToolsArt() {
  return (
    <Layer className="text-brand">
      <Svg box="0 0 560 260" className="right-0 top-0 w-[260px] opacity-25 sm:w-[420px] sm:opacity-40 lg:w-[540px] lg:opacity-55">
        <circle cx="360" cy="120" r="30" />
        <Node x={360} y={120} r={7} />
        <ellipse cx="360" cy="120" rx="110" ry="55" opacity="0.5" />
        <ellipse cx="360" cy="120" rx="190" ry="100" opacity="0.35" />
        <Flow d="M250 120a110 55 0 1 0 220 0a110 55 0 1 0-220 0" dur={9} />
        <Flow d="M170 120a190 100 0 1 1 380 0a190 100 0 1 1-380 0" at={3} dur={14} />
        <rect x="190" y="55" width="22" height="22" rx="5" className="art-float" />
        <rect x="450" y="190" width="22" height="22" rx="5" className="art-float" style={delay(2)} />
        <rect x="500" y="40" width="22" height="22" rx="5" className="art-float" style={delay(4)} />
      </Svg>
    </Layer>
  );
}

/** "Questions we get asked": ripples spreading from the empty space under the heading. */
export function FaqArt() {
  return (
    <Layer className="text-brand">
      <Svg box="0 0 400 400" className="-bottom-[140px] -left-[140px] w-[320px] opacity-30 sm:w-[420px] lg:w-[520px] lg:opacity-50">
        {[0, 1.6, 3.2].map((d) => (
          <circle key={d} cx="200" cy="200" r="60" className="art-ring art-ring-wide" style={delay(d)} />
        ))}
        <circle cx="200" cy="200" r="100" opacity="0.4" />
        <circle cx="200" cy="200" r="160" strokeDasharray="3 10" className="art-spin" />
        <Node x={200} y={200} r={8} />
      </Svg>
    </Layer>
  );
}

/** "Related capabilities": the other capabilities, joined up. */
export function RelatedArt() {
  return (
    <Layer className="text-brand">
      <Svg box="0 0 560 220" className={CORNER}>
        <Flow d="M40 120L130 50L240 110L330 40L430 120L530 60" dur={10} />
        <Flow d="M130 50L330 40M240 110L430 120" at={3} dur={8} />
        {[
          [40, 120],
          [130, 50],
          [240, 110],
          [330, 40],
          [430, 120],
          [530, 60],
        ].map(([x, y], i) => (
          <g key={x}>
            <circle cx={x} cy={y} r="12" />
            <Node x={x} y={y} r={4} at={i * 0.5} />
          </g>
        ))}
      </Svg>
    </Layer>
  );
}
