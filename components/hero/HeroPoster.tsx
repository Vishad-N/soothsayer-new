import { C0, C1, C2, C3, C4, ROUTE, cell, face, iso } from "./roadmap";

type Colours = [left: string, right: string, top: string, edge: string];

function column(key: string, x: number, z: number, h: number, y0: number, y1: number, [left, right, top, edge]: Colours, alpha: number) {
  const faces = [
    [face([x - h, y1, z + h], [x + h, y1, z + h], [x + h, y0, z + h], [x - h, y0, z + h]), left],
    [face([x + h, y1, z + h], [x + h, y1, z - h], [x + h, y0, z - h], [x + h, y0, z + h]), right],
    [face([x - h, y1, z - h], [x + h, y1, z - h], [x + h, y1, z + h], [x - h, y1, z + h]), top],
  ];
  return (
    <g key={key}>
      {faces.map(([d, colour], i) => <path key={i} d={d} fill={colour} fillOpacity={alpha} stroke="#061f26" strokeWidth={5} />)}
      <path d={faces[2][0]} fill="none" stroke={edge} strokeWidth={3.4} strokeOpacity={Math.min(1, alpha + 0.25)} />
    </g>
  );
}

/** The roadmap as a still dotted drawing: in the server's HTML, so the hero is never empty while the particles load. */
export function HeroPoster({ className }: { className?: string }) {
  const tops: [number, number, number][] = [];
  const tiles = Array.from({ length: 49 }, (_, i) => [i % 7, (i / 7) | 0])
    .sort((a, b) => a[0] + a[1] - b[0] - b[1])
    .map(([i, j]) => {
      const k = ROUTE.findIndex((c) => c[0] === i && c[1] === j);
      const y = k < 0 ? 0.08 : k === ROUTE.length - 1 ? 1.19 : 0.26 + k * 0.025;
      if (k >= 0) tops[k] = [cell(i), y, cell(j)];
      return column(`${i}-${j}`, cell(i), cell(j), 0.29, -0.06, y, k < 0 ? [C1, C0, C0, C1] : [C2, C1, C3, C4], k < 0 ? 0.55 : 1);
    });
  const [x, , z] = tops[ROUTE.length - 1];
  const turn = (a: number, y: number, b: number): [number, number, number] => [x + (a * 0.878 + b * 0.479) * 0.46, 2.2 + y * 0.46, z + (b * 0.878 - a * 0.479) * 0.46];
  const cube = [-1, 1].map((y) => face(turn(-1, y, -1), turn(1, y, -1), turn(1, y, 1), turn(-1, y, 1))).join("") +
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => `M${iso(...turn(a, -1, b))}L${iso(...turn(a, 1, b))}`).join("");

  return (
    /* the view box leaves the same margin round the picture as the particle canvas does */
    <svg aria-hidden viewBox="-11 -8 922 636" className={className}>
      <pattern id="hero-dots" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.6" fill="#fff" />
      </pattern>
      <mask id="hero-dotted" maskUnits="userSpaceOnUse" x="-11" y="-8" width="922" height="636">
        <rect x="-11" y="-8" width="922" height="636" fill="url(#hero-dots)" />
      </mask>
      <g mask="url(#hero-dotted)" strokeLinejoin="round" strokeLinecap="round">
        {column("base", 0, 0, 2.7, -0.34, -0.06, [C1, C0, C0, C3], 0.35)}
        {tiles}
        <path d={`M${tops.map(([a, y, b]) => iso(a, y + 0.12, b)).join("L")}`} fill="none" stroke={C4} strokeWidth={8} />
        <path d={cube} fill="none" stroke={C3} strokeWidth={4.5} />
      </g>
    </svg>
  );
}
