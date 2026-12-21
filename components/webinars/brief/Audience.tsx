/** "Who Should Attend" as five event passes on lanyards, one per role. On phones they become compact ticket rows. */
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const ICONS = [
  // sponsors and executives
  <path key="0" d="M4 8h16v12H4zM9 8V4.500h6V8M4 13h16M10.500 13v2.500h3V13" />,
  // CIOs, CTOs and CDAOs
  <path key="1" d="M7 7h10v10H7zM10 10h4v4h-4zM10 7V3M14 7V3M10 21v-4M14 21v-4M7 10H3M7 14H3M21 10h-4M21 14h-4" />,
  // AI and digital transformation leaders
  <path key="2" d="M11 3c.7 4.700 2.300 6.300 7 7-4.700.7-6.300 2.300-7 7-.7-4.700-2.300-6.300-7-7 4.700-.7 6.300-2.300 7-7zM18.500 15c.3 2 1 2.700 3 3-2 .3-2.700 1-3 3-.3-2-1-2.700-3-3 2-.3 2.700-1 3-3z" />,
  // product, operations and project managers
  <path key="3" d="M3.500 4h17v16h-17zM9 4v16M15 4v16M5.500 8h1.500M11.500 8h1M11.500 11.500h1M17.500 8h1" />,
  // technology and solution architecture teams
  <path key="4" d="M12 2.500l9 4.500-9 4.500L3 7zM3 12l9 4.500 9-4.500M3 17l9 4.500 9-4.500" />,
];

// how each pass hangs at rest, and how far its lanyard drops
const HANG = ["lg:-rotate-[2.5deg]", "lg:rotate-[1.5deg]", "lg:-rotate-1", "lg:rotate-2", "lg:-rotate-[1.5deg]"];
const DROP = ["lg:pt-12", "lg:pt-[72px]", "lg:pt-14", "lg:pt-20", "lg:pt-[52px]"];

export function Audience({ items }: { items: readonly string[] }) {
  return (
    <ul className="relative mt-10 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5 lg:items-start lg:gap-4 xl:gap-5">
      {/* the rail the lanyards hang from */}
      <li aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-px bg-gradient-to-r from-transparent via-brand-300/60 to-transparent lg:block" />
      {items.map((role, i) => (
        <Reveal key={role} as="li" delay={i * 0.06} className="min-w-0 sm:last:col-span-2 lg:last:col-span-1">
          <div className={cn("group relative h-full origin-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:rotate-0", HANG[i], DROP[i])}>
            <span aria-hidden className={cn("absolute left-1/2 top-0 hidden w-[10px] -translate-x-1/2 bg-gradient-to-b from-[#007a96] to-brand lg:block", ["h-[58px]", "h-[82px]", "h-[66px]", "h-[90px]", "h-[62px]"][i])} />
            <span aria-hidden className={cn("absolute left-1/2 z-10 hidden h-[26px] w-[22px] -translate-x-1/2 rounded-[6px] border-2 border-brand-100 bg-abyss lg:block", ["top-[38px]", "top-[62px]", "top-[46px]", "top-[70px]", "top-[42px]"][i])} />

            <div className="relative flex min-h-[76px] items-center gap-4 overflow-hidden rounded-[18px] bg-[#fbfdfd] p-3 text-ink lg:bg-[#062a33] shadow-[0_30px_50px_-28px_rgb(0_0_0/0.95)] lg:min-h-0 lg:flex-col lg:gap-0 lg:p-0 lg:text-center">
              <span aria-hidden className="relative grid size-[52px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[radial-gradient(120%_100%_at_20%_0%,#0b6273,#062a33_65%)] text-brand-100 lg:h-[132px] lg:w-full lg:rounded-none lg:pt-3">
                <span className="absolute inset-0 hidden bg-[radial-gradient(rgb(111_220_240/0.22)_1px,transparent_1.5px)] bg-[length:14px_14px] [mask-image:linear-gradient(#000,transparent_90%)] lg:block" />
                <span className="absolute left-1/2 top-3 hidden h-[7px] w-12 -translate-x-1/2 rounded-full bg-abyss/80 lg:block" />
                <span className="relative grid place-items-center rounded-full lg:size-[74px] lg:border lg:border-brand-300/40 lg:bg-abyss/50 lg:shadow-[0_0_34px_-6px_var(--color-brand)] lg:transition-shadow lg:duration-300 lg:group-hover:shadow-[0_0_44px_0_var(--color-brand)]">
                  <svg viewBox="0 0 24 24" className="size-[26px] lg:size-9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{ICONS[i]}</svg>
                </span>
              </span>
              <span className="flex min-w-0 flex-1 items-center font-display text-[16.5px] font-semibold leading-snug sm:text-[17.5px] lg:min-h-[104px] lg:w-full lg:bg-[#fbfdfd] lg:justify-center lg:px-3.5 lg:py-4 lg:text-[16.5px] xl:text-[18.5px]">{role}</span>
              {/* perforation and barcode: the bottom of the pass */}
              <span aria-hidden className="relative hidden w-full border-t border-dashed border-ink/20 bg-[#fbfdfd] px-5 pb-4 pt-3.5 lg:block">
                <span className="block h-[26px] bg-[repeating-linear-gradient(90deg,#0a2730_0_2px,transparent_2px_5px,#0a2730_5px_6px,transparent_6px_10px,#0a2730_10px_13px,transparent_13px_15px)] opacity-70" />
              </span>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
