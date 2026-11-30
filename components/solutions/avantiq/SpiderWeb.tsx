"use client";

import { useEffect, useRef } from "react";

/**
 * A spider web spun around the AvantiQ headline.
 *
 * Every knot where a spoke meets a thread is a small mass on a spring: pulled back to its rest
 * place, damped, and tied to its four neighbours, so a tug runs along the silk and rings out.
 * The pointer (or a finger) disturbs it, and each tile tied to it sends a bead down its line
 * that plucks the web where it lands.
 *
 * Built to be light: one 2D canvas, about 200 knots, two gradients per resize, no libraries.
 * The loop runs only while something is moving and stops when the hero is off screen. A device
 * that cannot keep up stops getting the idle plucks. Reduced motion gets a single still web.
 */
export type Anchor = { x: number; y: number };

const SPOKES = 22;
/* ring sizes as a share of the base ellipse; gaps widen outwards, as on a real web */
const RINGS = [0.3, 0.42, 0.55, 0.69, 0.84, 1.0, 1.18, 1.38, 1.6];
const RX = 560;
const RY = 330;
const SAG = 0.075;

const SPRING = 34; // pull back to rest
const TENSION = 150; // pull towards the neighbours' displacement
const DAMPING = 3.4;
const STEP = 1 / 60;
const REACH = 120; // how close the pointer has to be
const PLUCK_EVERY = 2300;
const BEAD_TIME = 0.8;

/* a fixed wobble so the web is hand-spun, not drawn with a compass */
const wobble = (i: number, j: number) => {
  const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return v - Math.floor(v) - 0.5;
};

