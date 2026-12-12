"use client";

import { useEffect, useRef } from "react";

/** The particle pictures of the home hero. */
export type Shape = "roadmap" | "supply" | "launch";

/* the site's cyans, darkest to lightest; nothing is drawn in white */
const C0 = "#07516a";
const C1 = "#0883a5";
const C2 = "#00a9d0";
const C3 = "#22d3f5";
const C4 = "#8aecff";

type G = CanvasRenderingContext2D;

const fill = (g: G, d: string, colour: string, alpha = 1) => {
  g.globalAlpha = alpha;
  g.fillStyle = colour;
  g.fill(new Path2D(d));
  g.globalAlpha = 1;
};
const line = (g: G, d: string, colour: string, width: number, alpha = 1) => {
  g.globalAlpha = alpha;
  g.strokeStyle = colour;
  g.lineWidth = width;
  g.stroke(new Path2D(d));
  g.globalAlpha = 1;
};
/** Cut a gap, so that two touching parts stay readable as dots. */
const cut = (g: G, d: string, width: number) => {
  g.globalCompositeOperation = "destination-out";
  line(g, d, "#000", width);
  g.globalCompositeOperation = "source-over";
};

/** An isometric block. x,y is the centre of its top face, a its half width. */
function block(g: G, x: number, y: number, a: number, h: number) {
  const b = a / 2;
  fill(g, `M${x - a} ${y}L${x} ${y + b}V${y + b + h}L${x - a} ${y + h}Z`, C1, 0.75);
  fill(g, `M${x + a} ${y}L${x} ${y + b}V${y + b + h}L${x + a} ${y + h}Z`, C0, 0.75);
  const top = `M${x} ${y - b}L${x + a} ${y}L${x} ${y + b}L${x - a} ${y}Z`;
  fill(g, top, C0, 0.55);
  line(g, top, C3, 4);
  line(g, `M${x - a} ${y + h}L${x} ${y + b + h}L${x + a} ${y + h}`, C2, 4);
}

function parcel(g: G, x: number, y: number, a: number) {
  const b = a / 2;
  fill(g, `M${x - a} ${y}L${x} ${y + b}V${y + b + a}L${x - a} ${y + a}Z`, C2);
  fill(g, `M${x + a} ${y}L${x} ${y + b}V${y + b + a}L${x + a} ${y + a}Z`, C1);
  fill(g, `M${x} ${y - b}L${x + a} ${y}L${x} ${y + b}L${x - a} ${y}Z`, C4);
  cut(g, `M${x - a} ${y}L${x} ${y + b}L${x + a} ${y}M${x} ${y + b}v${a}`, 4);
}

