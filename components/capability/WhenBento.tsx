import { cn } from "@/lib/cn";
import { Heading } from "../page/Shared";
import { Reveal } from "../ui/Reveal";
import { CardScene } from "./CardScenes";

/*
 * "When you need this" as a bento grid, so the section is filled edge to edge.
 * The card shell and the travelling light are adapted from
 * Watermelon UI's "bento-01" block (MIT, github.com/WatermelonCorp/watermellon-registry),
 * recoloured to this site's tokens and redone in CSS.
 */

/* column spans out of 12, by number of items, so no row is ever left part empty */
const SPANS: Record<number, string[]> = {
  3: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-12"],
  4: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"],
  5: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"],
  6: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5"],
};

/* one dark lead card, the rest on the same pale surface, one accent throughout */
const TONES = {
  lead: { card: "bg-deep text-white border-transparent", art: "text-brand-300" },
  rest: { card: "bg-mist text-ink border-line", art: "text-[#0f5568]" },
};

/** `page` is the page's place among the capability and service pages; it picks the drawings. */
export function WhenBento({ items, page }: { items: string[]; page: number }) {
  const spans = SPANS[items.length];
  return (
    <>
      <Heading>When you need this</Heading>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
        {items.map((text, i) => {
          const tone = i === 0 ? TONES.lead : TONES.rest;
          return (
            <Reveal as="li" key={text} delay={i * 0.06} className={cn("flex", spans?.[i] ?? "lg:col-span-6")}>
              <div className={cn("group relative isolate flex w-full flex-col justify-between gap-4 overflow-hidden rounded-[12px] border p-5", tone.card)}>
                {/* a sweep of light on hover */}
                <div aria-hidden className="absolute inset-0 -z-10">
                  <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-full skew-x-[-18deg] bg-[linear-gradient(90deg,transparent,rgb(111_220_240/0.22),transparent)] transition-transform duration-700 ease-out motion-safe:group-hover:translate-x-[400%]" />
                </div>

                <CardScene page={page} index={i} className={cn("h-24 w-full transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 lg:h-28", tone.art)} />
                <p className="max-w-[480px] text-pretty text-[16px] font-medium leading-[1.5] lg:text-[17px]">{text}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </>
  );
}
