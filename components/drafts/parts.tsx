/* eslint-disable @next/next/no-img-element */
import raw from "@/data/drafts.json";
import { PAGES, segText, type Block } from "@/components/flow/types";
import { ytThumb } from "@/data/images";
import { cn, linkProps } from "@/lib/cn";
import { LinkButton } from "../ui/Button";
import { ArrowRight, Play } from "../ui/Icons";
import { KeycapButton } from "../ui/KeycapButton";
import { DraftTabs } from "./Interactive";

/**
 * Building blocks for the /soothsayer-new pages. Their wording, images and links are copied
 * from the live site into data/drafts.json, placeholders included; only the styling is ours.
 */
export const DRAFTS = raw;
export type DraftSlug = keyof typeof raw.pages;

export type Head = { eyebrow?: string; title: string; text?: string };
export type Media = { title: string; category: string; image: string; href: string };
export type CaseCard = { title: string; category: string; image: string };
export type ServiceBox = { icon: string; title: string; text: string };
export type Capability = { icon: string; number: string; title: string; text: string };
export type Quote = { quote: string; role: string; company: string };

/* ------------------------------------------------------------- hero --- */

export function DraftHero({ title, eyebrow, text, children }: { title: string; eyebrow?: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-abyss pb-20 pt-32 text-center text-white sm:pt-40 lg:pb-24">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#0b3a44_0%,#061f26_48%,#04141a_86%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_0%,#000,transparent_80%)]" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[820px] max-w-[160vw] -translate-x-1/2 rounded-full bg-brand/25 blur-[130px]" />
        <svg className="absolute left-1/2 top-1/2 size-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 text-brand-300" viewBox="0 0 900 900" fill="none" stroke="currentColor">
          <circle cx="450" cy="450" r="210" opacity="0.12" />
          <circle cx="450" cy="450" r="320" opacity="0.08" strokeDasharray="3 11" className="animate-spin-slow" />
          <circle cx="450" cy="450" r="440" opacity="0.05" />
        </svg>
      </div>
      <div className="container-page flex flex-col items-center">
        {eyebrow && (
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-brand-100">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-[920px] bg-gradient-to-b from-white from-40% to-brand-100/80 bg-clip-text text-[36px] font-semibold leading-[1.1] tracking-[-0.025em] text-transparent sm:text-[52px] lg:text-[62px]">{title}</h1>
        {text && <p className="mt-6 max-w-[720px] text-[17px] leading-[1.6] text-white/80 sm:text-xl">{text}</p>}
        {children}
      </div>
    </section>
  );
}

/** Centred section heading: eyebrow, title, one line of copy. */
export function Title({ eyebrow, title, text, dark, as: As = "h2" }: Head & { dark?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className="mx-auto max-w-[760px] text-center">
      {eyebrow && <p className={cn("eyebrow justify-center", dark ? "text-brand-100" : "text-ink-soft")}>{eyebrow}</p>}
      <As className={cn("h-section mt-4", dark ? "text-white" : "text-ink")}>{title}</As>
      {text && <p className={cn("mt-5 text-[17px] leading-[1.65]", dark ? "text-white/75" : "text-ink-soft")}>{text}</p>}
    </div>
  );
}

/** Links with no destination on the live site are left out. */
export function MoreButton({ href, label = "See More", dark }: { href: string; label?: string; dark?: boolean }) {
  if (!href) return null;
  return (
    <div className="mt-10 text-center">
      {dark ? <KeycapButton href={href}>{label}</KeycapButton> : <LinkButton href={href}>{label}</LinkButton>}
    </div>
  );
}

const card = "rounded-[16px] border border-line bg-white shadow-card transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift";

/* ------------------------------------------------------------ cards --- */

export function ServiceBoxes({ items }: { items: ServiceBox[] }) {
  return (
    <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s) => (
        <li key={s.title} className={cn(card, "flex flex-col p-7")}>
          <span className="grid size-16 place-items-center rounded-[16px] bg-brand-50">
            <img src={s.icon} alt="" loading="lazy" className="size-10 object-contain" />
          </span>
          <h3 className="mt-6 text-[20px] font-semibold leading-snug text-ink">{s.title}</h3>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-soft">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CapabilityCards({ items }: { items: Capability[] }) {
  return items.map((c) => (
    <li key={c.number} className={cn(card, "relative overflow-hidden p-7")}>
      <span aria-hidden className="absolute -right-12 -top-12 size-36 rounded-full bg-[radial-gradient(closest-side,rgb(0_180_216/0.18),transparent)]" />
      <span className="flex items-start justify-between gap-4">
        <span className="grid size-20 place-items-center overflow-hidden rounded-[16px] border border-line bg-white shadow-card">
          <img src={c.icon} alt="" loading="lazy" className="size-16 object-contain" />
        </span>
        <span aria-hidden className="font-mono text-sm font-medium tracking-widest text-[#007a96]">{c.number}</span>
      </span>
      <h3 className="mt-7 text-[21px] font-semibold leading-snug text-ink">{c.title}</h3>
      <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-soft">{c.text}</p>
    </li>
  ));
}

const youtubeId = (url: string) => url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1];

/** A video or article tile. It links out only where the live site does. */
export function MediaCard({ m }: { m: Media }) {
  const id = m.href ? youtubeId(m.href) : undefined;
  const image = m.image || (id ? ytThumb(id) : "");
  const inner = (
    <>
      <div className="relative aspect-video overflow-hidden bg-deep">
        {image && <img src={image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />}
        {id && (
          <span aria-hidden className="absolute inset-0 grid place-items-center">
            <span className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-[0_0_0_8px_rgb(0_180_216/0.22)]">
              <Play className="ml-0.5 size-6" />
            </span>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-[12px] font-semibold text-[#00657d]">{m.category}</span>
        <h3 className="mt-3 text-[17.5px] font-semibold leading-[1.35] text-ink">{m.title}</h3>
      </div>
    </>
  );
  const shell = "group flex h-full flex-col overflow-hidden";
  return m.href ? (
    <a {...linkProps(m.href)} className={cn(card, shell)}>{inner}</a>
  ) : (
    <article className={cn(card, shell)}>{inner}</article>
  );
}

export function MediaGrid({ items }: { items: Media[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((m, i) => <li key={i}><MediaCard m={m} /></li>)}
    </ul>
  );
}

export function MediaTabs({ tabs, name }: { tabs: { label: string; items: Media[] }[]; name: string }) {
  return <DraftTabs name={name} labels={tabs.map((t) => t.label)} panes={tabs.map((t) => <MediaGrid key={t.label} items={t.items} />)} />;
}

/* the live draft's "Know More" links are empty, so a card links only when this project has that study */
const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const LOCAL_CASES = new Map(
  Object.entries(PAGES)
    .filter(([k]) => k.startsWith("case-studies/"))
    .map(([k, page]) => {
      const h = page.blocks.find((b) => b.k === "h") as Extract<Block, { k: "h" }> | undefined;
      return [key(h ? segText(h.s) : k), `/${k}`] as const;
    }),
);

export function CaseCards({ items }: { items: CaseCard[] }) {
  return items.map((c, i) => {
    const href = LOCAL_CASES.get(key(c.title));
    const inner = (
      <>
        <div className="aspect-[16/10] overflow-hidden bg-deep">
          <img src={c.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-[12px] font-semibold text-[#00657d]">{c.category}</span>
          <h3 className="mt-3 text-[17.5px] font-semibold leading-[1.35] text-ink">{c.title}</h3>
          {href && (
            <span className="mt-auto inline-flex items-center gap-2 pt-4 text-[14.5px] font-medium text-[#007a96]">
              Know More <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </span>
          )}
        </div>
      </>
    );
    return (
      <li key={i}>
        {href ? <a href={href} className={cn(card, "group flex h-full flex-col overflow-hidden")}>{inner}</a> : <article className={cn(card, "group flex h-full flex-col overflow-hidden")}>{inner}</article>}
      </li>
    );
  });
}

export function QuoteCards({ items, dark }: { items: Quote[]; dark?: boolean }) {
  return (
    <ul className="mx-auto mt-10 grid max-w-[900px] gap-5">
      {items.map((q) => (
        <li key={q.quote} className={cn("relative rounded-[18px] border p-7 sm:p-10", dark ? "border-white/12 bg-white/[0.05]" : "border-line bg-white shadow-card")}>
          <svg aria-hidden viewBox="0 0 48 36" className="h-8 w-11 text-brand" fill="currentColor">
            <path d="M0 36V22C0 9 7 1 20 0v7c-7 2-10 6-10 11h10v18zm28 0V22C28 9 35 1 48 0v7c-7 2-10 6-10 11h10v18z" />
          </svg>
          <blockquote className={cn("mt-5 text-[17px] leading-[1.75] sm:text-[19px]", dark ? "text-white/90" : "text-ink")}>{q.quote}</blockquote>
          <p className={cn("mt-6 text-[15px]", dark ? "text-white/70" : "text-ink-soft")}>
            <span className={cn("block font-semibold", dark ? "text-white" : "text-ink")}>{q.role}</span>
            {q.company}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function LogoWall({ logos }: { logos: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {logos.map((src, i) => (
        <li key={`${src}-${i}`} className="grid h-20 place-items-center rounded-[12px] border border-line bg-white p-3">
          <img src={src} alt="" loading="lazy" className="max-h-full max-w-full object-contain grayscale transition-[filter] duration-200 hover:grayscale-0" />
        </li>
      ))}
    </ul>
  );
}