/* stock, suppliers, payments, contracts: each drawn standing on its platform at 0,0 */
const ART: [number, number, (g: G) => void][] = [
  [160, 196, (g) => {
    parcel(g, -36, -62, 29);
    parcel(g, 34, -60, 31);
    parcel(g, 0, -114, 35);
  }],
  [740, 196, (g) => {
    fill(g, "M-96 -88l24 -24 32 30 -26 32Z", C2);
    fill(g, "M96 -88l-24 -24 -32 30 26 32Z", C2);
    fill(g, "M44 -80L18 -90 -6 -86 -26 -68q-4 10 6 12t24 -14l14 -2 30 30 14 -12Z", C1);
    const hand = "M-44 -78L-20 -90 -2 -86 -22 -68q-8 14 4 18t28 -16l10 -2 28 26q8 8 0 14t-16 -2q4 12 -6 15t-18 -7q1 12 -10 13t-18 -9q-4 8 -13 4L-60 -54Z";
    cut(g, hand, 8);
    fill(g, hand, C4);
    cut(g, "M20 -32l-14 -13M-4 -28l-12 -12M12 -42l20 18M-60 -54L-44 -78M60 -54L44 -80", 5);
  }],
  [160, 476, (g) => {
    g.save();
    g.translate(10, 12);
    g.rotate(-0.14);
    fill(g, "M-72 -118h94q10 0 10 10v52q0 10-10 10h-94q-10 0-10-10v-52q0-10 10-10Z", C2);
    cut(g, "M-86 -98h122", 12);
    fill(g, "M-70 -76h24v18h-24Z", C4);
    line(g, "M-36 -60h56", C4, 7);
    g.restore();
    for (const [x, n] of [[28, 3], [64, 2]]) {
      for (let i = 0; i < n; i++) {
        const y = -24 - i * 15;
        const coin = `M${x - 21} ${y}a21 9 0 1 0 42 0a21 9 0 1 0-42 0`;
        cut(g, coin, 9);
        fill(g, `M${x - 21} ${y}v9a21 9 0 0 0 42 0v-9Z`, C1);
        fill(g, coin, C4);
      }
    }
  }],
  [740, 476, (g) => {
    fill(g, "M-44 -130h62l26 26v88q0 8-8 8h-80q-8 0-8-8v-106q0-8 8-8Z", C0, 0.7);
    line(g, "M-44 -130h62l26 26v88q0 8-8 8h-80q-8 0-8-8v-106q0-8 8-8ZM18 -130v26h26", C3, 4);
    [40, 64, 64, 46].forEach((w, i) => line(g, `M-36 ${-106 + i * 17}h${w}`, C4, 7));
    cut(g, "M10 -28a28 28 0 1 0 56 0a28 28 0 1 0-56 0", 8);
    fill(g, "M12 -28a26 26 0 1 0 52 0a26 26 0 1 0-52 0Z", C2);
    cut(g, "M26 -28l9 9 16-18", 8);
  }],
];

/* the roadmap: a 7 x 7 tiled platform whose route rises step by step to a tower under a glass cube */
const ROUTE = [[0, 6], [1, 6], [2, 6], [2, 5], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [5, 2], [5, 1], [6, 1], [6, 0]];
const cell = (i: number) => (i - 3) * 0.72;
/** The same isometric view as the flat platform: world units to the 900 x 620 picture. */
const iso = (x: number, y: number, z: number) => `${450 + (x - z) * 67.2} ${366 + (x + z) * 32.8 - y * 83}`;
const face = (...p: [number, number, number][]) => `M${p.map((v) => iso(...v)).join("L")}Z`;

/** A square column of half width h from y0 up to y1: the two walls facing the viewer, then the top. */
function column(g: G, x: number, z: number, h: number, y0: number, y1: number, [left, right, top, edge]: string[], alpha: number) {
  const front = face([x - h, y1, z + h], [x + h, y1, z + h], [x + h, y0, z + h], [x - h, y0, z + h]);
  const side = face([x + h, y1, z + h], [x + h, y1, z - h], [x + h, y0, z - h], [x + h, y0, z + h]);
  const lid = face([x - h, y1, z - h], [x + h, y1, z - h], [x + h, y1, z + h], [x - h, y1, z + h]);
  for (const d of [front, side, lid]) cut(g, d, 7);
  fill(g, front, left, alpha);
  fill(g, side, right, alpha);
  fill(g, lid, top, alpha);
  line(g, lid, edge, 3.4, Math.min(1, alpha + 0.25));
}

