/**
 * The upcoming webinars that take registrations on the site, for the confirmation email.
 * Keep the title, date and time the same as data/brief-webinar.ts and data/agents-webinar.ts.
 *
 * The join link is not kept here: it comes from the Worker setting named in `linkVar`, so it can be
 * added or changed without a deploy:  npx wrangler secret put JOIN_LINK_MISSING_AI_BRIEF --name soothsayer-leads
 */
import type { Env } from "./env";

type Webinar = {
  page: string;
  title: string;
  /** `time` is left out until the client has set it. */
  when: { date: string; time?: string };
  linkVar: "JOIN_LINK_MISSING_AI_BRIEF" | "JOIN_LINK_AGENTS";
};

const WEBINARS: Webinar[] = [
  {
    page: "/webinars/the-missing-ai-brief",
    title: "The missing AI brief: Why requirements matter more than the model",
    when: { date: "Wednesday, January 27, 2027", time: "10:00 am EST" },
    linkVar: "JOIN_LINK_MISSING_AI_BRIEF",
  },
  {
    page: "/webinars/agents-that-click-call-and-buy",
    title: "Agents That Click, Call and Buy",
    when: { date: "Wednesday, February 17, 2027", time: "10:00 am EST" },
    linkVar: "JOIN_LINK_AGENTS",
  },
];

/** The webinar a lead is a registration for, with its join link if one has been set. */
export function findRegistration(form: string, page: string, env: Partial<Env>) {
  if (form !== "Webinar registration") return null;
  const webinar = WEBINARS.find((w) => w.page === page.replace(/\/+$/, ""));
  if (!webinar) return null;
  const link = env[webinar.linkVar]?.trim() ?? "";
  return { ...webinar, link: /^https:\/\/\S+$/i.test(link) ? link : "" };
}
