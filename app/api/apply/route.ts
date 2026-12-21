import { NextResponse } from "next/server";
import { captchaFailed, deliver, isEmail, rateLimited, readForm, text } from "@/lib/form-guard";
import { forwardToWorker } from "@/lib/leads-api";
import { visitMeta } from "@/lib/visitor-meta";

/**
 * Job applications post here. They are stored by the Cloudflare Worker in LEADS_API_URL.
 * With no worker configured they go to FORMSPREE_CAREERS_ENDPOINT, or FORMSPREE_ENDPOINT.
 */
export const runtime = "nodejs";

/** Field name in the request, the label it gets in Formspree, and whether it must be filled in. */
const FIELDS: [name: string, label: string, required: boolean][] = [
  ["jobTitle", "Job", true],
  ["firstName", "First name", true],
  ["lastName", "Last name", true],
  ["email", "email", true], // Formspree uses this exact key as the reply-to address
  ["phone", "Phone", true],
  ["city", "City", true],
  ["state", "State or region", true],
  ["country", "Country", true],
  ["resumeLink", "Resume link", true],
  ["additionalDocumentLink", "Additional document link", false],
  ["linkedin", "LinkedIn profile link", true],
  ["recentJobTitle", "Most recent job title", true],
  ["source", "How they heard about this job", true],
];
const LINKS_ONLY = ["resumeLink", "additionalDocumentLink", "linkedin"];

export async function POST(req: Request) {
  const body = await readForm(req);
  if (body instanceof Response) return body;

  const valid = body.consent === "yes" && isEmail(text(body.email)) && FIELDS.every(([name, , required]) => {
    const value = text(body[name]);
    if (!value) return !required;
    return !LINKS_ONLY.includes(name) || /^https?:\/\//i.test(value);
  });
  if (!valid) return NextResponse.json({ error: "invalid" }, { status: 422 });
  const limited = rateLimited(req);
  if (limited) return limited;
  const refused = await captchaFailed(req, body);
  if (refused) return refused;

  const visit = await visitMeta(req, body);
  const place = [visit.city, visit.region, visit.country].filter(Boolean).join(", ");
  const application: Record<string, string> = {
    _subject: `Job application: ${text(body.jobTitle, 200)}`,
    Form: "Job application",
    Page: text(body.page, 300),
    ...(visit.ip ? { "IP address": visit.ip } : {}),
    ...(place ? { "Location (from IP)": place } : {}),
  };
  for (const [name, label] of FIELDS) {
    const value = text(body[name]);
    if (value) application[label] = value;
  }

  const stored = await forwardToWorker(req, "/v1/applications", {
    jobTitle: text(body.jobTitle, 200),
    page: text(body.page, 300),
    firstName: text(body.firstName),
    lastName: text(body.lastName),
    email: text(body.email),
    phone: text(body.phone),
    city: text(body.city),
    state: text(body.state),
    country: text(body.country),
    linkedin: text(body.linkedin, 1000),
    recentJobTitle: text(body.recentJobTitle),
    source: text(body.source),
    resumeLink: text(body.resumeLink, 1000),
    additionalDocumentLink: text(body.additionalDocumentLink, 1000),
    ip: visit.ip,
    ipCity: visit.city,
    ipRegion: visit.region,
    ipCountry: visit.country,
    consent: "yes",
  });
  if (stored) return stored;

  return deliver(req, process.env.FORMSPREE_CAREERS_ENDPOINT || process.env.FORMSPREE_ENDPOINT, application, "apply");
}