function roadmap(g: G) {
  g.lineJoin = g.lineCap = "round";
  column(g, 0, 0, 2.7, -0.34, -0.06, [C1, C0, C0, C3], 0.35);
  const cells = Array.from({ length: 49 }, (_, i) => [i % 7, (i / 7) | 0]).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  const tops: [number, number, number][] = [];
  for (const [i, j] of cells) {
    const k = ROUTE.findIndex((c) => c[0] === i && c[1] === j);
    const last = k === ROUTE.length - 1;
    const y = k < 0 ? 0.08 : last ? 1.19 : 0.26 + k * 0.025;
    if (k >= 0) tops[k] = [cell(i), y, cell(j)];
    column(g, cell(i), cell(j), 0.29, -0.06, y, k < 0 ? [C1, C0, C0, C1] : [C2, C1, C3, C4], k < 0 ? 0.55 : 1);
  }
  /* the line of light along the route, set off from the tiles by a gap */
  const trail = `M${tops.map(([x, y, z]) => iso(x, y + 0.12, z)).join("L")}`;
  cut(g, trail, 19);
  line(g, trail, C4, 8);
  /* the glass cube floating above the tower, with its shard inside */
  const [x, , z] = tops[ROUTE.length - 1];
  const turn = (a: number, y: number, b: number): [number, number, number] => [x + (a * 0.878 + b * 0.479) * 0.46, 2.2 + y * 0.46, z + (b * 0.878 - a * 0.479) * 0.46];
  const edges = [-1, 1].map((y) => face(turn(-1, y, -1), turn(1, y, -1), turn(1, y, 1), turn(-1, y, 1))).join("") +
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => `M${iso(...turn(a, -1, b))}L${iso(...turn(a, 1, b))}`).join("");
  line(g, edges, C3, 4.5);
  const tips: [number, number][] = [[0.55, 0], [0, 0.55], [-0.55, 0], [0, -0.55]];
  for (const y of [0.62, -0.62]) {
    tips.forEach(([a, b], i) => {
      const [c, d] = tips[(i + 1) % 4];
      fill(g, face(turn(0, y, 0), turn(a, 0, b), turn(c, 0, d)), [C4, C2, C3, C1][(i + (y > 0 ? 0 : 1)) % 4]);
    });
  }
}

const within = (v: number, limit: number) => Math.max(-limit, Math.min(limit, v));

/*
 * Each picture is drawn flat, then its painted pixels become particle homes and colours. `depth`
 * says how far toward the viewer a point of the picture sits, so that turning it shows real relief.
 */
