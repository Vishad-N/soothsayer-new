/**
 * "Signal lines": thin flowing lines that carry one section into the next, ending in a wave filled
 * with the lower section's colour. Place it at the top of the lower section.
 *
 * One wave is exactly one screen wide and the drawing is two screens wide, so sliding it half its
 * width loops without a seam. Only that slide animates (a transform, handled by the graphics card).
 */
const lines = Array.from({ length: 6 }, (_, i) => {
  const base = 130 * (0.28 + i * 0.1);
  const amp = 20 - i * 2.4;
  let d = "";
  for (let x = 0; x <= 2880; x += 24) {
    const y = base + Math.sin((x / 1440) * Math.PI * 2 + i * 0.55) * amp;
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return { d, opacity: 0.15 + i * 0.13 };
});

export function SignalEdge({ color = "var(--color-deep)", className = "" }: { color?: string; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-16 overflow-hidden sm:h-24 lg:h-[120px] ${className}`}>
      <svg viewBox="0 0 2880 130" preserveAspectRatio="none" className="signal-drift block h-full w-[200%]">
        <path d={`${lines[5].d}V130H0Z`} fill={color} />
        {lines.map((l) => (
          <path key={l.opacity} d={l.d} fill="none" stroke="var(--color-brand)" strokeOpacity={l.opacity} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </div>
  );
}
