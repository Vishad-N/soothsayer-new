/* The geometry of the hero's first picture, shared by the particles and the still shown before them. */

/* the site's cyans, darkest to lightest; nothing is drawn in white */
export const C0 = "#07516a";
export const C1 = "#0883a5";
export const C2 = "#00a9d0";
export const C3 = "#22d3f5";
export const C4 = "#8aecff";

/* a 7 x 7 tiled platform whose route rises step by step to a tower under a glass cube */
export const ROUTE = [[0, 6], [1, 6], [2, 6], [2, 5], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [5, 2], [5, 1], [6, 1], [6, 0]];
export const cell = (i: number) => (i - 3) * 0.72;
/** The same isometric view as the flat platform: world units to the 900 x 620 picture. */
export const iso = (x: number, y: number, z: number) => `${450 + (x - z) * 67.2} ${366 + (x + z) * 32.8 - y * 83}`;
export const face = (...p: [number, number, number][]) => `M${p.map((v) => iso(...v)).join("L")}Z`;
