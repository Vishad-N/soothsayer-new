"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CoverArt } from "@/components/webinars/WebinarCover";
import type { CoverMotif } from "@/data/webinars";
import { cn } from "@/lib/cn";
// types only: that module reads the secret and must stay on the server
import type { Registration } from "@/lib/registrations";

export type Row = Omit<Registration, "createdAt" | "page"> & { date: string; time: string };
export type WebinarOption = {
  name: string;
  count: number;
  upcoming: { date: string; cover: CoverMotif; hero: string | null } | null;
};

/** Cards with a picture; any beyond this are listed plainly so the list stays near the top. */
const PICTURED = 6;

/** The webinars hero's glow and faint grid. */
export function Backdrop() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(90%_100%_at_72%_45%,#0b3a44_0%,#061f26_55%,#061a20_90%)]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_80%_80%_at_70%_40%,#000,transparent_80%)]" />
    </div>
  );
}

function Icon({ d, className = "size-4" }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
const DOWNLOAD = "M12 4v11m0 0 4-4m-4 4-4-4M5 20h14";
const SEARCH = "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4";
const CLOSE = "M6 6l12 12M18 6 6 18";
const CHECK = "m5 12 5 5 9-11";
const COPY = "M9 9h10v11H9zM5 15V4h10";

const people = (n: number) => `${n} ${n === 1 ? "person" : "people"}`;

export function Registrations({ rows, options, initial, truncated }: { rows: Row[]; options: WebinarOption[]; initial: string; truncated: boolean }) {
  const [webinar, setWebinar] = useState(initial);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  // replaceState: the address stays shareable with no navigation, so nothing is fetched and the page does not scroll
  function select(name: string) {
    setWebinar(name);
    const url = new URL(window.location.href);
    if (name) url.searchParams.set("webinar", name);
    else url.searchParams.delete("webinar");
    window.history.replaceState(null, "", url);
  }

  async function copy(row: Row) {
    try {
      await navigator.clipboard.writeText(row.email);
    } catch {
      return; // no permission: the address is still there to select
    }
    setCopied(row.id);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(""), 1500);
  }

  function clear() {
    setQuery("");
    search.current?.focus();
  }

  const inWebinar = webinar ? rows.filter((r) => r.webinar === webinar) : rows;
  // the search stays in memory: in the address, analytics would record names and emails
  const needle = query.trim().toLowerCase();
  const shown = needle ? inWebinar.filter((r) => [r.name, r.email, r.company].some((v) => v.toLowerCase().includes(needle))) : inWebinar;
  const cards: (WebinarOption | null)[] = [null, ...options];
  const email = { copied, onCopy: copy };

  return (
    <div className="bg-abyss pb-20 text-white">
      <header className="relative isolate border-b border-white/10 pb-8 pt-28 sm:pt-32">
        <Backdrop />
        <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-[48px]">Webinar registrations</h1>
            <p className="mt-3 text-white/75">Everyone who has registered for a Soothsayer webinar, newest first.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {/* a plain link: the answer is a file, not a page */}
            <a
              href={`/api/admin/registrations${webinar ? `?webinar=${encodeURIComponent(webinar)}` : ""}`}
              className="reg-press inline-flex h-11 items-center gap-2 rounded-md bg-brand px-5 text-sm font-semibold text-on-brand hover:bg-brand-300"
            >
              <Icon d={DOWNLOAD} /> Download CSV
            </a>
            <form method="post" action="/api/admin/logout">
              <button type="submit" className="reg-press h-11 rounded-md border border-white/25 px-5 text-sm font-medium text-white hover:border-brand-300">Sign out</button>
            </form>
          </div>
        </div>
      </header>

      <div className="container-page">
        {truncated && <p className="mt-6 text-gold-light">Only the newest 5,000 form submissions can be read, so older registrations may be missing.</p>}

        <div role="group" aria-label="Filter by webinar" className="mt-8">
          <div className="grid auto-rows-fr gap-4 md:grid-cols-3">
            {cards.slice(0, PICTURED).map((option, i) => (
              <Pick key={option?.name ?? ""} index={i} option={option} total={rows.length} selected={webinar === (option?.name ?? "")} onSelect={select} />
            ))}
          </div>
          {cards.length > PICTURED && (
            <div className="mt-4 grid auto-rows-fr gap-4 md:grid-cols-3">
              {cards.slice(PICTURED).map((option, i) => (
                <Pick key={option?.name ?? ""} compact index={PICTURED + i} option={option} total={rows.length} selected={webinar === (option?.name ?? "")} onSelect={select} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-white [overflow-wrap:anywhere] sm:text-2xl">{webinar || "All registrations"}</h2>
            <p className="mt-1 text-sm text-white/70">
              <span aria-live="polite">{needle ? `${shown.length} of ${people(inWebinar.length)}` : people(shown.length)}</span>
              {needle && <span className="ml-2">· Download CSV ignores the search</span>}
            </p>
          </div>
          <div className="relative w-full sm:w-[320px] sm:shrink-0">
            <label htmlFor="search" className="sr-only">Search registrations</label>
            <Icon d={SEARCH} className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/60" />
            <input
              ref={search}
              id="search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "Escape") return;
                e.preventDefault();
                setQuery("");
              }}
              autoComplete="off"
              placeholder="Search name, email or company"
              className="h-11 w-full rounded-md border border-white/25 bg-white/[0.06] pl-11 pr-11 text-base text-white placeholder:text-white/60 sm:text-sm [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button type="button" onClick={clear} aria-label="Clear search" className="reg-press absolute right-0 top-0 grid size-11 place-items-center rounded-md text-white/70 hover:text-white">
                <Icon d={CLOSE} />
              </button>
            )}
          </div>
        </div>

        <p role="status" className="sr-only">{copied ? "Copied" : ""}</p>

        {/* a floor on the height, so changing the filter does not pull the page about */}
        <div className="mt-6 flex min-h-[420px] flex-col">
          {shown.length === 0 ? (
            <div className="grid flex-1 place-items-center rounded-[12px] border border-white/10 bg-white/[0.03] px-6 py-12 text-center">
              {needle && inWebinar.length > 0 ? (
                <div>
                  <p className="font-display text-lg font-semibold [overflow-wrap:anywhere]">No one matches “{query.trim()}”</p>
                  <button type="button" onClick={clear} className="reg-press mt-4 h-11 rounded-md border border-white/25 px-5 text-sm font-medium text-white hover:border-brand-300">Clear search</button>
                </div>
              ) : (
                <div>
                  <p className="font-display text-lg font-semibold">No registrations yet</p>
                  <p className="mt-2 text-white/70">New ones appear here as soon as someone signs up.</p>
                </div>
              )}
            </div>
          ) : (
            <>
              <Table rows={shown} withWebinar={!webinar} {...email} />
              <Stacked rows={shown} withWebinar={!webinar} {...email} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Pick({ option, total, selected, onSelect, index, compact }: {
  option: WebinarOption | null; total: number; selected: boolean; onSelect: (name: string) => void; index: number; compact?: boolean;
}) {
  const count = option ? option.count : total;
  const title = option ? option.name : "All webinars";
  return (
    // the entrance is on a wrapper, so its stagger delay does not slow the button's hover
    <div className="reg-enter flex min-w-0" style={{ "--i": index } as React.CSSProperties}>
      <button
        type="button"
        aria-pressed={selected}
        onClick={() => onSelect(option?.name ?? "")}
        className={cn(
          "reg-card relative flex w-full min-w-0 overflow-hidden rounded-[12px] border text-left",
          !compact && "md:flex-col",
          selected ? "border-brand bg-brand/[0.14] ring-1 ring-brand" : "border-white/15 bg-white/[0.04]",
        )}
      >
        {!compact && (
          <span aria-hidden className="relative block w-28 shrink-0 overflow-hidden bg-deep md:aspect-video md:w-full">
            {!option ? <CrowdArt /> : !option.upcoming ? <PlainArt /> : option.upcoming.hero ? (
              <Image src={option.upcoming.hero} alt="" fill sizes="(min-width: 768px) 400px, 112px" className="object-cover" />
            ) : (
              <CoverArt motif={option.upcoming.cover} still />
            )}
          </span>
        )}
        <span className="flex min-w-0 flex-1 flex-col p-4">
          <span className="flex items-baseline gap-2 pr-8">
            <span className="font-display text-[32px] font-semibold leading-none tabular-nums">{count}</span>
            <span className="text-sm text-white/70">{count === 1 ? "registration" : "registrations"}</span>
          </span>
          {/* above the title, so titles of any length start on one line across a row */}
          <span className="mt-3 block text-xs leading-4 text-brand-100">{!option ? "Past and upcoming" : option.upcoming?.date ?? "Past webinar"}</span>
          <span title={title} className="mt-1 line-clamp-3 text-[15px] font-medium leading-5 [overflow-wrap:anywhere]">{title}</span>
        </span>
        {selected && (
          <span aria-hidden className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-brand text-on-brand">
            <Icon d={CHECK} />
          </span>
        )}
      </button>
    </div>
  );
}

/** Stacked tickets with a person on each: the picture for "All webinars". */
function CrowdArt() {
  return (
    <svg viewBox="0 0 420 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <rect width="420" height="180" fill="#07262e" />
      {[[120, 24, 0.35], [145, 46, 0.6], [170, 68, 1]].map(([x, y, o]) => (
        <g key={x} opacity={o}>
          <rect x={x} y={y} width="130" height="86" rx="12" fill="#0c4152" stroke="#6fdcf0" strokeWidth="2.5" />
          <circle cx={x + 32} cy={y + 32} r="12" fill="#00b4d8" />
          <path d={`M${x + 14} ${y + 70}a18 16 0 0 1 36 0`} fill="#00b4d8" />
          <path d={`M${x + 64} ${y + 32}h48M${x + 64} ${y + 52}h34`} stroke="#d9f5fb" strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

/** For past webinars, which have no session picture here. */
function PlainArt() {
  return (
    <svg viewBox="0 0 420 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <rect width="420" height="180" fill="#07262e" />
      <g fill="none" stroke="#6fdcf0" strokeOpacity="0.45" strokeWidth="3" strokeLinejoin="round">
        <rect x="165" y="52" width="90" height="62" rx="8" />
        <path d="M210 114v18m-22 0h44M201 70l24 13-24 13z" />
      </g>
    </svg>
  );
}

type EmailProps = { copied: string; onCopy: (row: Row) => void };

/** A dash on screen, words for a screen reader. */
function Missing() {
  return (
    <span className="text-white/60">
      <span aria-hidden>–</span>
      <span className="sr-only">Not given</span>
    </span>
  );
}

function Initials({ name, className }: { name: string; className?: string }) {
  const words = name.trim().split(/\s+/);
  const letters = [words[0], words.length > 1 ? words[words.length - 1] : ""].map((w) => Array.from(w)[0] ?? "").join("").toUpperCase();
  return (
    <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full bg-brand/20 text-xs font-semibold text-brand-100", className)}>
      {letters}
    </span>
  );
}

function Contact({ row, copied, onCopy }: EmailProps & { row: Row }) {
  const dial = row.phone.replace(/[^\d+]/g, "");
  const done = copied === row.id;
  return (
    <>
      {row.email ? (
        <div className="flex items-start gap-1">
          {/* encoded so an address holding "?" or "&" cannot add fields to the message */}
          <a href={`mailto:${encodeURIComponent(row.email).replace("%40", "@")}`} className="flex min-h-11 min-w-0 items-center text-brand-300 underline [overflow-wrap:anywhere] xl:min-h-0">
            {row.email}
          </a>
          <button
            type="button"
            onClick={() => onCopy(row)}
            aria-label={`Copy email address of ${row.name || row.email}`}
            className={cn("reg-press grid size-11 shrink-0 place-items-center rounded-md hover:bg-white/10 xl:-my-1.5 xl:size-8", done ? "text-brand-300" : "text-white/60")}
          >
            <Icon d={done ? CHECK : COPY} />
          </button>
        </div>
      ) : <Missing />}
      {row.phone && (
        dial ? <a href={`tel:${dial}`} className="flex min-h-11 items-center text-white/75 hover:text-white xl:mt-1 xl:min-h-0">{row.phone}</a>
          : <span className="block text-white/75">{row.phone}</span>
      )}
    </>
  );
}

function Comments({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  // measured, because the same text can fit in a wide card and be cut in a narrow column
  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const watch = new ResizeObserver(() => setLong(el.scrollHeight > el.clientHeight + 1));
    watch.observe(el);
    return () => watch.disconnect();
  }, [open]);
  if (!text) return <Missing />;
  return (
    <>
      <p ref={ref} className={cn("whitespace-pre-wrap [overflow-wrap:anywhere]", !open && "line-clamp-3")}>{text}</p>
      {long && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="reg-press mt-1 min-h-11 text-sm font-medium text-brand-300 underline xl:min-h-8">
          {open ? "Show less" : "Show more"}
        </button>
      )}
    </>
  );
}

function Table({ rows, withWebinar, ...email }: EmailProps & { rows: Row[]; withWebinar: boolean }) {
  const columns: [string, number][] = withWebinar
    ? [["Person", 17], ["Company", 11], ["Contact", 21], ["Webinar", 14], ["Location", 11], ["Registered", 13], ["Comments", 13]]
    : [["Person", 20], ["Company", 13], ["Contact", 24], ["Location", 12], ["Registered", 13], ["Comments", 18]];
  return (
    <div className="hidden overflow-hidden rounded-[12px] border border-white/10 xl:block">
      <table className="w-full table-fixed border-collapse text-left text-sm">
        <caption className="sr-only">Webinar registrations, newest first. Times are US Eastern.</caption>
        <colgroup>{columns.map(([c, width]) => <col key={c} style={{ width: `${width}%` }} />)}</colgroup>
        <thead className="bg-white/[0.06]">
          <tr>{columns.map(([c]) => <th key={c} scope="col" className="px-5 py-3 font-semibold text-brand-100">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-white/10 align-top text-white/85 transition-[background-color] duration-150 hover:bg-white/[0.04] [&>*]:px-5 [&>*]:py-4 [&>*]:[overflow-wrap:anywhere]">
              <th scope="row" className="font-normal">
                <span className="flex items-start gap-3">
                  <Initials name={r.name} />
                  <span className="min-w-0">
                    <span className="block font-medium text-white">{r.name || <Missing />}</span>
                    <span className="block text-white/70">{r.jobTitle || <Missing />}</span>
                  </span>
                </span>
              </th>
              <td>{r.company || <Missing />}</td>
              <td><Contact row={r} {...email} /></td>
              {withWebinar && <td>{r.webinar || <Missing />}</td>}
              <td>{r.location || <Missing />}</td>
              <td>
                <span className="block whitespace-nowrap">{r.date || <Missing />}</span>
                <span className="block text-white/70">{r.time}</span>
              </td>
              <td><Comments text={r.comments} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The same data below xl, where seven columns would break emails mid-word: one card a person, so nothing scrolls sideways. */
function Stacked({ rows, withWebinar, ...email }: EmailProps & { rows: Row[]; withWebinar: boolean }) {
  return (
    <ul aria-label="Webinar registrations, newest first. Times are US Eastern." className="space-y-3 xl:hidden">
      {rows.map((r) => (
        <li key={r.id} className="rounded-[12px] border border-white/10 bg-white/[0.04] p-4 text-sm text-white/85 sm:p-6">
          <div className="flex items-center gap-3">
            <Initials name={r.name} />
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <h3 className="text-base font-semibold text-white">{r.name || <Missing />}</h3>
              <p className="text-white/70">{r.jobTitle || <Missing />}</p>
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t lg:grid-cols-3 border-white/10 pt-4">
            {/* full width on phones: an email and its copy button do not fit half a card */}
            <Field label="Contact" className="col-span-2 sm:col-span-1"><Contact row={r} {...email} /></Field>
            <Field label="Company" className="col-span-2 sm:col-span-1">{r.company || <Missing />}</Field>
            {withWebinar && <Field label="Webinar" className="col-span-2 sm:col-span-1">{r.webinar || <Missing />}</Field>}
            <Field label="Location">{r.location || <Missing />}</Field>
            <Field label="Registered">
              <span className="block">{r.date || <Missing />}</span>
              <span className="block text-white/70">{r.time}</span>
            </Field>
          </dl>
          {r.comments && (
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="mb-1 text-xs text-white/65">Comments</p>
              <Comments text={r.comments} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function Field({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("min-w-0 [overflow-wrap:anywhere]", className)}>
      <dt className="text-xs text-white/65">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
