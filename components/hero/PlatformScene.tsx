"use client";

import { useEffect, useRef } from "react";

/**
 * AI Strategy and Roadmaps: a dark tiled platform. The tiles along one route rise and light up,
 * a line of light runs over them to a tower, and a glass cube floats above it. Drawn on a 2D
 * canvas with the same camera and measurements as the approved design, in the site's cyans.
 */

type V = [number, number, number];

const SIDE = 7;
const STEP = 0.72;
const at = (i: number) => (i - (SIDE - 1) / 2) * STEP;
/* the route, as [x, z] cells */
const ROUTE = [[0, 6], [1, 6], [2, 6], [2, 5], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [5, 2], [5, 1], [6, 1], [6, 0]];
const LAST = ROUTE.length - 1;
const TRAIL: V[] = ROUTE.map(([x, z], k) => [at(x), k === LAST ? 1.36 : 0.43 + k * 0.025, at(z)]);
const PERCH: V = [at(6), 2.15, at(0)];

/* the camera sits at (10, 8.6, 10) and looks at (0, 0.7, 0) */
const LEN = Math.hypot(10, 7.9, 10);
const FWD: V = [-10 / LEN, -7.9 / LEN, -10 / LEN];
const RIGHT: V = [Math.SQRT1_2, 0, -Math.SQRT1_2];
const UP: V = [
  RIGHT[1] * FWD[2] - RIGHT[2] * FWD[1],
  RIGHT[2] * FWD[0] - RIGHT[0] * FWD[2],
  RIGHT[0] * FWD[1] - RIGHT[1] * FWD[0],
];

type RGB = [number, number, number];
const STEEL: RGB = [32, 52, 62];
const TEAL: RGB = [0, 180, 216];
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c: RGB, k = 1, a = 1) => `rgba(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0},${a})`;

/** The outline of a rounded square, going round once. */
function outline(half: number, radius: number) {
  const pts: [number, number][] = [];
  const c = half - radius;
  [[c, c], [-c, c], [-c, -c], [c, -c]].forEach(([x, z], q) => {
    for (let i = 0; i <= 2; i++) {
      const a = (q + i / 2) * (Math.PI / 2);
      pts.push([x + Math.cos(a) * radius, z + Math.sin(a) * radius]);
    }
  });
  return pts;
}
const TILE = outline(0.31, 0.07);
const CAP = outline(0.2, 0.05);
const BASE = outline((SIDE * STEP + 0.35) / 2, 0.14);
const RIM = outline((SIDE * STEP + 0.3) / 2, 0.12);

