/* A globe made of dots, with flights between the offices. It turns to face whichever city is asked
   for; with no city it keeps turning slowly. */
import { OFFICES } from "../data";
import { createStage, monoFont, prefersReducedMotion } from "../stage";

type Vector = [number, number, number];
type Point = [lon: number, lat: number];

/* the continents as rough outlines, which is all a globe of dots needs */
const LAND: Point[][] = [
  [[-168,65],[-160,71],[-130,70],[-95,72],[-80,73],[-62,60],[-55,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-84,30],[-90,29],[-97,27],[-97,21],[-90,19],[-87,21],[-88,16],[-83,10],[-78,8],[-85,10],[-95,16],[-105,20],[-110,23],[-117,33],[-124,40],[-124,48],[-135,57],[-150,61],[-165,55]],
  [[-55,60],[-42,60],[-20,70],[-18,80],[-35,83],[-60,81],[-70,77],[-55,70]],
  [[-78,8],[-62,11],[-50,0],[-35,-6],[-39,-15],[-48,-26],[-57,-36],[-65,-42],[-68,-53],[-74,-52],[-73,-40],[-71,-18],[-81,-5],[-79,2]],
  [[-17,15],[-17,21],[-10,29],[-6,36],[10,37],[20,31],[32,31],[34,27],[43,12],[51,12],[40,-3],[40,-15],[35,-24],[27,-34],[18,-34],[12,-18],[9,-1],[9,4],[-8,4],[-13,9]],
  [[44,-12],[50,-15],[47,-25],[44,-22]],
  [[35,28],[39,22],[43,13],[52,17],[59,22],[56,26],[52,24],[48,29],[45,30],[38,32]],
  [[-9,37],[-9,43],[-1,44],[-4,48],[2,51],[8,54],[18,55],[28,58],[30,70],[45,68],[70,73],[100,77],[140,73],[180,68],[178,64],[163,60],[160,52],[156,57],[141,54],[135,44],[129,42],[129,35],[126,35],[122,40],[118,38],[122,31],[117,23],[108,21],[109,12],[105,9],[100,13],[104,1],[98,8],[97,17],[92,22],[87,21],[82,17],[80,13],[77,8],[73,16],[72,21],[67,24],[57,25],[50,30],[45,30],[38,32],[35,36],[27,37],[26,40],[23,38],[19,42],[13,45],[18,40],[16,38],[10,44],[3,43],[-2,37]],
  [[5,58],[12,56],[18,59],[17,62],[24,66],[22,60],[30,60],[30,70],[18,70],[12,66],[5,62]],
  [[-5,50],[1,51],[-2,56],[-5,58],[-6,54]],
  [[130,32],[136,35],[141,36],[142,43],[140,41],[133,35]],
  [[95,5],[106,-6],[102,-5]],
  [[109,1],[117,7],[119,0],[115,-4],[110,-2]],
  [[131,-1],[150,-8],[141,-9]],
  [[114,-22],[122,-18],[131,-12],[137,-12],[142,-11],[153,-26],[150,-37],[140,-38],[131,-32],[115,-34]],
];

const inside = (lon: number, lat: number, ring: Point[]) => {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ax, ay] = ring[i], [bx, by] = ring[j];
    if (ay > lat !== by > lat && lon < ((bx - ax) * (lat - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
};

const rad = Math.PI / 180;
const vec = (lat: number, lon: number): Vector => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad)];

const STEP = 2;
function dots() {
  const out: Vector[] = [];
  for (let lat = -56; lat <= 80; lat += STEP) {
    /* fewer dots round the narrow circles near the poles, so they stay evenly spaced */
    const gap = STEP / Math.cos(lat * rad);
    for (let lon = -180; lon < 180; lon += gap) if (LAND.some((ring) => inside(lon, lat, ring))) out.push(vec(lat, lon));
  }
  return out;
}

const office = (name: string) => OFFICES.find((o) => o.name === name)!;
const HUBS = ["Detroit", "Hyderabad", "Abu Dhabi/Dubai"];

