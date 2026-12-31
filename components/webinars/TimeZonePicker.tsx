"use client";

/**
 * A webinar's start time in the visitor's time zone, which they can change. The browser does the
 * conversion, daylight saving included; nothing is sent or stored. The choice is shared by every
 * picker on the page. Without JavaScript it reads as Eastern time.
 */
import { useId, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

const EASTERN = "America/New_York";
const ZONES: [label: string, zones: [id: string, name: string][]][] = [
  ["Americas", [
    ["Pacific/Honolulu", "Honolulu"], ["America/Anchorage", "Anchorage"], ["America/Los_Angeles", "Los Angeles (Pacific)"],
    ["America/Phoenix", "Phoenix"], ["America/Denver", "Denver (Mountain)"], ["America/Chicago", "Chicago (Central)"],
    ["America/Mexico_City", "Mexico City"], [EASTERN, "New York (Eastern)"], ["America/Halifax", "Halifax (Atlantic)"], ["America/Sao_Paulo", "São Paulo"],
  ]],
  ["Europe and Africa", [
    ["Europe/London", "London"], ["Africa/Lagos", "Lagos"], ["Europe/Paris", "Paris, Berlin, Madrid"], ["Africa/Johannesburg", "Johannesburg"],
    ["Africa/Cairo", "Cairo"], ["Europe/Istanbul", "Istanbul"], ["Africa/Nairobi", "Nairobi"],
  ]],
  ["Middle East and Asia", [
    ["Asia/Riyadh", "Riyadh"], ["Asia/Qatar", "Doha"], ["Asia/Bahrain", "Manama"], ["Asia/Dubai", "Dubai"], ["Asia/Karachi", "Karachi"], ["Asia/Kolkata", "India"],
    ["Asia/Dhaka", "Dhaka"], ["Asia/Bangkok", "Bangkok"], ["Asia/Singapore", "Singapore"], ["Asia/Hong_Kong", "Hong Kong"], ["Asia/Shanghai", "Shanghai"],
    ["Asia/Tokyo", "Tokyo"], ["Asia/Seoul", "Seoul"],
  ]],
  ["Australia and Pacific", [["Australia/Perth", "Perth"], ["Australia/Brisbane", "Brisbane"], ["Australia/Sydney", "Sydney, Melbourne"], ["Pacific/Auckland", "Auckland"]]],
];
const listed = new Set(ZONES.flatMap(([, zones]) => zones.map(([id]) => id)));

let own = "";
/** The browser's zone. Chrome still calls India's by its old name. */
function ownZone() {
  if (!own) {
    const id = Intl.DateTimeFormat().resolvedOptions().timeZone || EASTERN;
    own = id === "Asia/Calcutta" ? "Asia/Kolkata" : id;
  }
  return own;
}

let chosen = "";
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
function choose(zone: string) {
  chosen = zone;
  listeners.forEach((l) => l());
}

/** "Wednesday, February 17, 2027" and "8:30 pm GMT+5:30", as the site writes them. */
function inZone(iso: string, timeZone: string) {
  const at = new Date(iso);
  const date = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(at);
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", timeZoneName: "short" }).formatToParts(at);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { date, time: `${part("hour")}:${part("minute")} ${part("dayPeriod").toLowerCase()} ${part("timeZoneName").replace(/^GMT\+0$/, "GMT")}` };
}

export function TimeZonePicker({ iso, className }: { iso: string; className?: string }) {
  const id = useId();
  const zone = useSyncExternalStore(subscribe, () => chosen || ownZone(), () => EASTERN);
  const mine = useSyncExternalStore(subscribe, ownZone, () => EASTERN);
  const { date, time } = inZone(iso, zone);
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="block text-[14px] text-white/70">See the time in your time zone</label>
      <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)] items-center gap-x-5 gap-y-2.5 sm:grid-cols-2">
        <div className="relative">
          <select
            id={id}
            value={zone}
            onChange={(e) => choose(e.target.value)}
            className="h-11 w-full cursor-pointer appearance-none truncate rounded-md border border-white/40 bg-[#0a1c22] pl-3.5 pr-10 text-base text-white transition-colors duration-150 hover:border-brand-300 sm:text-[15px]"
          >
            {!listed.has(mine) && <option value={mine}>{mine.split("/").pop()!.replaceAll("_", " ")}</option>}
            {ZONES.map(([label, zones]) => (
              <optgroup key={label} label={label}>
                {zones.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
              </optgroup>
            ))}
          </select>
          <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-brand-300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </div>
        <p aria-live="polite" className="leading-snug">
          <span className="block text-[16px] font-semibold tabular-nums text-brand-100">{time}</span>
          <span className="block text-[14px] text-white/75">{date}</span>
        </p>
      </div>
    </div>
  );
}
