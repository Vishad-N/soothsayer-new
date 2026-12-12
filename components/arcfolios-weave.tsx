"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ArcfoliosFeature.module.css";

/**
 * The ArcFolios signature: forty threads that reweave themselves for each stage and close as the ArcFolios mark.
 * The same forty are there from the first spark to the hand off: one idea, worked until it can be passed on.
 */

const STAGES = [
  { name: "Capture", line: "A short guided conversation turns a spark into a structured first draft." },
  { name: "Compare", line: "Internal, external and strategy checks run in parallel, each returning findings with sources." },
  { name: "Synthesize", line: "One summary, a novelty verdict and scores for originality, internal overlap, strategy fit and timing." },
  { name: "Close the gaps", line: "The biggest gaps become targeted questions, each shown with its evidence." },
  { name: "Regenerate", line: "The answers produce a second draft. The contributor sees what changed and approves it." },
  { name: "Hand off", line: "The reviewer receives the full dossier, exported to Word and PowerPoint in your branding." },
];

const THREADS = 40;
const POINTS = 96;

type Point = [number, number];
type Tone = "white" | "grey" | "crimson";
type Thread = { points: Point[]; tone: Tone; width: number; hidden?: boolean };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: Point, b: Point, t: number): Point => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};
const bell = (x: number, at: number, width: number) => Math.exp(-(((x - at) / width) ** 2));
const along = (f: (t: number) => Point) => Array.from({ length: POINTS }, (_, i) => f(i / (POINTS - 1)));

/* ---------------------------------------------------------------- the mark */