export function createEarth(canvas: HTMLCanvasElement, first: string | null) {
  const reduce = prefersReducedMotion();
  const land = dots();
  let city = first;
  /* the chosen city sits a little above and left of the middle, where it is never covered */
  const facing = () => {
    if (!city) return null;
    const o = office(city);
    return { lat: o.lat - 14, lon: o.lon + 8 };
  };
  const start = facing() ?? { lat: 18, lon: 30 };
  let lat = start.lat, lon = start.lon, last = 0;

  const stage = createStage(canvas, { frame(s, t) {
    const g = s.ctx, R = Math.min(s.w, s.h) * .42, cx = s.w / 2, cy = s.h / 2;
    const dt = Math.min(50, last ? t - last : 16);
    last = t;
    const goal = facing();
    if (!goal) { lon += dt * .004; lat += (18 - lat) * .03; }
    else {
      const sway = reduce ? 0 : Math.sin(t / 4200) * 6;
      const turn = ((((goal.lon + sway - lon) % 360) + 540) % 360) - 180;
      const ease = reduce ? 1 : .06;
      lon += turn * ease;
      lat += (goal.lat - lat) * ease;
    }
    const l = lon * rad, p = lat * rad;
    const cl = Math.cos(l), sl = Math.sin(l), cp = Math.cos(p), sp = Math.sin(p);
    const proj = (v: Vector, k = 1): Vector => {
      const x1 = v[0] * cl + v[1] * sl, y1 = -v[0] * sl + v[1] * cl;
      const depth = x1 * cp + v[2] * sp, up = -x1 * sp + v[2] * cp;
      return [cx + y1 * R * k, cy - up * R * k, depth * k];
    };
    g.clearRect(0, 0, s.w, s.h);

    /* the glow of the air round the edge, then the sphere itself */
    const air = g.createRadialGradient(cx, cy, R * .96, cx, cy, R * 1.19);
    air.addColorStop(0, "rgba(0,180,216,.42)");
    air.addColorStop(.35, "rgba(0,180,216,.12)");
    air.addColorStop(1, "rgba(0,180,216,0)");
    g.fillStyle = air; g.beginPath(); g.arc(cx, cy, R * 1.19, 0, 7); g.fill();
    const body = g.createRadialGradient(cx - R * .5, cy - R * .6, R * .1, cx, cy, R);
    body.addColorStop(0, "#124a5b"); body.addColorStop(.6, "#0a2a35"); body.addColorStop(1, "#06171d");
    g.fillStyle = body; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    g.strokeStyle = "rgba(111,220,240,.45)"; g.lineWidth = 1; g.stroke();

    const size = Math.max(1.3, R * .0078);
    g.fillStyle = "#6FDCF0";
    for (const v of land) {
      const [x, y, z] = proj(v);
      if (z <= 0) continue;
      g.globalAlpha = .12 + z * .72;
      g.beginPath(); g.arc(x, y, size * (.55 + z * .45), 0, 7); g.fill();
    }
    g.globalAlpha = 1;

    const names = city && !HUBS.includes(city) ? [city, ...HUBS] : HUBS;
    const routes = city
      ? names.filter((n) => n !== city).map((n) => [n, city!])
      : [["Detroit", "Hyderabad"], ["Detroit", "Abu Dhabi/Dubai"], ["Abu Dhabi/Dubai", "Hyderabad"]];
    /* anything lifted off the surface still shows past the edge, even from behind */
    const seen = ([x, y, z]: Vector) => z > 0 || Math.hypot(x - cx, y - cy) > R;
    routes.forEach(([from, to], n) => {
      const a = office(from), b = office(to);
      const va = vec(a.lat, a.lon), vb = vec(b.lat, b.lon);
      const angle = Math.acos(Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
      if (angle < .05) return;
      const at = (u: number) => {
        const v = va.map((q, i) => (Math.sin((1 - u) * angle) * q + Math.sin(u * angle) * vb[i]) / Math.sin(angle)) as Vector;
        return proj(v, 1 + angle * .06 * Math.sin(Math.PI * u));
      };
      const stroke = (u0: number, u1: number, color: string, width: number) => {
        g.strokeStyle = color; g.lineWidth = width; g.lineCap = "round";
        for (let i = 0; i < 40; i++) {
          const p0 = at(u0 + ((u1 - u0) * i) / 40), p1 = at(u0 + ((u1 - u0) * (i + 1)) / 40);
          if (!seen(p0) || !seen(p1)) continue;
          g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke();
        }
      };
      stroke(0, 1, "rgba(111,220,240,.28)", 1.2);
      /* a bright streak travelling along the route, towards the chosen city */
      const head = reduce ? 1 : ((t / 3600 + n / routes.length) % 1) * 1.35;
      const tail = Math.max(0, head - .35);
      for (let k = 0; k < 4; k++) {
        const u0 = tail + ((head - tail) * k) / 4, u1 = Math.min(1, tail + ((head - tail) * (k + 1)) / 4);
        if (u0 < u1) stroke(u0, u1, `rgba(214,248,255,${.2 + k * .26})`, 1.2 + k * .45);
      }
    });

    names.forEach((name) => {
      const o = office(name);
      const [x, y, z] = proj(vec(o.lat, o.lon));
      if (z <= .05) return;
      const on = name === city;
      if (on) {
        for (let k = 0; k < 2; k++) {
          const q = reduce ? .3 + k * .3 : (t / 2200 + k / 2) % 1;
          g.strokeStyle = `rgba(111,220,240,${(1 - q) * .8})`; g.lineWidth = 1.5;
          g.beginPath(); g.arc(x, y, 7 + q * 30, 0, 7); g.stroke();
        }
      }
      g.fillStyle = on ? "#fff" : "#6FDCF0";
      g.beginPath(); g.arc(x, y, on ? 6.5 : 3.5, 0, 7); g.fill();
      if (on && innerWidth > 860) {
        g.font = monoFont(700, 13.5);
        const w = g.measureText(name).width + 24;
        g.fillStyle = "#fff"; g.beginPath(); g.roundRect(x - w / 2, y - 48, w, 28, 14); g.fill();
        g.fillStyle = "#0b2a33"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(name, x, y - 33.5);
      }
    });
  } });

  return {
    face(next: string | null) {
      city = next;
      stage.draw();
    },
    destroy: stage.destroy,
  };
}
