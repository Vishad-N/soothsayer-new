/** Isometric pieces for the SoothCRM drawings: solid slabs, standing cards and people. */
import { Icon, Word } from "../soothmarket/art";

export const MINT = "#3ddc97";
export const ROSE = "#ff7a7a";
export const GOLD = "#f5b942";

/** A raised block seen from above and the front. x,y is the centre of its top face. */
export function Slab({ x, y, w, h = 22, lit, tone = "teal" }: { x: number; y: number; w: number; h?: number; lit?: boolean; tone?: "teal" | "deep" | "mint" }) {
  const a = w / 2, b = w / 4;
  const [top, left, right] = { teal: ["#17829c", "#0f5568", "#0a3342"], deep: ["#103f4e", "#0a2d38", "#061f27"], mint: ["#17956c", "#0d6b4d", "#084a36"] }[tone];
  return (
    <g strokeLinejoin="round">
      <path d={`M${x - a} ${y}L${x} ${y + b}V${y + b + h}L${x - a} ${y + h}Z`} fill={left} />
      <path d={`M${x + a} ${y}L${x} ${y + b}V${y + b + h}L${x + a} ${y + h}Z`} fill={right} />
      <path d={`M${x} ${y - b}L${x + a} ${y}L${x} ${y + b}L${x - a} ${y}Z`} fill={top} stroke={lit ? "#e6fbff" : "#6fdcf0"} strokeOpacity={lit ? 1 : 0.45} strokeWidth={lit ? 2.5 : 1} />
    </g>
  );
}

/** A sheet of paper standing upright with a heading and lines. */
export function Sheet({ x, y, w = 56, h = 70, title, accent = "#00b4d8" }: { x: number; y: number; w?: number; h?: number; title?: string; accent?: string }) {
  return (
    <g>
      <path d={`M${x} ${y + 6}q0-6 6-6h${w - 20}l14 14v${h - 20}q0 6-6 6h${-(w - 12)}q-6 0-6-6z`} fill="#fff" />
      <path d={`M${x + w - 14} ${y}v14h14z`} fill="#b9d7df" />
      {title ? <Word x={x + w / 2} y={y + 25} size={11}>{title}</Word> : <rect x={x + 8} y={y + 14} width={w - 28} height="6" rx="3" fill={accent} />}
      {[0, 1, 2].map((i) => <rect key={i} x={x + 8} y={y + 36 + i * 10} width={w - 16 - i * 8} height="4" rx="2" fill="#cfe3e9" />)}
    </g>
  );
}

/** A person as a round badge. */
export function Person({ x, y, r = 20, fill = "#0f5568", ring = "#6fdcf0" }: { x: number; y: number; r?: number; fill?: string; ring?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={ring} strokeWidth="2.5" />
      <circle cx={x} cy={y - r * 0.2} r={r * 0.3} fill="#fff" />
      <path d={`M${x - r * 0.55} ${y + r * 0.62}c0-${r * 0.7} ${r * 1.1}-${r * 0.7} ${r * 1.1} 0`} fill="#fff" />
    </g>
  );
}

export function Pill({ x, y, w, label, fill = "#0f5568", color = "#fff", icon, size = 12.5 }: { x: number; y: number; w: number; label: string; fill?: string; color?: string; icon?: string; size?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill={fill} />
      {icon && <Icon name={icon} x={x - w / 2 + 19} y={y} s={18} color={color} />}
      <Word x={x + (icon ? 10 : 0)} y={y + 4.5} size={size} color={color}>{label}</Word>
    </g>
  );
}
