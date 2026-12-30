/**
 * The sessions ahead, soonest first: the one list behind the hero carousel and the calendar on
 * /webinars. A session stays on it until the end of its day in US Eastern time, then drops out.
 */
import { AGENTS_WEBINAR } from "./agents-webinar";
import { BRIEF_WEBINAR } from "./brief-webinar";
import { WEBINARS, webinarHref, type CoverMotif } from "./webinars";

export type UpcomingSession = {
  href: string;
  title: string;
  date: string;
  /** Begins "YYYY-MM-DD", the day in US Eastern time. Null until a date is set. */
  startDate: string | null;
  hero: string | null;
  /** Designed cover for a session with no image. */
  cover: CoverMotif;
};

const own = (w: { href: string; title: string; date: string; startDate: string | null }, cover: CoverMotif): UpcomingSession =>
  ({ href: w.href, title: w.title, date: w.date, startDate: w.startDate, hero: null, cover });

// days are compared as text, so a date with no time cannot slip a day by being read as UTC
const easternDay = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" });

export function upcomingSessions(now = Date.now()): UpcomingSession[] {
  const today = easternDay.format(now);
  return [
    own(BRIEF_WEBINAR, "brief"),
    own(AGENTS_WEBINAR, "agent"),
    ...WEBINARS.map((w) => ({ href: webinarHref(w.slug), title: w.title, date: w.date, startDate: new Date(w.timeMs).toISOString().slice(0, 10), hero: w.hero, cover: w.cover ?? ("stack" as const) })),
  ]
    .filter((s) => !s.startDate || s.startDate.slice(0, 10) >= today)
    .sort((a, b) => (a.startDate ?? "9999").localeCompare(b.startDate ?? "9999"));
}