const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function start(canvas: HTMLCanvasElement) {
  const screen = canvas.getContext("2d");
  /* the platform itself barely changes once built, so it is drawn on its own sheet and reused */
  const sheet = document.createElement("canvas");
  const under = sheet.getContext("2d");
  if (!screen || !under) return null;
  /* whichever of the two is being drawn on */
  let g: CanvasRenderingContext2D = screen;
  let drawnAs = "";
  const tiles = Array.from({ length: SIDE * SIDE }, (_, i) => {
    const x = i % SIDE;
    const z = (i / SIDE) | 0;
    const k = ROUTE.findIndex((c) => c[0] === x && c[1] === z);
    return {
      x, z, h: 0.05, v: 0, glow: 0,
      to: k < 0 ? 0.14 : k === LAST ? 1.25 : 0.32 + k * 0.025,
      lit: k < 0 ? 0 : 0.45 + 0.55 * (k / LAST),
    };
  });

  let width = 0;
  let height = 0;
  let unit = 1;
  let time = 0;
  let since = 0;
  let last = 0;
  let raf = 0;
  let turn = 0;
  const mouse = { x: 0, y: 0 };
  /* 60 frames a second is plenty on a desktop; phones get 30, which spares their processor */
  const gap = matchMedia("(max-width: 900px)").matches ? 31 : 15;
  let cos = 1;
  let sin = 0;
  let lift = -0.35;

  /** Turn with the platform, then look through the camera. */
  const project = (x: number, y: number, z: number): [number, number] => {
    const wx = cos * x + sin * z;
    const wz = -sin * x + cos * z;
    const wy = y + lift - 0.7;
    return [
      width / 2 + (wx * RIGHT[0] + wz * RIGHT[2]) * unit,
      height / 2 - (wx * UP[0] + wy * UP[1] + wz * UP[2]) * unit,
    ];
  };
  const depth = (x: number, z: number) => (cos * x + sin * z) * FWD[0] + (-sin * x + cos * z) * FWD[2];

  const path = (pts: [number, number][], close = true) => {
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    if (close) g.closePath();
  };

  /** A rounded block standing at (cx, cz): the walls facing the camera, then the top. */
  const block = (cx: number, cz: number, shape: [number, number][], y0: number, y1: number, colour: RGB, top: number) => {
    for (let i = 0; i < shape.length; i++) {
      const [ax, az] = shape[i];
      const [bx, bz] = shape[(i + 1) % shape.length];
      const len = Math.hypot(bz - az, ax - bx) || 1;
      const nx = (bz - az) / len;
      const nz = (ax - bx) / len;
      const wx = cos * nx + sin * nz;
      const wz = -sin * nx + cos * nz;
      if (wx * FWD[0] + wz * FWD[2] >= 0) continue;
      /* the face toward the left catches more light than the one toward the right */
      const shade = 0.34 + 0.38 * Math.max(0, wz) + 0.14 * Math.max(0, wx);
      const quad = [project(cx + ax, y1, cz + az), project(cx + bx, y1, cz + bz), project(cx + bx, y0, cz + bz), project(cx + ax, y0, cz + az)];
      /* a gradient only where it shows, on lit walls and the base: building one per wall is slow */
      let paint: string | CanvasGradient = css(colour, shade * 0.95);
      if (colour[1] > 70) {
        paint = g.createLinearGradient(0, Math.min(quad[0][1], quad[1][1]), 0, Math.max(quad[2][1], quad[3][1]));
        paint.addColorStop(0, css(colour, shade * 1.25));
        paint.addColorStop(1, css(colour, shade * 0.62));
      }
      path(quad);
      g.fillStyle = g.strokeStyle = paint;
      g.lineWidth = 0.8;
      g.fill();
      g.stroke();
    }
    const face = shape.map(([x, z]) => project(cx + x, y1, cz + z));
    const sheen = g.createLinearGradient(face[6][0], face[6][1], face[0][0], face[0][1]);
    sheen.addColorStop(0, css(colour, top * 1.16));
    sheen.addColorStop(1, css(colour, top * 0.86));
    path(face);
    g.fillStyle = sheen;
    g.fill();
    g.strokeStyle = css(mix(colour, [150, 225, 242], 0.45), 1, 0.42);
    g.lineWidth = 1;
    g.stroke();
  };

  const lengths = TRAIL.slice(1).map((p, i) => Math.hypot(p[0] - TRAIL[i][0], p[1] - TRAIL[i][1], p[2] - TRAIL[i][2]));
  const total = lengths.reduce((a, b) => a + b, 0);
  /** The point a fraction f of the way along the trail. */
  const along = (f: number): V => {
    let d = f * total;
    let i = 0;
    while (i < lengths.length - 1 && d > lengths[i]) d -= lengths[i++];
    const k = Math.min(1, d / lengths[i]);
    return [0, 1, 2].map((c) => TRAIL[i][c] + (TRAIL[i + 1][c] - TRAIL[i][c]) * k) as V;
  };

  const glow = (x: number, y: number, r: number, a: number) => {
    const halo = g.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
    halo.addColorStop(0, css(TEAL, 1, a));
    halo.addColorStop(1, css(TEAL, 1, 0));
    g.fillStyle = halo;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };

  /* the glass cube: far faces, the shard inside, then the near faces */
  const cube = () => {
    const cy = PERCH[1] + Math.sin(time * 1.6) * 0.06;
    const spin = time * 0.35 + 0.5;
    const c = Math.cos(spin);
    const s = Math.sin(spin);
    const h = 0.42;
    const corner = (x: number, y: number, z: number) => project(PERCH[0] + (c * x + s * z) * h, cy + y * h, PERCH[2] + (-s * x + c * z) * h);
    const faces: { n: V; v: V[] }[] = [
      { n: [0, 1, 0], v: [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]] },
      { n: [0, -1, 0], v: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]] },
      { n: [1, 0, 0], v: [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]] },
      { n: [-1, 0, 0], v: [[-1, -1, -1], [-1, 1, -1], [-1, 1, 1], [-1, -1, 1]] },
      { n: [0, 0, 1], v: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
      { n: [0, 0, -1], v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]] },
    ];
    const near = ({ n }: { n: V }) => {
      const x = c * n[0] + s * n[2];
      const z = -s * n[0] + c * n[2];
      return (cos * x + sin * z) * FWD[0] + n[1] * FWD[1] + (-sin * x + cos * z) * FWD[2] < 0;
    };
    const face = (v: V[], fill: number, line: number) => {
      path(v.map(([x, y, z]) => corner(x, y, z)));
      g.fillStyle = `rgba(111,220,240,${fill})`;
      g.fill();
      g.strokeStyle = `rgba(190,238,250,${line})`;
      g.lineWidth = 1.3;
      g.lineJoin = "round";
      g.stroke();
    };
    const centre = project(PERCH[0], cy, PERCH[2]);
    glow(centre[0], centre[1], Math.min(unit * 1.15, width - centre[0], centre[1]), 0.34);
    faces.filter((f) => !near(f)).forEach((f) => face(f.v, 0.07, 0.3));
    /* an eight-sided shard turning the other way */
    const a = time * 0.9;
    const tips: V[] = [0, 1, 2, 3].map((i) => [Math.cos(i * (Math.PI / 2) - a) * 0.55, 0, Math.sin(i * (Math.PI / 2) - a) * 0.55]);
    for (const y of [0.55, -0.55]) {
      tips.forEach((p, i) => {
        path([corner(0, y, 0), corner(...p), corner(...tips[(i + 1) % 4])]);
        g.fillStyle = css(mix(TEAL, [150, 232, 248], (i % 2) * 0.7 + (y > 0 ? 0.3 : 0)), 1, 0.92);
        g.fill();
      });
    }
    faces.filter(near).forEach((f) => face(f.v, f.n[1] ? 0.2 : 0.1, 0.8));
  };

  const ground = () => {
    g.clearRect(0, 0, width, height);
    const floor = project(0, -0.4, 0);
    /* a flat pool of light under the platform, kept inside the canvas so no edge shows */
    g.save();
    g.translate(floor[0], floor[1]);
    g.scale(1, 0.5);
    glow(0, 0, Math.min(width / 2, (height - floor[1]) * 2), 0.24);
    g.restore();

    block(0, 0, BASE, -0.34, -0.06, [20, 44, 54], 1);
    path(RIM.map(([x, z]) => project(x, -0.055, z)));
    g.strokeStyle = css(TEAL, 1, 0.75);
    g.lineWidth = 1.4;
    g.stroke();

    /* farthest first, so nearer blocks cover them */
    [...tiles]
      .sort((a, b) => depth(at(b.x), at(b.z)) - depth(at(a.x), at(a.z)))
      .forEach((t) => {
        const top = t.h - 0.06;
        const colour = mix(STEEL, TEAL, t.glow * 0.9);
        block(at(t.x), at(t.z), TILE, -0.06, top, colour, 1.06);
        if (t.glow > 0.02) {
          path(CAP.map(([x, z]) => project(at(t.x) + x, top, at(t.z) + z)));
          g.fillStyle = `rgba(111,220,240,${t.glow * 0.85})`;
          g.fill();
        }
      });

  };

  const draw = () => {
    /* steps of under half a pixel, so the sheet is redrawn a few times a second, not sixty */
    const angle = Math.round(turn / 0.0016) * 0.0016;
    cos = Math.cos(angle);
    sin = Math.sin(angle);
    lift = -0.35 - Math.round(mouse.y * 25) / 250;
    const key = `${angle} ${lift} ${sheet.width} ${sheet.height}`;
    const rising = since < 3;
    if (rising || key !== drawnAs) {
      g = under;
      ground();
      g = screen;
      drawnAs = rising ? "" : key;
    }
    g.clearRect(0, 0, width, height);
    g.drawImage(sheet, 0, 0, width, height);

    /* the line of light draws itself along the route once the blocks are up */
    const drawn = Math.max(0, Math.min(1, (since - 0.7) / 1.1));
    if (drawn > 0) {
      const line: [number, number][] = [];
      for (let i = 0; i <= 80; i++) line.push(project(...along((i / 80) * drawn)));
      g.lineCap = g.lineJoin = "round";
      for (const [w, style] of [[0.2, css(TEAL, 1, 0.2)], [0.09, css(TEAL, 1, 0.45)], [0.036, "#8fe4f4"]] as const) {
        path(line, false);
        g.strokeStyle = style;
        g.lineWidth = w * unit;
        g.stroke();
      }
      if (drawn === 1) {
        const [x, y] = project(...along((time * 0.3) % 1));
        glow(x, y, unit * 0.34, 0.9);
        g.beginPath();
        g.arc(x, y, unit * 0.07, 0, Math.PI * 2);
        g.fillStyle = "#d9f5fb";
        g.fill();
      }
    }

    /* motes lifting off the route, the same language as the particle scenes */
    for (let i = 0; i < 90; i++) {
      const p = along(rnd(i));
      const life = (time * (0.16 + rnd(i + 1) * 0.14) + rnd(i + 2)) % 1;
      const [x, y] = project(p[0] + (rnd(i + 3) - 0.5) * 0.5, p[1] + life * 1.1, p[2] + (rnd(i + 4) - 0.5) * 0.5);
      g.fillStyle = `rgba(111,220,240,${Math.sin(life * Math.PI) * 0.75 * drawn})`;
      g.beginPath();
      g.arc(x, y, 0.7 + rnd(i + 5) * 1.2, 0, Math.PI * 2);
      g.fill();
    }
    cube();
  };

  const step = (dt: number) => {
    since += dt;
    time += dt;
    const d = Math.min(dt, 0.033);
    for (const t of tiles) {
      if (since <= (t.x + t.z) * 0.035) continue; /* the rise sweeps across the platform */
      t.v += ((t.to - t.h) * 90 - t.v * 13) * d;
      t.h = Math.max(0.05, t.h + t.v * d);
      t.glow += (t.lit - t.glow) * Math.min(1, dt * 5);
    }
    turn += (mouse.x * 0.22 + Math.sin(time * 0.25) * 0.06 - turn) * 0.05;
  };

  const settle = () => {
    for (const t of tiles) [t.h, t.v, t.glow] = [t.to, 0, t.lit];
    since = 10;
  };

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    if (now - last < gap) return;
    step(Math.min(now - last, 50) / 1000);
    last = now;
    draw();
  };

  return {
    resize(w: number, h: number) {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = sheet.width = Math.round(w * ratio);
      canvas.height = sheet.height = Math.round(h * ratio);
      screen.setTransform(ratio, 0, 0, ratio, 0, 0);
      under.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawnAs = "";
      width = w;
      height = h;
      unit = h / (2 * Math.max(3.25, 3.9 / (w / h)));
      draw();
    },
    /** Flatten the platform so that the route rises again. */
    replay() {
      for (const t of tiles) [t.h, t.v, t.glow] = [0.05, 0, 0];
      since = 0;
      drawnAs = "";
    },
    still() {
      settle();
      draw();
    },
    run(on: boolean) {
      cancelAnimationFrame(raf);
      if (!on) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    },
    point(x: number, y: number) {
      mouse.x = x;
      mouse.y = y;
    },
  };
}

type Props = { visible: boolean; running: boolean; still: boolean };

export function PlatformScene({ visible, running, still }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof start>>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const s = start(canvas);
    scene.current = s;
    if (!s) return;
    const resize = new ResizeObserver(() => {
      if (canvas.clientWidth && canvas.clientHeight) s.resize(canvas.clientWidth, canvas.clientHeight);
    });
    resize.observe(canvas);
    const host = canvas.closest("section") ?? canvas;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      /* measured from the centre of the screen, not of the drawing */
      s.point(clamp((e.clientX / window.innerWidth) * 2 - 1), clamp((e.clientY / window.innerHeight) * 2 - 1));
    };
    const leave = () => s.point(0, 0);
    host.addEventListener("pointermove", move as EventListener);
    host.addEventListener("pointerleave", leave);
    return () => {
      s.run(false);
      resize.disconnect();
      host.removeEventListener("pointermove", move as EventListener);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    if (still) scene.current?.still();
    else if (visible) scene.current?.replay();
  }, [visible, still]);

  useEffect(() => {
    scene.current?.run(running && !still);
    return () => scene.current?.run(false);
  }, [running, still]);

  return <canvas ref={ref} className="absolute inset-0 size-full" />;
}