const DRAW: Record<Shape, { w: number; h: number; unit: number; paint: (g: G) => void; depth: (x: number, y: number, green: number, alpha: number) => number }> = {
  roadmap: {
    w: 900,
    h: 620,
    unit: 84,
    paint: roadmap,
    /* the cube floats forward; on the platform, lower on screen is nearer */
    depth: (x, y) => (x > 650 && y < 255 ? 0.75 : within((y - 366) / 135, 1.3)),
  },
  supply: {
    w: 900,
    h: 620,
    unit: 84,
    /* the forecast stands out in front; the four around it recede with the ring */
    depth(x, y) {
      const r = Math.hypot((x - 450) / 165, (y - 305) / 190);
      return r < 1 ? 1.35 - r * 0.45 : within((y - 330) / 175, 1.2);
    },
    paint(g) {
      g.lineJoin = g.lineCap = "round";
      /* the ring joining the four, and the feed from each to the forecast */
      line(g, "M100 330a350 235 0 1 0 700 0a350 235 0 1 0-700 0", C2, 3.6, 0.6);
      line(g, "M260 355a190 90 0 1 0 380 0a190 90 0 1 0-380 0", C1, 3.2, 0.6);
      g.setLineDash([5, 11]);
      for (const [x, y] of ART) line(g, `M${x} ${y + 8}Q${(x + 450) / 2} ${y + 8} 450 366`, C3, 4, 0.7);
      g.setLineDash([]);
      for (const [x, y, paint] of ART) {
        g.save();
        g.translate(x, y);
        g.globalCompositeOperation = "destination-out";
        g.fill(new Path2D("M0 -56L112 0V20L0 76L-112 20V0Z"));
        g.globalCompositeOperation = "source-over";
        block(g, 0, 0, 106, 18);
        g.scale(1.2, 1.2);
        paint(g);
        g.restore();
      }
      g.globalCompositeOperation = "destination-out";
      g.fill(new Path2D("M450 164L548 212V312L610 390V410L450 490L290 410V390L352 312V212Z"));
      g.globalCompositeOperation = "source-over";
      block(g, 450, 388, 158, 20);
      block(g, 450, 362, 122, 22);
      /* the hollow glass cube */
      g.save();
      g.translate(450, 362);
      line(g, "M-96 -48L0 -96L96 -48", C0, 3.4, 0.7);
      /* inside it: demand so far, then where it is heading */
      g.translate(0, -94);
      g.scale(1.18, 1.18);
      [28, 44, 36, 56].forEach((h, i) => fill(g, `M${-68 + i * 22} ${50 - h}h14v${h}h-14Z`, C3));
      fill(g, "M12 -12L66 -66V-10Z", C1, 0.5);
      line(g, "M-64 18L-43 -2L-22 6L-1 -18L12 -12", C4, 6);
      g.setLineDash([3, 10]);
      line(g, "M12 -12L32 -30L46 -28L66 -48", C4, 6);
      g.setLineDash([]);
      fill(g, "M3 -12a9 9 0 1 0 18 0a9 9 0 1 0-18 0Z", C4);
      g.scale(1 / 1.18, 1 / 1.18);
      g.translate(0, 94);
      line(g, "M0 -196L96 -148V-48L0 0L-96 -48V-148Z", C3, 5);
      line(g, "M-96 -148L0 -100L96 -148M0 -100V-76M0 -18V0", C3, 4, 0.8);
      g.restore();
    },
  },
  launch: {
    w: 900,
    h: 620,
    unit: 92,
    /* a rounded rocket, with the near half of each orbit passing in front of it and the far half behind */
    depth(x, y, green, alpha) {
      const c = Math.cos(Math.PI / 5);
      const n = Math.sin(Math.PI / 5);
      const u = (x - 450) * c + (y - 310) * n;
      const v = (y - 310) * c - (x - 450) * n;
      /* the orbits are the only half-transparent, darker strokes */
      const orbit = alpha < 200 && green < 150;
      if (!orbit && Math.abs(u) < 170 && v > -285 && v < 300) return 0.15 + Math.sqrt(Math.max(0, 1 - (u / 95) ** 2)) * 0.9;
      return within((y - 310) / 105, 1.6);
    },
    paint(g) {
      g.lineJoin = g.lineCap = "round";
      /* two tilted orbits */
      for (const [tilt, rx, ry] of [[0.35, 330, 105], [-0.42, 350, 95]]) {
        g.beginPath();
        g.ellipse(450, 310, rx, ry, tilt, 0, Math.PI * 2);
        g.strokeStyle = C1;
        g.globalAlpha = 0.5;
        g.lineWidth = 3;
        g.stroke();
        g.globalAlpha = 1;
      }
      g.translate(450, 310);
      g.rotate(Math.PI / 5);
      g.translate(-300, -300);
      const flame = g.createLinearGradient(0, 410, 0, 600);
      flame.addColorStop(0, "rgba(47,208,238,1)");
      flame.addColorStop(0.4, "rgba(0,180,216,0.85)");
      flame.addColorStop(1, "rgba(14,143,176,0.15)");
      for (const [x, len] of [[266, 135], [300, 190], [334, 135]]) fill(g, `M${x - 18} 420L${x} ${420 + len}L${x + 18} 420Z`, flame as unknown as string);
      for (const side of [-1, 1]) fill(g, `M${300 + side * 70} 276L${300 + side * 152} 422L${300 + side * 60} 392Z`, C1);
      const body = "M300 36C412 128 402 300 362 402H238C198 300 188 128 300 36Z";
      cut(g, body, 9);
      const skin = g.createLinearGradient(220, 0, 380, 0);
      skin.addColorStop(0, C4);
      skin.addColorStop(0.5, C2);
      skin.addColorStop(1, C0);
      fill(g, body, skin as unknown as string);
      cut(g, "M226 348H374", 7);
      g.globalCompositeOperation = "destination-out";
      g.beginPath();
      g.arc(300, 212, 44, 0, Math.PI * 2);
      g.fill();
      g.globalCompositeOperation = "source-over";
      line(g, "M268 212a32 32 0 1 0 64 0a32 32 0 1 0-64 0", C4, 7);
    },
  },
};

