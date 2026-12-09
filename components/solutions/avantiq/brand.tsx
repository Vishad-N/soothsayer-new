import { cn } from "@/lib/cn";
import { Ico } from "../kit";

/**
 * AvantiQ brand colours (AvantiQ brand guidelines): about 60% off white and white, 30% green,
 * 10% gold. Gold is used as a fill or as text on green only, never as text on a light surface.
 */
export const GREEN = "#28574F";
export const GREEN_DEEP = "#1B3F39";
export const GREEN_MID = "#4F8A7E";
export const GOLD = "#FFCB05";
export const OFF_WHITE = "#FAFBF9";
export const INK = "#1B2B28";
export const LINE = "#D9E2DE";

/** Names the scenes already use, mapped onto the brand: BR for lines on light, CY for lines on green. */
export const BR = GREEN_MID;
export const CY = GOLD;
export const PALE = OFF_WHITE;
export const DEEP = INK;
export const AMBER = GOLD;

/** An icon on a raised green tile. */
export function Tile({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("grid size-14 shrink-0 place-items-center rounded-[16px] bg-[linear-gradient(150deg,#357568,#1B3F39)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_5px_0_#14302b,0_16px_22px_-12px_rgb(27_43_40/0.5)]", className)}>
      <Ico name={name} className="size-8" />
    </span>
  );
}

/** The AvantiQ logo. The artwork is never redrawn, recoloured or stretched; width follows height. */
export function Logo({ reverse, className }: { reverse?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={reverse ? "/images/solutions/avantiq-logo-reverse.svg" : "/images/solutions/avantiq-logo.svg"} alt="AvantiQ" width={1489} height={270} className={cn("block h-auto w-auto", className)} />
  );
}
