import { cn } from "@/lib/cn";
import { Seen } from "../Seen";
import { CompetencyIcon, type IconName } from "./icons";

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "strategy", title: "Develop Your AI Strategy", text: "Align AI with Executive Goals" },
  { icon: "readiness", title: "Enhance Your Organizational Readiness", text: "Prepare Data & Infrastructure" },
  { icon: "workforce", title: "Enable Your Workforce", text: "via Role-Based Learning & Workshops" },
  { icon: "portfolio", title: "Build Use Case Portfolios", text: "Create High Gain / Low Pain AI Solutions" },
  { icon: "mlops", title: "Implement Disciplined MLOps", text: "Ensure Robust & Measurable AI" },
  { icon: "governance", title: "Embed Governance", text: "Establish Ethical & Compliant AI" },
];

/**
 * One column's slice of the wave. Each half is a split of the curve between two
 * neighbouring medallions, so columns placed edge to edge join with matching slopes.
 * The first column has no way in and the last has no way out.
 */
function wave(high: boolean, first: boolean, last: boolean) {
  const [peak, shoulder] = high ? [74, 92] : [146, 128];
  const into = first ? `M100 ${peak}` : `M0 110C27.5 ${shoulder} 55 ${peak} 100 ${peak}`;
  return last ? into : `${into}C145 ${peak} 172.5 ${shoulder} 200 110`;
}

/** A raised disc: contact shadow, extruded side, lit top face, inlaid ring, icon. */
function Medallion({ icon, deep, y }: { icon: IconName; deep: boolean; y: number }) {
  const face = deep ? "url(#dc-face-deep)" : "url(#dc-face-cyan)";
  return (
    <g transform={`translate(100 ${y})`}>
      <ellipse className="dc-shadow" cy="52" rx="38" ry="7" fill="#0c2631" opacity="0.13" filter="url(#dc-soft)" />
      <g className="dc-lift">
        <circle r="54" fill="#fff" opacity="0.72" />
        <circle r="53.5" fill="none" stroke="#00b4d8" strokeOpacity="0.22" strokeDasharray="1.5 5" />
        <circle cy="6" r="43" fill={deep ? "#06232e" : "#007d9b"} />
        <circle r="43" fill={face} />
        <circle r="42.25" fill="none" stroke="url(#dc-edge)" strokeWidth="1.5" />
        <circle r="33" fill="none" stroke="#fff" strokeOpacity="0.16" />
        <CompetencyIcon name={icon} x={-23} y={-23} size={46} className="text-white" />
      </g>
    </g>
  );
}

/** Gradients shared by all six medallions, defined once. */
function Defs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="dc-face-deep" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#17667c" />
          <stop offset="1" stopColor="#0a3342" />
        </linearGradient>
        <linearGradient id="dc-face-cyan" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#1fc4e4" />
          <stop offset="1" stopColor="#0090b2" />
        </linearGradient>
        <linearGradient id="dc-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="dc-soft" x="-40%" y="-200%" width="180%" height="500%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
    </svg>
  );
}

function Copy({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <>
      <span aria-hidden className="font-mono text-[13px] font-medium tracking-widest text-[#007a96]">{String(n).padStart(2, "0")}</span>
      <h3 className="mt-1.5 text-[18px] font-semibold leading-snug text-ink lg:text-[16px] xl:text-[18px]">{title}</h3>
      <p className="mt-1.5 text-[15px] leading-normal text-ink-soft lg:text-[14px] xl:text-[15px]">{text}</p>
    </>
  );
}

/**
 * "Here is how we do it": six steps along one path. On desktop the copy alternates
 * above and below the wave; on smaller screens it becomes a vertical timeline.
 */
export function ApproachPath() {
  return (
    <>
      <Defs />
      <Seen as="ol" className="dc-path lg:grid lg:grid-cols-6">
        {STEPS.map((s, i) => {
          const high = i % 2 === 0;
          const d = wave(high, i === 0, i === STEPS.length - 1);
          return (
            <li
              key={s.title}
              style={{ "--i": i } as React.CSSProperties}
              className="dc-step relative flex gap-4 pb-8 last:pb-0 sm:gap-6 lg:grid lg:grid-rows-[9.5rem_auto_9.5rem] lg:gap-0 lg:pb-0"
            >
              {/* vertical rail, small screens only */}
              {i < STEPS.length - 1 && (
                <span aria-hidden className="absolute bottom-0 left-[35px] top-[72px] w-0.5 rounded-full bg-gradient-to-b from-brand/60 to-brand/20 lg:hidden" />
              )}

              <svg aria-hidden viewBox="44 18 112 112" className="size-[72px] shrink-0 lg:hidden">
                <g className="dc-node"><Medallion icon={s.icon} deep={high} y={74} /></g>
              </svg>

              <svg aria-hidden viewBox="0 0 200 220" className="hidden h-auto w-full overflow-visible lg:row-start-2 lg:block">
                {/* guide from the medallion towards its copy */}
                <path
                  className="dc-fade"
                  d={high ? "M100 18V4" : "M100 202V216"}
                  stroke="#00b4d8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path d={d} fill="none" stroke="#00b4d8" strokeOpacity="0.12" strokeWidth="14" />
                <path className="dc-track" d={d} pathLength={1} fill="none" stroke="#00b4d8" strokeWidth="2.5" />
                <g className="dc-node"><Medallion icon={s.icon} deep={high} y={high ? 74 : 146} /></g>
              </svg>

              <div
                className={cn(
                  "dc-fade min-w-0 pt-1 lg:flex lg:flex-col lg:items-center lg:px-2 lg:pt-0 lg:text-center",
                  high ? "lg:row-start-1 lg:justify-end lg:pb-3" : "lg:row-start-3 lg:justify-start lg:pt-3",
                )}
              >
                <Copy n={i + 1} title={s.title} text={s.text} />
              </div>
            </li>
          );
        })}
      </Seen>
    </>
  );
}