const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** One particle on each point of an even grid that the picture paints: [x, y, z] and [r, g, b, a]. */
function sample(shape: Shape, gap: number) {
  const { w, h, unit, paint, depth } = DRAW[shape];
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  paint(g);
  const data = g.getImageData(0, 0, w, h).data;
  const homes: number[] = [];
  const colours: number[] = [];
  let i = 0;
  for (let y = gap / 2; y < h; y += gap) {
    for (let x = gap / 2; x < w; x += gap) {
      const at = (Math.floor(y) * w + Math.floor(x)) * 4;
      if (data[at + 3] < 40) continue;
      i++;
      const z = depth(x, y, data[at + 1], data[at + 3]) + (rnd(i + 13) - 0.5) * 0.03;
      /* pulled in or pushed out against the perspective, so that seen head on the picture is exact */
      const k = (12 - z) / 12;
      homes.push(((x + (rnd(i) - 0.5) * 0.2 - w / 2) / unit) * k, ((h / 2 - y - (rnd(i + 7) - 0.5) * 0.2) / unit) * k, z);
      colours.push(data[at] / 255, data[at + 1] / 255, data[at + 2] / 255, data[at + 3] / 255);
    }
  }
  return { homes, colours };
}

/* all movement happens on the graphics card; the processor only picks the next shape */
const VERTEX = `
attribute vec3 from; attribute vec3 to; attribute vec4 cfrom; attribute vec4 cto; attribute float seed;
uniform float t, p, size, aspect, scale, feed, deep; uniform vec2 turn, mouse;
varying vec3 col; varying float a;
void main(){
  float k = clamp((p - seed*.35)/.65, 0., 1.); k = k*k*(3.-2.*k);
  vec3 q = mix(from, to, k);
  float chaos = sin(k*3.14159), s = seed*6.283;
  q.y += chaos * (.25 + seed*.9);
  q.x += chaos * sin(q.y*2.4 + s + t*2.) * .28;
  /* between pictures the particles fly out toward the viewer and away */
  q.z = q.z * deep + chaos * (seed - .4) * 3.6;
  q += vec3(sin(t*.9+s*3.), cos(t*1.1+s*5.), sin(t*.7+s)) * .002;
  float cy = cos(turn.y), sy = sin(turn.y), cx = cos(turn.x), sx = sin(turn.x);
  q = vec3(cy*q.x + sy*q.z, q.y, -sy*q.x + cy*q.z);
  q = vec3(q.x, cx*q.y - sx*q.z, sx*q.y + cx*q.z) * scale;
  /* particles under the cursor rise toward the viewer; they never part, so the picture stays whole */
  q.z += smoothstep(1.5, 0., length(q.xy - mouse)) * .38;
  float depth = 12. - q.z, f = 3.1716;
  gl_Position = vec4(q.x*f/aspect, q.y*f, 0., depth);
  /* rings of light travel in toward the forecast (supply), or up the roadmap and the rocket */
  vec2 home = to.xy - vec2(0., -.2);
  float ring = mix(dot(home, vec2(-.59, -.81)), length(home * vec2(1., 1.45)), feed);
  float pulse = pow(.5 + .5*sin(ring*2.2 + t*2.4), 10.);
  vec4 paint = mix(cfrom, cto, k);
  gl_PointSize = size * (.97 + seed*.06 + pulse*.12) * (12./depth);
  /* nearer is lighter, farther is dimmer */
  float near = clamp(q.z * .55, -1., 1.);
  col = mix(paint.rgb, vec3(.42, .9, 1.), pulse*.4) * (1. + near*.2);
  a = min(1., paint.a * (1.12 + pulse*.4)) * (1. + min(near, 0.)*.14) * (1. - chaos*.35);
}`;

const FRAGMENT = `
precision mediump float;
varying vec3 col; varying float a;
void main(){
  float d = length(gl_PointCoord - .5); if (d > .5) discard;
  float al = smoothstep(.5,.4,d) * a;
  gl_FragColor = vec4(col * al, al);
}`;

const MORPH = 1.6;

