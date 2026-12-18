import { cn } from "@/lib/cn";
import css from "./agents/Hero.module.css";

const delay = (s: number) => ({ "--delay": `${s}s` }) as React.CSSProperties;

/** Circuit traces on a 1200 x 700 board, weighted to the right where the workflow sits. */
const TRACES = [
  "M1200 70H1040L995 115H860L830 85H720",
  "M1200 160H1110L1060 210H930",
  "M1200 300H1130L1085 255H980L950 225H840",
  "M1200 430H1090L1040 480H900L860 520H730",
  "M1200 570H1120L1075 615H940",
  "M700 0V60L745 105V170",
  "M900 0V40L935 75H1010",
  "M640 700V630L690 580H790",
  "M1010 700V650L1055 605",
  "M560 120H620L660 160V230",
  "M520 560H590L635 515V450",
  "M780 700V665L820 625H880",
  "M1150 700V660L1200 610",
  "M600 30H660",
  "M1080 360H1160L1200 400",
];
const PULSES = [0, 2, 3, 5, 7, 10];
const NODES: [number, number][] = [[720, 85], [930, 210], [840, 225], [730, 520], [940, 615], [745, 170], [1010, 75], [790, 580], [1055, 605], [660, 230], [635, 450], [880, 625], [1080, 360], [660, 30]];
/** [left %, top %, seconds, delay]. Every other one is left out on a phone. */
const MOTES = [[8, 22, 9, 0], [18, 78, 11, 2], [31, 12, 10, 4], [39, 64, 8, 1], [48, 30, 12, 3], [54, 84, 9, 5], [61, 16, 10, 2], [67, 56, 11, 0], [73, 38, 8, 6], [79, 72, 12, 1], [84, 20, 9, 3], [89, 48, 10, 5], [94, 82, 11, 2], [97, 28, 8, 4]];

export function Circuit() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 size-full text-brand-300 [mask-image:linear-gradient(90deg,transparent_30%,#000_62%)]" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g strokeOpacity="0.13" strokeWidth="1.2">
          {TRACES.map((d) => <path key={d} d={d} />)}
        </g>
        <g fill="currentColor" stroke="none" fillOpacity="0.28">
          {NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />)}
        </g>
        <g strokeWidth="1.8" strokeOpacity="0.75">
          {PULSES.map((t, i) => <path key={t} d={TRACES[t]} pathLength={100} className={css.pulse} style={delay(i * 1.15)} />)}
        </g>
      </svg>
      {MOTES.map(([x, y, time, d], i) => (
        <span
          key={i}
          className={cn(css.mote, "absolute size-1 rounded-full bg-brand-300 shadow-[0_0_10px_2px_rgb(111_220_240/0.55)]", i % 2 === 1 && "max-md:hidden")}
          style={{ left: `${x}%`, top: `${y}%`, "--time": `${time}s`, "--delay": `${d}s` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
