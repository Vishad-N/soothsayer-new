import { Ico } from "../kit";
import { SpiderWeb } from "./SpiderWeb";

/**
 * Behind the AvantiQ headline: a spider web with the headline at its heart. The separate pieces
 * every team arrives with (named in the body copy) are tied to it at the edges, so everything
 * leads to one centre. The web is a spring-driven canvas; the light and the tiles are still.
 *
 * Drawn on 1440 x 860 with the focal point in the middle. The drawing keeps its own size and
 * centres itself, so the tiles stay put on any screen width; the section clips the rest.
 */

const CX = 720;
const CY = 430;

const PIECES = [
  { label: "Models", icon: "model", x: 168, y: 296 },
  { label: "Prompts", icon: "prompt", x: 132, y: 474 },
  { label: "Tools", icon: "tool", x: 192, y: 652 },
  { label: "Security", icon: "shield", x: 1272, y: 296 },
  { label: "Monitoring", icon: "eye", x: 1308, y: 474 },
  { label: "Agents", icon: "agent", x: 1248, y: 652 },
];

const NONE: typeof PIECES = [];

export function HeroBackdrop({ tiles = true }: { tiles?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[56px] h-[860px] overflow-hidden">
      {/* the light the web is spun around */}
      <div className="absolute left-1/2 top-[400px] h-[780px] w-[1280px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(74_138_125/0.5),rgb(40_87_79/0.25)_45%,transparent)]" />
      <SpiderWeb anchors={tiles ? PIECES : NONE} centerY={CY} width={CX * 2} />
      <svg viewBox="0 0 1440 860" width="1440" height="860" className="absolute left-1/2 top-0 max-w-none -translate-x-1/2 max-xl:hidden">
        {(tiles ? PIECES : NONE).map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="44" fill="#FFCB05" opacity="0.08" />
            <rect x={p.x - 28} y={p.y - 28} width="56" height="56" rx="17" fill="#1B3F39" stroke="#FFCB05" strokeOpacity="0.6" />
            <path d={`M${p.x - 17} ${p.y - 27.5}h34`} stroke="#FAFBF9" strokeOpacity="0.5" />
            <g transform={`translate(${p.x - 15} ${p.y - 15})`} color="#FFCB05"><svg width="30" height="30"><Ico name={p.icon} className="size-full" /></svg></g>
            <text x={p.x} y={p.y + 48} textAnchor="middle" fontSize="13" fontWeight="500" fill="#FAFBF9" fillOpacity="0.9" fontFamily="var(--font-sans)">{p.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
