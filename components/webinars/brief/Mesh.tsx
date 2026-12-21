/** A quiet neural mesh behind the hero: points on a jittered grid, joined to their neighbours. Decorative. */
const COLS = 13;
const ROWS = 8;
const jitter = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v) - 0.5;
};
const POINTS = Array.from({ length: COLS * ROWS }, (_, k) => {
  const c = k % COLS, r = Math.floor(k / COLS);
  return [Math.round(c * 100 + jitter(k + 1) * 74), Math.round(r * 100 + jitter(k + 501) * 74)] as const;
});
const EDGES = POINTS.flatMap(([x, y], k) => {
  const c = k % COLS, out: string[] = [];
  const join = (j: number) => {
    const p = POINTS[j];
    if (p) out.push(`M${x} ${y}L${p[0]} ${p[1]}`);
  };
  if (c < COLS - 1 && jitter(k + 900) > -0.3) join(k + 1);
  if (jitter(k + 1300) > -0.2) join(k + COLS);
  if (c < COLS - 1 && jitter(k + 1700) > 0.05) join(k + COLS + 1);
  return out;
}).join("");
const DOTS = POINTS.map(([x, y]) => `M${x} ${y}h.01`).join("");
const BRIGHT = POINTS.filter((_, k) => k % 9 === 4);

export function Mesh() {
  return (
    <svg aria-hidden viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full text-brand-300 [mask-image:radial-gradient(ellipse_80%_95%_at_72%_48%,#000_15%,transparent_78%)]" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d={EDGES} strokeOpacity="0.09" />
      <path d={DOTS} strokeOpacity="0.28" strokeWidth="3.5" />
      {BRIGHT.map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="currentColor" stroke="none" className="motion-safe:animate-pulse" style={{ animationDelay: `${(i % 5) * 0.7}s`, animationDuration: "4.5s" }} />
      ))}
    </svg>
  );
}
