import Image from "next/image";
import { CASE_STUDIES } from "@/data/content";
import { cn, linkProps } from "@/lib/cn";
import { LinkButton } from "./ui/Button";
import { ArrowRight } from "./ui/Icons";
import { PixelEdge } from "./ui/PixelEdge";
import { Reveal } from "./ui/Reveal";

/**
 * "Enterprise AI Case Studies": every title readable at once, with one
 * lead card in a three-column grid.
 */
export function CustomerStories({ title = CASE_STUDIES.title, intro }: { title?: string; intro?: string } = {}) {
  return (
    <section
      id="case-studies"
      aria-labelledby="cases-title"
      className="relative overflow-x-clip bg-[linear-gradient(120deg,#ffffff_0%,#f3fbfd_45%,#e4f6fb_100%)] pt-20 pb-20 lg:pt-28 lg:pb-36 xl:pb-44"
    >
      <PixelEdge color="#f7fcfd" accent={false} />
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="cases-title" className="h-section">{title}</h2>
            {intro && <p className="mt-4 max-w-[640px] text-lg leading-[1.6] text-ink-soft">{intro}</p>}
          </div>
          <LinkButton href={CASE_STUDIES.viewAll} className="self-start sm:self-auto">View All Studies</LinkButton>
        </Reveal>

        {/* one lead story with five beside and below it; a swipe rail on phones */}
        <Reveal delay={0.1}>
          <ul className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:mt-12 lg:auto-rows-[260px] lg:grid-cols-3">
            {CASE_STUDIES.items.map((c, i) => {
              const lead = i === 0;
              return (
                <li key={c.href} className={cn("flex w-[82vw] max-w-[420px] shrink-0 snap-start md:w-auto md:max-w-none", lead && "md:col-span-2 lg:row-span-2")}>
                  <a
                    {...linkProps(c.href)}
                    className="group relative isolate flex min-h-[340px] w-full flex-col justify-end overflow-hidden rounded-[12px] bg-deep p-5 text-white shadow-card transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-lift active:scale-[0.99] md:min-h-[260px] lg:p-6"
                  >
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes={lead ? "(min-width: 1024px) 820px, 100vw" : "(min-width: 1024px) 405px, (min-width: 768px) 50vw, 82vw"}
                      quality={90}
                      className="-z-10 object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_26_32/0.2)_0%,rgb(6_26_32/0.72)_50%,rgb(6_26_32/0.95)_100%)]" />
                    <span className="self-start rounded-full border border-white/40 px-3 py-1 text-[12px] text-white/90">{c.industry}</span>
                    <h3 className={cn("mt-3 text-balance font-display font-semibold leading-[1.3]", lead ? "max-w-[560px] text-[22px] lg:text-[28px]" : "text-[17px]")}>{c.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-3 text-[14px] font-medium">
                      Read Studies
                      <span className="grid size-7 place-items-center rounded-full bg-brand transition-transform duration-200 ease-out group-hover:translate-x-1">
                        <ArrowRight className="size-3.5" />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
