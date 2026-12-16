"use client";

import { useEffect, useRef } from "react";
import { WORK_OFFICES } from "@/lib/data";
import { LAND } from "@/lib/vx/land";

/* The contact hero's background: a dotted globe with the offices on it and a signal running from
   headquarters to each. Placement is in app/contact/contact.css (.globe). */

type V = [number, number, number];
const RAD = Math.PI / 180;
const vec = (lat: number, lon: number): V => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

function onLand(lat: number, lon: number) {
  let inside = false;
  for (const poly of LAND) for (let i = 0, j = poly.length - 2; i < poly.length; j = i, i += 2) {
    const x1 = poly[i], y1 = poly[i + 1], x2 = poly[j], y2 = poly[j + 1];
    if ((y1 > lat) !== (y2 > lat) && lon < (x2 - x1) * (lat - y1) / (y2 - y1) + x1) inside = !inside;
  }
  return inside;
}

/** A route between two places, lifted off the surface in proportion to its length. */
function route(a: V, b: V): V[] {
  const angle = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const lift = 0.04 + angle * 0.13;
  return Array.from({ length: 65 }, (_, i) => {
    const t = i / 64, p = Math.sin((1 - t) * angle) / Math.sin(angle), q = Math.sin(t * angle) / Math.sin(angle), h = 1 + lift * Math.sin(Math.PI * t);
    return [(a[0] * p + b[0] * q) * h, (a[1] * p + b[1] * q) * h, (a[2] * p + b[2] * q) * h];
  });
}

const LABELLED = new Set(["Detroit", "Abu Dhabi/Dubai", "Hyderabad"]);
const TILT = 24 * RAD;

export function OfficeGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dots: V[] = [];
    for (let lat = -58; lat <= 80; lat += 1.35) {
      const step = 1.35 / Math.cos(lat * RAD);
      for (let lon = -180; lon < 180; lon += step) if (onLand(lat, lon)) dots.push(vec(lat, lon));
    }
    const pins = WORK_OFFICES.map((o) => ({ name: o.name, at: vec(o.lat, o.lon) }));
    const routes = pins.slice(1).map((p) => route(pins[0].at, p.at));
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0, h = 0, frame = 0, visible = true;

    const draw = (ms: number) => {
      const t = still.matches ? 0 : ms / 1000;
      /* it sways between the Americas and India, so an office is always in view */
      const lon0 = (12 - 58 * Math.cos(t * 0.13)) * RAD;
      const cl = Math.cos(lon0), sl = Math.sin(lon0), ct = Math.cos(TILT), st = Math.sin(TILT);
      const narrow = w < 1024;
      const R = narrow ? Math.min(w * 0.72, h * 0.5) : Math.min(h * 0.66, w * 0.34);
      const cx = w * (narrow ? 0.78 : 0.615), cy = h * (narrow ? 0.66 : 0.64);
      const view = ([x, y, z]: V): V => {
        const x1 = x * cl - z * sl, z1 = x * sl + z * cl;
        return [x1, y * ct - z1 * st, y * st + z1 * ct];
      };

      ctx.clearRect(0, 0, w, h);

      /* atmosphere, then the body of the globe lit from the upper left */
      let g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.42);
      g.addColorStop(0, "rgba(0,180,216,.34)");
      g.addColorStop(0.3, "rgba(0,180,216,.1)");
      g.addColorStop(1, "rgba(0,180,216,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.42, 0, Math.PI * 2); ctx.fill();
      g = ctx.createRadialGradient(cx - R * 0.55, cy - R * 0.6, 0, cx, cy, R);
      g.addColorStop(0, "#0f4a5a");
      g.addColorStop(0.55, "#082b36");
      g.addColorStop(1, "#041920");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(152,219,232,.35)";
      ctx.lineWidth = 1;
      ctx.stroke();

      /* land, in four steps of brightness from the limb to the middle */
      const bands = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
      const s = Math.max(1.6, R / 190);
      for (const d of dots) {
        const [x, y, z] = view(d);
        if (z <= 0.02) continue;
        const k = s * (0.55 + 0.45 * z);
        bands[Math.min(3, z * 4 | 0)].rect(cx + x * R - k, cy - y * R - k, k * 2, k * 2);
      }
      [0.2, 0.38, 0.58, 0.78].forEach((a, i) => { ctx.fillStyle = `rgba(120,214,233,${a})`; ctx.fill(bands[i]); });

      const hidden = ([x, y, z]: V) => z < 0 && x * x + y * y < 1;
      ctx.lineCap = "round";
      routes.forEach((pts, n) => {
        const seen = pts.map(view);
        ctx.strokeStyle = "rgba(152,219,232,.42)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        let pen = false;
        for (const p of seen) {
          if (hidden(p)) { pen = false; continue; }
          if (pen) ctx.lineTo(cx + p[0] * R, cy - p[1] * R); else ctx.moveTo(cx + p[0] * R, cy - p[1] * R);
          pen = true;
        }
        ctx.stroke();
        if (still.matches) return;
        const head = ((t * 0.28 + n * 0.23) % 1.35) * 64;
        for (let i = Math.max(1, Math.floor(head) - 16); i <= Math.min(64, Math.floor(head)); i++) {
          const a = seen[i - 1], b = seen[i];
          if (hidden(a) || hidden(b)) continue;
          ctx.strokeStyle = `rgba(230,251,255,${Math.max(0, 1 - (head - i) / 16)})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(cx + a[0] * R, cy - a[1] * R); ctx.lineTo(cx + b[0] * R, cy - b[1] * R); ctx.stroke();
        }
      });

      ctx.font = `600 12px ${getComputedStyle(canvas).fontFamily}`;
      ctx.textBaseline = "middle";
      pins.forEach((p, i) => {
        const [x, y, z] = view(p.at);
        if (z <= 0.08) return;
        const px = cx + x * R, py = cy - y * R, fade = Math.min(1, (z - 0.08) * 4);
        ctx.globalAlpha = fade;
        const beat = still.matches ? 0.35 : (t * 0.6 + i * 0.19) % 1;
        ctx.strokeStyle = `rgba(0,212,255,${0.8 * (1 - beat)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px, py, 6 + beat * 22, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#00b4d8";
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(px, py, i ? 4.5 : 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (!narrow && LABELLED.has(p.name)) {
          const tw = ctx.measureText(p.name).width + 22, lx = px - tw / 2, ly = p.name === "Hyderabad" ? py + 16 : py - 42;
          ctx.fillStyle = "rgba(4,25,32,.82)";
          ctx.strokeStyle = "rgba(152,219,232,.45)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.roundRect(lx, ly, tw, 26, 13); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#e6fbff";
          ctx.fillText(p.name, lx + 11, ly + 13.5);
        }
        ctx.globalAlpha = 1;
      });
    };

    const loop = (ms: number) => {
      draw(ms);
      frame = visible && !still.matches ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };
    const sized = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * ratio; canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      wake();
    });
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    sized.observe(canvas);
    seen.observe(canvas);
    still.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
      still.removeEventListener("change", wake);
    };
  }, []);

  return <canvas ref={ref} className="globe" aria-hidden="true" />;
}
