/*
 * Drawings for the energy page's added sections (see `extended` in lib/industry-copy.ts). No words inside any
 * SVG. The figures drawn are the ones the results band states, to scale: a ring filled to 98%, seven states
 * of field notes, twelve hubs. The "ha-" and "iv-" classes in industry.css replay the build-up; the markup
 * alone is the finished picture.
 */
import { appear, box, CYAN, DEEP, delay, drawn, DUSK, HAIR, ICE, line, n, PANEL, SKY, WHITE } from "./industry-hero";
import type { ExtendedArt } from "./industry-health";

const dot = (x: number, y: number, r: number, fill: string, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" ${extra}/>`;
const ring = (x: number, y: number, r: number, stroke: string, width = 1.5, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const flow = (d: string, stroke: string = CYAN, width = 2) => line(d, stroke, width, 'class="ha-flow ha-loop" stroke-dasharray="5 11"');
const ping = (x: number, y: number, r: number, at = 0) => ring(x, y, r, CYAN, 1.4, `class="ha-ping ha-loop" ${delay(at)}`);
const tick = (x: number, y: number, ink: string = DEEP) => line(`M${x - 4.5} ${y} l3.4 3.4 l6 -6.8`, ink, 2.2);
const person = (x: number, y: number, ink: string = ICE) => ring(x, y - 9, 7, ink, 2.2) + line(`M${x - 13} ${y + 15} c0 -18 26 -18 26 0`, ink, 2.2);
const svg = (box_: string, body: string) => `<svg viewBox="${box_}">${body}</svg>`;
/* a transmission tower with its cross-arms, the grid in one mark; (x, y) is its foot */
const pylon = (x: number, y: number, h: number, ink: string = ICE, width = 2) => {
  const k = h / 30;
  return line(`M${n(x)} ${n(y - h)} L${n(x - 9 * k)} ${n(y)} M${n(x)} ${n(y - h)} L${n(x + 9 * k)} ${n(y)} M${n(x - 5.4 * k)} ${n(y - 12 * k)} H${n(x + 5.4 * k)} M${n(x - 7.2 * k)} ${n(y - 6 * k)} H${n(x + 7.2 * k)} M${n(x - 11 * k)} ${n(y - 22 * k)} H${n(x + 11 * k)}`, ink, width);
};

/* simulation output, SCADA and historian data, GIS, inspection records and field notes, each left where it is */
function manySystems() {
  const o: string[] = [];
  const nodes: [number, number, string][] = [
    [34, 28, "M-10 0 H-6 L-3 -8 L1 8 L4 -4 L6 0 H10"],
    [34, 104, "M-9 8 H9 M-9 8 V-8 M-7 4 L-2 -2 L2 1 L8 -6"],
    [34, 180, "M0 9 C-7 1 -7 -3 -7 -4 a7 7 0 0 1 14 0 C7 -3 7 1 0 9Z M0 -4 h.1"],
    [336, 58, "M-7 -9 H7 V9 H-7Z M-3 -4 H3 M-3 0 H3 M-3 4 H1"],
    [336, 148, "M-8 -8 H8 V4 H0 L-5 9 V4 H-8Z M-4 -3 H4"],
  ];
  nodes.forEach(([x, y, glyph], i) => {
    const from = x < 160 ? x + 24 : x - 24, to = x < 160 ? 152 : 218;
    const path = `M${from} ${y} C ${x < 160 ? 112 : 258} ${y}, ${x < 160 ? 108 : 262} 104, ${to} 104`;
    o.push(drawn(path, SKY, 1.6, 0.2 + i * 0.14), flow(path));
    o.push(box(x - 22, y - 22, 44, 44, PANEL, `stroke="${HAIR}"`), `<g transform="translate(${x} ${y})">${line(glyph, ICE, 1.8)}</g>`);
  });
  o.push(ring(185, 104, 46, ICE, 1.4, 'stroke-dasharray="3 7" class="iv-spin ha-loop" style="transform-origin:185px 104px"'));
  o.push(dot(185, 104, 33, "rgba(0,180,216,.18)"), pylon(185, 120, 32, WHITE, 2), ping(185, 104, 33, 1.4));
  return o.join("");
}

/* every case and note ends cleared, flagged with its reason, or with an engineer */
function exceptions() {
  const o: string[] = [];
  /* cases in, each a signal trace */
  for (let i = 0; i < 4; i++) o.push(box(14, 56 + i * 24, 56, 18, PANEL, `stroke="${HAIR}"`), line(`M22 ${68 + i * 24} L30 ${63 + i * 24} L36 ${67 + i * 24} L44 ${60 + i * 24} L54 ${66 + i * 24} L62 ${64 + i * 24}`, DUSK, 1.8));
  [38, 104, 170].forEach((y, i) => {
    const path = `M82 104 C 140 104, 140 ${y}, 200 ${y}`;
    o.push(drawn(path, i === 0 ? CYAN : SKY, 2, 0.2 + i * 0.2), flow(path, i === 1 ? WHITE : CYAN));
    o.push(box(214, y - 25, 136, 50, PANEL, `stroke="${i === 1 ? WHITE : HAIR}"`));
  });
  o.push(appear(1.1, `${dot(238, 38, 12, CYAN)}${tick(238, 38)}${line("M262 38 H324", DUSK, 4)}`));
  o.push(appear(1.35, `${dot(238, 104, 12, WHITE)}${line("M240 97 l-4 8 h5 l-3 8", DEEP, 2.2)}${line("M262 97 H332 M262 111 H308", ICE, 3.5)}`), ping(238, 104, 16, 1.6));
  o.push(appear(1.6, `${person(238, 170, WHITE)}${line("M262 163 H328 M262 177 H302", ICE, 3.5)}`));
  return o.join("");
}

/* the grid is rebuilt a little each year, the model is brought back inside its band, and the work can be handed across */
function ownership() {
  const o: string[] = [`<rect x="112" y="46" width="242" height="48" rx="8" fill="${CYAN}" opacity=".13"/>`];
  o.push(line("M112 46 H354 M112 94 H354", HAIR, 1.2, 'stroke-dasharray="3 6"'));
  [[24, 28], [56, 38], [92, 48]].forEach(([x, h], i) => o.push(`<g class="ha-in" ${delay(0.1 + i * 0.3)}>${pylon(x, 112, h, i === 2 ? CYAN : ICE)}</g>`));
  o.push(drawn("M112 70 C 134 58, 150 82, 172 68 S 200 80, 214 92", WHITE, 2.6, 0.1), drawn("M214 92 C 228 112, 236 128, 256 128", SKY, 2.6, 0.7), flow("M256 128 C 276 128, 280 74, 302 72 S 336 76, 354 68", CYAN, 3));
  o.push(line("M214 30 V138", ICE, 1.4, 'stroke-dasharray="3 5"'), dot(214, 92, 5.5, WHITE));
  o.push(appear(1.3, `${dot(256, 128, 13, CYAN)}${line("M258 120 l-6 10 h7 l-4 9", DEEP, 2)}`), ping(256, 128, 13, 1.8));
  o.push(person(62, 176, CYAN), person(280, 176), person(316, 176));
  o.push(line("M90 178 H252", HAIR, 1.4), flow("M90 178 H252"));
  o.push(appear(1.7, `${box(152, 160, 38, 36, DEEP, `stroke="${CYAN}"`)}${line("M166 171 l-7 7 l7 7 M176 171 l7 7 l-7 7", WHITE, 2)}`));
  return o.join("");
}

/* components already running, set onto the new line: one place is still to be made */
const band = (() => {
  const o: string[] = [line("M8 124 H206 M20 124 v8 M107 124 v8 M194 124 v8", ICE, 2)];
  for (let row = 0; row < 3; row++) for (let c = 0; c < 4; c++) {
    const x = 14 + c * 48, y = 86 - row * 38, fresh = row === 2 && c === 3, lit = (row + c) % 3 === 0;
    if (fresh) o.push(box(x, y, 42, 32, "none", `stroke="${WHITE}" stroke-dasharray="4 4"`), ping(x + 21, y + 16, 8));
    else o.push(`<g class="ha-in" ${delay(0.15 + (row * 4 + c) * 0.09)}>${box(x, y, 42, 32, lit ? CYAN : "rgba(111,220,240,.2)", `stroke="${HAIR}"`)}${line(`M${x + 23} ${y + 6} l-7 11 h8 l-5 9`, lit ? DEEP : ICE, 2)}</g>`);
  }
  return svg("0 0 214 136", o.join(""));
})();

const results: readonly string[] = [
  /* a ring filled to 98% */
  svg("0 0 64 64", ring(32, 32, 25, "rgba(111,220,240,.2)", 8) + `<circle class="iv-ring" cx="32" cy="32" r="25" fill="none" stroke="${CYAN}" stroke-width="8" pathLength="100" stroke-dasharray="98 100" transform="rotate(-90 32 32)"/>`),
  /* field notes from seven states: seven clusters, one for each */
  svg("0 0 64 64", [[32, 32], [32, 12], [49, 22], [49, 42], [32, 52], [15, 42], [15, 22]].map(([cx, cy], g) =>
    [[0, 0], [-4, -3], [4, -3], [-4, 3.500], [4, 3.500]].map(([dx, dy], i) => dot(cx + dx, cy + dy, 1.9, g === 0 ? WHITE : CYAN, `class="ha-in" ${delay(0.15 + g * 0.1 + i * 0.03)}`)).join("")).join("")),
  /* twelve hubs: four across, three down */
  svg("0 0 64 64", Array.from({ length: 12 }, (_, i) => dot(10 + (i % 4) * 15, 14 + Math.floor(i / 4) * 18, 4.6, CYAN, `class="ha-in" ${delay(0.15 + i * 0.06)}`)).join("")),
];

export const ENERGY_ART: ExtendedArt = {
  production: [manySystems, exceptions, ownership].map((draw) => svg("0 0 370 208", draw())),
  band,
  results,
  /* grid, asset, plant, field, markets, procurement, safety, finance */
  segmentIcons: ["bolt", "wrench", "gear", "headset", "chart", "supply", "shield", "bank"],
  /* Predict, Optimize, See, Read, Act, Answer */
  aiIcons: ["course", "gear", "scan", "doc", "link", "assistant"],
};
