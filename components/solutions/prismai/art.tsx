/** Colours and small pieces for the PrismAI drawings. Words inside drawings come from the client's document. */
import { Icon, Word } from "../soothmarket/art";

export const SAFE = "#3ddc97";
export const RED = "#ff6b6b";
export const PANEL = "#0b2d37";

/** A labelled box with an icon above its word. */
export function Node({ x, y, w, h, icon, label, fill = "#0f5568", stroke = "#6fdcf0", color = "#fff", size = 13 }: {
  x: number; y: number; w: number; h: number; icon: string; label?: string; fill?: string; stroke?: string; color?: string; size?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="14" fill={fill} stroke={stroke} strokeOpacity="0.5" />
      <Icon name={icon} x={x + w / 2} y={y + h / 2 - (label ? 10 : 0)} s={Math.min(h * 0.42, 34)} color={color} />
      {label && <Word x={x + w / 2} y={y + h - 13} size={size} color={color}>{label}</Word>}
    </g>
  );
}