export function SpiderWeb({ anchors, centerY, width }: {
  /** Tile positions, on a drawing `width` wide that is centred in the canvas. */
  anchors: Anchor[]; centerY: number; width: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const host = canvas.closest("section") ?? canvas.parentElement!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    const rings = RINGS.length;
    const count = SPOKES * rings;
    const rest = new Float32Array(count * 2);
    const off = new Float32Array(count * 2);
    const vel = new Float32Array(count * 2);
    const at = (spoke: number, ring: number) => ((spoke + SPOKES) % SPOKES) * rings + ring;

    let w = 0, h = 0, dpr = 1, cx = 0;
    let silk: CanvasGradient, bright: CanvasGradient;
    let ties: { tile: Anchor; knot: number }[] = [];
    let frame = 0, last = 0, spare = 0, timer = 0, turn = 0;
    let visible = false;
    let slow = 0;
    let saving = false; // set on devices that cannot keep up
    let bead: { tie: number; t: number } | null = null;
    const pointer = { x: 0, y: 0, seen: false };

    function layout() {
      w = canvas!.clientWidth;
      h = canvas!.clientHeight;
      // above 1.5x the extra pixels cost more than they show on hairlines
      dpr = saving ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      cx = w / 2;
      const scale = Math.min(1, Math.max(0.62, w / 1200));
      for (let s = 0; s < SPOKES; s++) {
        const angle = (s / SPOKES) * Math.PI * 2 + wobble(s, 1) * 0.12 + 0.13;
        for (let r = 0; r < rings; r++) {
          const k = RINGS[r] * (1 + wobble(s, r + 3) * 0.055) * scale;
          rest[at(s, r) * 2] = cx + Math.cos(angle) * RX * k;
          rest[at(s, r) * 2 + 1] = centerY + Math.sin(angle) * RY * k;
        }
      }
      // faint behind the words, clearest in a band around them, fading at the edges.
      // Drawn in a squashed space so the quiet zone is an ellipse.
      const far = 900 * Math.max(scale, 0.8);
      const make = (a: number) => {
        const g = ctx!.createRadialGradient(cx, centerY / 0.62, 0, cx, centerY / 0.62, far);
        g.addColorStop(0, "rgba(155,238,251,0)");
        g.addColorStop(0.34, `rgba(155,238,251,${a * 0.12})`);
        g.addColorStop(0.55, `rgba(155,238,251,${a})`);
        g.addColorStop(0.75, `rgba(155,238,251,${a * 0.75})`);
        g.addColorStop(1, `rgba(155,238,251,${a * 0.2})`);
        return g;
      };
      silk = make(0.34);
      bright = make(0.7);
      // tie each tile to the nearest knot that lies between it and the centre
      ties = w < 1280 ? [] : anchors.map((a) => {
        const tile = { x: cx + a.x - width / 2, y: a.y };
        const reach = Math.hypot(tile.x - cx, tile.y - centerY);
        let knot = 0, best = Infinity;
        for (let i = 0; i < count; i++) {
          const x = rest[i * 2], y = rest[i * 2 + 1];
          if (Math.hypot(x - cx, y - centerY) > reach - 80) continue;
          const d = Math.hypot(x - tile.x, y - tile.y);
          if (d < best) { best = d; knot = i; }
        }
        return { tile, knot };
      });
      draw();
    }

    const px = (i: number) => rest[i * 2] + off[i * 2];
    const py = (i: number) => rest[i * 2 + 1] + off[i * 2 + 1];

    /** Strokes the current path through the squashed gradient (the path keeps its shape). */
    function stroke(style: CanvasGradient, line: number) {
      ctx!.setTransform(dpr, 0, 0, dpr * 0.62, 0, 0);
      ctx!.strokeStyle = style;
      ctx!.lineWidth = line * 1.2;
      ctx!.stroke();
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      // spokes, running on past the outer thread to the edges
      ctx!.beginPath();
      for (let s = 0; s < SPOKES; s++) {
        ctx!.moveTo(cx + (px(at(s, 0)) - cx) * 0.5, centerY + (py(at(s, 0)) - centerY) * 0.5);
        for (let r = 0; r < rings; r++) ctx!.lineTo(px(at(s, r)), py(at(s, r)));
        const o = at(s, rings - 1);
        ctx!.lineTo(cx + (rest[o * 2] - cx) * 1.5, centerY + (rest[o * 2 + 1] - centerY) * 1.5);
      }
      stroke(silk, 1);

      // the spiral threads, each span sagging towards the middle
      ctx!.beginPath();
      for (let r = 0; r < rings; r++) {
        ctx!.moveTo(px(at(0, r)), py(at(0, r)));
        for (let s = 1; s <= SPOKES; s++) {
          const a = at(s - 1, r), b = at(s, r);
          const mx = (px(a) + px(b)) / 2, my = (py(a) + py(b)) / 2;
          ctx!.quadraticCurveTo(mx + (cx - mx) * SAG, my + (centerY - my) * SAG, px(b), py(b));
        }
      }
      stroke(silk, 1);

      // spans under strain catch the light
      ctx!.beginPath();
      let lit = false;
      for (let i = 0; i < count; i++) {
        if (Math.abs(off[i * 2]) + Math.abs(off[i * 2 + 1]) < 2.2) continue;
        const s = Math.floor(i / rings), r = i % rings;
        for (const j of [at(s + 1, r), at(s - 1, r)]) {
          const mx = (px(i) + px(j)) / 2, my = (py(i) + py(j)) / 2;
          ctx!.moveTo(px(i), py(i));
          ctx!.quadraticCurveTo(mx + (cx - mx) * SAG, my + (centerY - my) * SAG, px(j), py(j));
        }
        lit = true;
      }
      if (lit) stroke(bright, 1.4);

      // lines to the tiles, with a drop of dew where each meets the web
      for (const { tile, knot } of ties) {
        ctx!.beginPath();
        ctx!.moveTo(tile.x, tile.y);
        ctx!.lineTo(px(knot), py(knot));
        ctx!.strokeStyle = "rgba(155,238,251,0.42)";
        ctx!.lineWidth = 1.2;
        ctx!.stroke();
        ctx!.beginPath();
        ctx!.arc(px(knot), py(knot), 2.6, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(217,245,251,0.75)";
        ctx!.fill();
      }
      if (bead && ties[bead.tie]) {
        const { tile, knot } = ties[bead.tie];
        const t = bead.t * bead.t * (3 - 2 * bead.t);
        const x = tile.x + (px(knot) - tile.x) * t, y = tile.y + (py(knot) - tile.y) * t;
        for (const [size, alpha] of [[9, 0.2], [3.4, 1]]) {
          ctx!.beginPath();
          ctx!.arc(x, y, size, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(232,251,255,${alpha})`;
          ctx!.fill();
        }
      }
    }

    /** A kick to one knot, shared a little with the knots beside it. */
    function pluck(knot: number, vx: number, vy: number) {
      const s = Math.floor(knot / rings), r = knot % rings;
      const share: [number, number][] = [[knot, 1], [at(s + 1, r), 0.45], [at(s - 1, r), 0.45]];
      if (r > 0) share.push([knot - 1, 0.35]);
      if (r < rings - 1) share.push([knot + 1, 0.35]);
      for (const [i, k] of share) {
        vel[i * 2] += vx * k;
        vel[i * 2 + 1] += vy * k;
      }
    }

    /** One fixed physics step. Returns how much is still moving. */
    function simulate() {
      let energy = 0;
      for (let s = 0; s < SPOKES; s++) {
        for (let r = 0; r < rings; r++) {
          const i = at(s, r);
          const left = at(s - 1, r), right = at(s + 1, r);
          for (let d = 0; d < 2; d++) {
            const here = off[i * 2 + d];
            let sum = off[left * 2 + d] + off[right * 2 + d] - 2 * here;
            if (r > 0) sum += off[(i - 1) * 2 + d] - here;
            // the outermost knots are tied to the frame
            sum += r < rings - 1 ? off[(i + 1) * 2 + d] - here : -here;
            const force = -SPRING * here + TENSION * sum - DAMPING * vel[i * 2 + d];
            vel[i * 2 + d] += force * STEP;
          }
        }
      }
      for (let i = 0; i < count * 2; i++) {
        off[i] += vel[i] * STEP;
        // never let a hard flick tear the shape
        if (off[i] > 34) off[i] = 34;
        else if (off[i] < -34) off[i] = -34;
        energy = Math.max(energy, Math.abs(vel[i]) * 0.08 + Math.abs(off[i]));
      }
      return energy;
    }

    function tick(now: number) {
      frame = 0;
      const gap = now - last;
      const elapsed = Math.min(gap / 1000, 0.05);
      // a long run of slow frames: stop the web plucking itself, and draw fewer pixels.
      // It still answers a finger or a pointer.
      slow = gap > 45 ? slow + 1 : Math.max(0, slow - 1);
      if (!saving && slow > 24) {
        saving = true;
        bead = null;
        clearInterval(timer);
        layout();
      }
      last = now;
      spare += elapsed;
      let energy = 1;
      while (spare >= STEP) { energy = simulate(); spare -= STEP; }
      if (bead) {
        bead.t += elapsed / BEAD_TIME;
        if (bead.t >= 1) {
          const knot = ties[bead.tie]?.knot;
          if (knot !== undefined) {
            const dx = cx - rest[knot * 2], dy = centerY - rest[knot * 2 + 1];
            const len = Math.hypot(dx, dy) || 1;
            pluck(knot, (dx / len) * 230, (dy / len) * 230);
          }
          bead = null;
          energy = 1;
        }
      }
      draw();
      if (energy > 0.12 || bead) wake();
      else { off.fill(0); vel.fill(0); draw(); } // settled: stop until something moves
    }

    function wake() {
      if (frame || !visible || still.matches) return;
      frame = requestAnimationFrame((now) => {
        // starting from rest, do not count the time spent asleep
        if (now - last > 100) last = now - STEP * 1000;
        tick(now);
      });
    }

    /** Now and then something lands: down a tile's line, or straight onto the silk. */
    function idle() {
      if (!visible || still.matches || document.hidden) return;
      turn++;
      if (ties.length) {
        bead = { tie: (turn * 5) % ties.length, t: 0 };
      } else {
        const knot = at((turn * 7) % SPOKES, 3 + (turn % 4));
        pluck(knot, wobble(turn, 5) * 300, 190);
      }
      wake();
    }

    function onPointer(e: PointerEvent) {
      if (still.matches || !visible) return;
      const box = canvas!.getBoundingClientRect();
      const x = e.clientX - box.left, y = e.clientY - box.top;
      const tap = e.type === "pointerdown";
      const mx = pointer.seen && !tap ? x - pointer.x : 0;
      const my = pointer.seen && !tap ? y - pointer.y : 0;
      pointer.x = x;
      pointer.y = y;
      pointer.seen = true;
      let touched = false;
      for (let i = 0; i < count; i++) {
        const dx = px(i) - x, dy = py(i) - y;
        const d2 = dx * dx + dy * dy;
        if (d2 > REACH * REACH) continue;
        const d = Math.sqrt(d2) || 1;
        const near = 1 - d / REACH;
        // a tap pushes outwards; a moving pointer drags the silk along with it
        const push = tap ? 260 * near : 0;
        vel[i * 2] += (dx / d) * push + Math.max(-30, Math.min(30, mx)) * near * 5;
        vel[i * 2 + 1] += (dy / d) * push + Math.max(-30, Math.min(30, my)) * near * 5;
        touched = true;
      }
      if (touched) wake();
    }
    const onLeave = () => { pointer.seen = false; };

    function run() {
      clearInterval(timer);
      if (visible && !still.matches) {
        if (!saving) timer = window.setInterval(idle, PLUCK_EVERY);
        wake();
      } else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }
    const onMotionChange = () => { off.fill(0); vel.fill(0); bead = null; draw(); run(); };

    const sizes = new ResizeObserver(layout);
    sizes.observe(canvas);
    const sight = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    sight.observe(canvas);
    host.addEventListener("pointermove", onPointer as EventListener, { passive: true });
    host.addEventListener("pointerdown", onPointer as EventListener, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    still.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
      sizes.disconnect();
      sight.disconnect();
      host.removeEventListener("pointermove", onPointer as EventListener);
      host.removeEventListener("pointerdown", onPointer as EventListener);
      host.removeEventListener("pointerleave", onLeave);
      still.removeEventListener("change", onMotionChange);
    };
  }, [anchors, centerY, width]);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />;
}