/** A run of straight and curved pieces, resampled to POINTS points spaced evenly along it. */
function trace(start: Point, pieces: (Point | [Point, Point, Point])[]): Point[] {
  const fine: Point[] = [start];
  for (const piece of pieces) {
    const from = fine[fine.length - 1];
    if (typeof piece[0] === "number") {
      const to = piece as Point;
      for (let k = 1; k <= 30; k++) fine.push(mix(from, to, k / 30));
    } else {
      const [a, b, c] = piece as [Point, Point, Point];
      for (let k = 1; k <= 30; k++) {
        const t = k / 30;
        const ab = mix(mix(from, a, t), mix(a, b, t), t);
        const bc = mix(mix(a, b, t), mix(b, c, t), t);
        fine.push(mix(ab, bc, t));
      }
    }
  }
  const run = [0];
  for (let i = 1; i < fine.length; i++) run.push(run[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
  let j = 1;
  return along((t) => {
    const want = t * run[run.length - 1];
    while (j < run.length - 1 && run[j] < want) j++;
    return mix(fine[j - 1], fine[j], (want - run[j - 1]) / (run[j] - run[j - 1] || 1));
  });
}

/* from the monogram's own coordinates to the drawing's */
const place = ([x, y]: Point): Point => [360 + (x - 1000) * 1.04, 205 + (y - 454) * 1.04];

/* The underside of the F's roof, exactly as the logo draws it; its top edge is flat at y 276. */
const ROOF = trace([973, 413], [
  [[986, 396], [1001, 382], [1019, 372]],
  [[1045, 357], [1073, 349], [1103, 349]],
  [1272, 349],
]);

/** A line of the roof. Its left end stops on a slant that runs beside the A's leg, so the two sets of stripes never touch. */
function roof(f: number): Point[] {
  const clear = ROOF.map(([x, y]): Point => [x, lerp(276, y, f)]).filter(([x, y]) => x >= 985 - (y - 296) * 0.5 + 30);
  return trace(clear[0], clear.slice(1));
}

/** The monogram as parallel lines, each stroke filled from one of the logo's edges to the other. */
function mark(): Thread[] {
  const band = (count: number, tone: Tone, width: number, line: (f: number) => Point[]): Thread[] =>
    Array.from({ length: count }, (_, i) => ({ points: line((i + 0.5) / count).map(place), tone, width }));
  return [
    // the leg of the A
    ...band(10, "white", 4.6, (f) => trace([lerp(730, 816, f), 633], [[lerp(903, 985, f), lerp(280, 290, f)]])),
    // the F's roof: flat across the top, fanning down into its curve at the left
    ...band(12, "white", 3.6, roof),
    // the F's stem, turning into its arm
    ...band(12, "crimson", 4.2, (f) =>
      trace([lerp(975, 1060, f), 627], [
        [lerp(975, 1060, f), lerp(508, 502, f)],
        [[lerp(975, 1060, f), lerp(469, 485, f)], [lerp(990, 1067, f), lerp(437, 470, f)], [lerp(1020, 1080, f), lerp(412, 458, f)]],
        [[lerp(1041, 1091, f), lerp(396, 449, f)], [lerp(1065, 1104, f), lerp(385, 445, f)], [lerp(1091, 1118, f), lerp(383, 445, f)]],
        [lerp(1214, 1188, f), lerp(382, 445, f)],
      ]),
    ),
    // the arc that crosses the A, drawn finer so its point stays sharp
    ...band(6, "crimson", 2.4, (f) =>
      trace([848, 576], [[[lerp(868, 884, f), lerp(532, 556, f)], [lerp(928, 934, f), lerp(508, 550, f)], [988, lerp(524, 564, f)]]]),
    ),
  ];
}

/* ---------------------------------------------------------- the formations */

const each = (make: (i: number, f: number) => Thread) => Array.from({ length: THREADS }, (_, i) => make(i, i / (THREADS - 1)));
const TONES: Tone[] = ["white", "crimson", "grey"];

const FORMATIONS: Thread[][] = [
  // Capture: loose sparks, gathered into one draft. Each keeps its place in the order, so none cross.
  each((i, f) => ({
    points: along((t) => [40 + t * 640, lerp(34 + f * 352, 150 + f * 120, smooth(t * 1.5)) + Math.sin(t * Math.PI * 2 + f * 5) * 11 * (1 - smooth(t * 1.5))]),
    tone: i % 5 === 2 ? "crimson" : "white",
    width: 1.3,
  })),
  // Compare: one line of enquiry splits into three that run side by side
  each((i) => {
    const band = i % 3;
    const rank = Math.floor(i / 3) - 6.5;
    return {
      points: along((t) => [40 + t * 640, lerp(210 + (i - 20) * 0.8, 92 + band * 118 + rank * 4, smooth(t * 2.4)) + Math.sin(t * 7 + band * 2) * 9 * smooth(t * 2)]),
      tone: TONES[band],
      width: 1.8,
    };
  }),
  // Synthesize: the threads rise into four peaks, one per score. Every other one steps out, so the valleys stay clear.
  each((i) => {
    const f = Math.floor(i / 2) / (THREADS / 2 - 1);
    return {
      points: along((t) => {
        const x = 30 + t * 660;
        const height = 232 * bell(x, 117, 52) + 100 * bell(x, 279, 52) + 204 * bell(x, 441, 52) + 166 * bell(x, 603, 52);
        return [x, 310 + f * 58 - height * (1 - f * 0.62)];
      }),
      tone: i % 10 === 0 ? "crimson" : "white",
      width: 1.3,
      hidden: i % 2 === 1,
    };
  }),
  // Close the gaps: the weave runs round what is still missing
  each((i, f) => {
    const y = 92 + f * 236;
    const side = y < 210 ? -1 : 1;
    return {
      points: along((t) => {
        const x = 30 + t * 660;
        const open = bell(x, 236, 62) + bell(x, 484, 62);
        return [x, y + side * open * Math.max(0, 74 - Math.abs(y - 210) * 0.45)];
      }),
      tone: Math.abs(y - 210) < 40 ? "crimson" : "white",
      width: 1.6,
    };
  }),
  // Regenerate: the draft comes round again as a ribbon, turned over on the way
  each((i) => {
    const f = Math.floor(i / 2) / (THREADS / 2 - 1);
    return {
      points: along((t) => {
        const a = t * Math.PI * 2;
        const radius = 146 + (f - 0.5) * 120 * Math.cos(a + 0.6);
        return [360 + radius * Math.cos(a) * 1.18, 208 + radius * Math.sin(a) * 0.95];
      }),
      tone: f < 0.33 ? "grey" : f < 0.67 ? "crimson" : "white",
      width: 1.5,
      hidden: i % 2 === 1,
    };
  }),
  // Hand off: the finished mark
  mark(),
];

const WORDS: { x: number; y: number; text: string; size?: number }[][] = [
  [],
  [{ x: 626, y: 46, text: "Internal" }, { x: 626, y: 164, text: "External" }, { x: 626, y: 282, text: "Strategy" }],
  [{ x: 117, y: 398, text: "Originality" }, { x: 279, y: 398, text: "Internal overlap" }, { x: 441, y: 398, text: "Strategy fit" }, { x: 603, y: 398, text: "Timing" }],
  [{ x: 236, y: 229, text: "?", size: 54 }, { x: 484, y: 229, text: "?", size: 54 }],
  [{ x: 360, y: 199, text: "First draft", size: 16 }, { x: 360, y: 231, text: "Second draft", size: 24 }],
  [{ x: 548, y: 386, text: "Word" }, { x: 650, y: 386, text: "PowerPoint" }],
];

const STROKE: Record<Tone, string> = { white: "var(--af-white)", grey: "var(--af-grey)", crimson: "var(--af-crimson)" };
/** A smooth curve through every point (Catmull-Rom, written as cubic Béziers), so no bend shows a corner. */
const toPath = (points: Point[]) => {
  const at = (i: number) => points[Math.min(points.length - 1, Math.max(0, i))];
  let d = `M${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(2)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(2)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(2)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(2)} ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;
  }
  return d;
};

/** The ring the threads form at "Regenerate", on its own, its gaps slowly going round. */
export function Ring({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="96 0 528 416" className={className}>
      {FORMATIONS[4].map((thread, i) =>
        thread.hidden ? null : (
          <path
            key={i}
            d={toPath(thread.points)}
            pathLength={100}
            fill="none"
            stroke={STROKE[thread.tone]}
            strokeWidth={2}
            strokeLinecap="round"
            className={styles.ring}
            style={{ animationDelay: `${-i * 0.35}s` }}
          />
        ),
      )}
    </svg>
  );
}

export function Weave() {
  const [stage, setStage] = useState(5); // at rest the threads are the mark itself
  const [picked, setPicked] = useState(false);
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const now = useRef(FORMATIONS[5].map((thread) => ({ points: thread.points, width: thread.width })));
  const pointer = useRef({ x: 0, y: 0, pull: 0, want: 0 });
  const frame = useRef(0);

  /** Writes the threads straight to the DOM, parted round the pointer. */
  const paint = useCallback(() => {
    const { x, y, pull } = pointer.current;
    now.current.forEach((thread, i) => {
      const points = pull < 0.01 ? thread.points : thread.points.map(([px, py]): Point => {
        const dx = px - x;
        const dy = py - y;
        const d = Math.hypot(dx, dy) || 1;
        const push = Math.max(0, 1 - d / 96) ** 2 * 44 * pull;
        return [px + (dx / d) * push, py + (dy / d) * push];
      });
      const d = toPath(points);
      paths.current[i]?.setAttribute("d", d);
      paths.current[i]?.setAttribute("stroke-width", thread.width.toFixed(2));
    });
  }, []);

  useEffect(() => {
    const target = FORMATIONS[stage];
    const from = now.current;
    if (reduced) {
      now.current = target.map((thread) => ({ points: thread.points, width: thread.width }));
      paint();
      return;
    }
    const run = animate(0, 1, {
      duration: 1.35,
      ease: "linear",
      onUpdate: (t) => {
        now.current = target.map((thread, i) => {
          // each thread leaves a little after the one before, so the change travels through the weave
          const local = (t - (i / THREADS) * 0.34) / 0.66;
          const e = local <= 0 ? 0 : local >= 1 ? 1 : local < 0.5 ? 4 * local ** 3 : 1 - (-2 * local + 2) ** 3 / 2;
          return { points: thread.points.map((p, k) => mix(from[i].points[k], p, e)), width: lerp(from[i].width, thread.width, e) };
        });
        paint();
      },
    });
    return () => run.stop();
  }, [stage, reduced, paint]);

  /** Eases the parting in and out; the loop only runs while it is changing. */
  const settle = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const step = () => {
      const p = pointer.current;
      p.pull += (p.want - p.pull) * 0.14;
      if (Math.abs(p.want - p.pull) < 0.01) p.pull = p.want;
      paint();
      if (p.pull !== p.want) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [paint]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  useEffect(() => {
    if (picked || reduced) return;
    let held = 0;
    const timer = setInterval(() => {
      const el = root.current;
      if (!el) return;
      // out of sight the threads go back to the mark, so the mark is what turns into view
      if (!el.checkVisibility({ visibilityProperty: true })) {
        held = 0;
        setStage(5);
        return;
      }
      // the walk waits while the box is turning, then gives each formation its full time
      if (el.closest("[inert]")) return;
      held += 200;
      if (held >= 3200) {
        held = 0;
        setStage((s) => (s + 1) % STAGES.length);
      }
    }, 200);
    return () => clearInterval(timer);
  }, [picked, reduced]);

  return (
    <div ref={root} className="relative flex min-w-0 flex-col justify-center overflow-hidden rounded-[20px] bg-[var(--af-charcoal)] p-3 text-white sm:px-4">
      <h3 className="absolute left-4 top-3 font-display text-[17px] font-bold leading-tight sm:left-5 sm:top-4 sm:text-[20px]">{STAGES[stage].name}</h3>

      <svg
        ref={svg}
        aria-hidden
        viewBox="0 0 720 420"
        onPointerMove={(e) => {
          const matrix = svg.current?.getScreenCTM();
          if (e.pointerType !== "mouse" || !matrix || reduced) return;
          const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
          Object.assign(pointer.current, { x: at.x, y: at.y, want: 1 });
          settle();
        }}
        onPointerLeave={() => {
          pointer.current.want = 0;
          settle();
        }}
        className={`${styles.scene} mx-auto mt-7 block h-auto w-full max-w-[560px] sm:mt-3`}
      >
        {FORMATIONS[5].map((thread, i) => (
          <path
            key={i}
            ref={(el) => void (paths.current[i] = el)}
            d={toPath(thread.points)}
            fill="none"
            strokeWidth={thread.width}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.thread}
            style={{ stroke: STROKE[FORMATIONS[stage][i].tone], opacity: FORMATIONS[stage][i].hidden ? 0 : 1 }}
          />
        ))}
        <g key={stage} className={styles.words}>
          {WORDS[stage].map((w, n) => (
            <text key={n} x={w.x} y={w.y} textAnchor="middle" fontSize={w.size ?? 19} fontWeight="700" fill="var(--af-white)">
              {w.text}
            </text>
          ))}
        </g>
      </svg>

      {/* every line shares one cell, so the panel keeps the height of the longest */}
      <div className="mt-2 grid text-center text-[13.5px] leading-[1.45] text-white/80">
        {STAGES.map((s, i) => (
          <p key={s.name} className={`col-start-1 row-start-1 mx-auto max-w-[40em] transition-opacity duration-300 ${i === stage ? "" : "invisible opacity-0"}`}>
            {s.line}
          </p>
        ))}
      </div>

      <ol className="mt-3 grid grid-cols-6 gap-1 sm:gap-2">
        {STAGES.map((s, i) => (
          <li key={s.name} className="min-w-0">
            <button
              type="button"
              aria-pressed={i === stage}
              aria-label={s.name}
              onClick={() => {
                setStage(i);
                setPicked(true);
              }}
              className="flex min-h-9 w-full flex-col items-center gap-1.5 rounded-[6px] text-[11.5px] font-semibold text-white/65 transition-[color,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.97] aria-pressed:text-white [@media(hover:hover)]:hover:text-white"
            >
              <span aria-hidden className={`h-1 w-full rounded-full transition-colors duration-300 ${i <= stage ? "bg-[var(--af-crimson)]" : "bg-white/20"}`} />
              <span aria-hidden className="hidden whitespace-nowrap sm:block">{s.name}</span>
              <span aria-hidden className="sm:hidden">{i + 1}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