/** Draws into the canvas until `stop`; returns controls, or null where WebGL is unavailable. */
function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const gap = matchMedia("(max-width: 900px)").matches ? 3.8 : 2.7;
  const raw = { roadmap: sample("roadmap", gap), supply: sample("supply", gap), launch: sample("launch", gap) };
  const N = Math.max(...Object.values(raw).map((r) => r.homes.length)) / 3;
  /* shuffle, so that a change of picture mixes every particle; spares stay invisible */
  const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => rnd(a + 5) - rnd(b + 5));
  const build = ({ homes, colours }: ReturnType<typeof sample>) => {
    const count = homes.length / 3;
    const xyz = new Float32Array(N * 3);
    const rgba = new Float32Array(N * 4);
    order.forEach((slot, i) => {
      const k = i % count;
      xyz.set(homes.slice(k * 3, k * 3 + 3), slot * 3);
      if (i < count) rgba.set(colours.slice(k * 4, k * 4 + 4), slot * 4);
    });
    return { xyz, rgba };
  };
  const shapes = { roadmap: build(raw.roadmap), supply: build(raw.supply), launch: build(raw.launch) };
  /* the starting state: a loose cloud */
  const cloud = new Float32Array(N * 3);
  const seeds = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = rnd(i + 41) * Math.PI * 2;
    const b = Math.acos(2 * rnd(i + 42) - 1);
    const r = 2 + rnd(i + 43) * 3.2;
    cloud.set([r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a) * 0.8, r * Math.cos(b) * 0.7], i * 3);
    seeds[i] = rnd(i + 44);
  }
  const from = new Float32Array(cloud);
  const to = new Float32Array(shapes.supply.xyz);
  const cfrom = new Float32Array(N * 4);
  const cto = new Float32Array(shapes.supply.rgba);

  const attribute = (name: string, data: Float32Array, size: number) => {
    const buffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0);
    return () => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
    };
  };
  const sendFrom = attribute("from", from, 3);
  const sendTo = attribute("to", to, 3);
  const sendCfrom = attribute("cfrom", cfrom, 4);
  const sendCto = attribute("cto", cto, 4);
  attribute("seed", seeds, 1);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const U = { t: u("t"), p: u("p"), size: u("size"), aspect: u("aspect"), scale: u("scale"), turn: u("turn"), mouse: u("mouse"), feed: u("feed"), deep: u("deep") };
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let current: Shape = "supply";
  let progress = 0;
  let time = 0;
  let last = 0;
  let raf = 0;
  const mouse = { x: 0, y: 0, in: false, near: false, px: 0, py: 0 };
  const turn = { x: 0, y: 0 };
  const speed = { x: 0, y: 0 };
  let deep = 1;
  let aspect = 1.5;

  const draw = () => {
    gl.uniform1f(U.t, time);
    gl.uniform1f(U.p, progress);
    gl.uniform1f(U.feed, current === "supply" ? 1 : 0);
    gl.uniform2f(U.turn, turn.x, turn.y);
    gl.uniform1f(U.deep, deep);
    const half = 12 / 3.1716;
    gl.uniform2f(U.mouse, mouse.in ? mouse.x * half * aspect : 99, mouse.in ? mouse.y * half : 99);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, N);
  };

  const tick = (now: number) => {
    const dt = Math.min(now - last, 50) / 1000;
    last = now;
    time += dt;
    progress = Math.min(1, progress + dt / MORPH);
    /* the cursor anywhere over the hero turns the picture; without one it sways slowly on its own */
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const aim = {
      x: mouse.near ? -clamp(mouse.py) * 0.24 : Math.sin(time * 0.27) * 0.05,
      y: mouse.near ? clamp(mouse.px) * 0.46 : Math.sin(time * 0.4) * 0.17,
    };
    /* a critically damped spring: it follows closely and never overshoots */
    for (const k of ["x", "y"] as const) {
      speed[k] += ((aim[k] - turn[k]) * 42 - speed[k] * 13) * dt;
      turn[k] += speed[k] * dt;
    }
    deep += ((mouse.near ? 1.25 : 1) - deep) * (1 - Math.exp(-dt * 4));
    draw();
    raf = requestAnimationFrame(tick);
  };

  return {
    resize(width: number, height: number) {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      aspect = width / height;
      const half = 12 / 3.1716;
      /* fit the 900 x 620 pictures (10.7 world units wide), then size dots to the grid spacing */
      const scale = Math.min(1, (2 * half * aspect) / 10.75, (2 * half) / 7.4);
      const spacing = ((height / (2 * half)) * scale * gap) / 86;
      gl.uniform1f(U.aspect, aspect);
      gl.uniform1f(U.scale, scale);
      gl.uniform1f(U.size, ratio * Math.max(1.4, spacing * 1.12));
      draw();
    },
    /** Aim at a picture: from wherever the particles are, or from a loose cloud when `gather`. */
    show(next: Shape, instant: boolean, gather: boolean) {
      if (gather) {
        from.set(cloud);
        cfrom.fill(0);
      } else if (next !== current) {
        for (let j = 0; j < N; j++) {
          const k0 = Math.max(0, Math.min(1, (progress - seeds[j] * 0.35) / 0.65));
          const k = k0 * k0 * (3 - 2 * k0);
          for (let c = j * 3; c < j * 3 + 3; c++) from[c] += (to[c] - from[c]) * k;
          for (let c = j * 4; c < j * 4 + 4; c++) cfrom[c] += (cto[c] - cfrom[c]) * k;
        }
      }
      if (gather || next !== current) {
        to.set(shapes[next].xyz);
        cto.set(shapes[next].rgba);
        sendFrom();
        sendTo();
        sendCfrom();
        sendCto();
        current = next;
        progress = 0;
      }
      if (instant) progress = 1;
      draw();
    },
    run(on: boolean) {
      cancelAnimationFrame(raf);
      if (!on) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    },
    /** x and y are measured on the canvas, for the bulge under the cursor; px and py from the centre of the screen, for the turn. */
    point(x: number, y: number, inside: boolean, near: boolean, px = 0, py = 0) {
      mouse.x = x;
      mouse.y = y;
      mouse.px = px;
      mouse.py = py;
      mouse.in = inside;
      mouse.near = near;
    },
  };
}

type Props = { shape: Shape; visible: boolean; running: boolean; still: boolean; onUnsupported: () => void };

export function ParticleField({ shape, visible, running, still, onUnsupported }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const field = useRef<ReturnType<typeof start>>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const f = start(canvas);
    field.current = f;
    if (!f) {
      onUnsupported();
      return;
    }
    const resize = new ResizeObserver(() => {
      if (canvas.clientWidth && canvas.clientHeight) f.resize(canvas.clientWidth, canvas.clientHeight);
    });
    resize.observe(canvas);
    const host = canvas.closest("section") ?? canvas;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = 1 - ((e.clientY - r.top) / r.height) * 2;
      const px = (e.clientX / window.innerWidth) * 2 - 1;
      const py = 1 - (e.clientY / window.innerHeight) * 2;
      f.point(x, y, Math.abs(x) <= 1 && Math.abs(y) <= 1, true, px, py);
    };
    const leave = () => f.point(0, 0, false, false);
    host.addEventListener("pointermove", move as EventListener);
    host.addEventListener("pointerleave", leave);
    return () => {
      f.run(false);
      resize.disconnect();
      host.removeEventListener("pointermove", move as EventListener);
      host.removeEventListener("pointerleave", leave);
    };
  }, [onUnsupported]);

  const hidden = useRef(true);
  useEffect(() => {
    /* arriving from another scene, the particles gather again */
    field.current?.show(shape, still, visible && hidden.current && !still);
    hidden.current = !visible;
  }, [shape, still, visible]);

  useEffect(() => {
    field.current?.run(running && !still);
    return () => field.current?.run(false);
  }, [running, still]);

  return <canvas ref={ref} className="absolute inset-0 size-full" />;
}
