import { NextResponse } from "next/server";
import { captchaFailed, deliver, isEmail, rateLimited, readForm, text } from "@/lib/form-guard";
import { forwardToWorker } from "@/lib/leads-api";
import { visitMeta } from "@/lib/visitor-meta";

/**
 * Every lead form on the site posts here. The submission is checked, then stored by the Cloudflare
 * Worker in LEADS_API_URL. With no worker configured it is forwarded to Formspree instead.
 *
 * With neither configured it answers 503, so the form tells the visitor delivery failed and offers
 * an e-mail address instead of claiming a submission that went nowhere.
 */
export const runtime = "nodejs";

/** Field name in the request, and the label it gets in Formspree's e-mail and dashboard. */
const FIELDS = {
  name: "Name",
  email: "email", // Formspree uses this exact key as the reply-to address
  company: "Company",
  jobTitle: "Job title",
  mobile: "Mobile number",
  industry: "Industry",
  goal: "What they want to achieve",
  maturity: "Digital / AI maturity level",
  hear: "How they heard about us",
  projects: "AI / analytics projects in-house or outsourced",
  comments: "Questions or comments",
} as const;
/** The enquiry on the contact page is written as a letter: there the phone is required and the job title is not. */
const LETTER = "Contact page enquiry";

export async function POST(req: Request) {
  const body = await readForm(req);
  if (body instanceof Response) return body;

  const form = text(body.form, 120);
  const valid =
    form && text(body.name) && text(body.company) && text(form === LETTER ? body.mobile : body.jobTitle) &&
    isEmail(text(body.email)) && body.consent === "yes";
  if (!valid) return NextResponse.json({ error: "invalid" }, { status: 422 });
  const limited = rateLimited(req);
  if (limited) return limited;
  const refused = await captchaFailed(req, body);
  if (refused) return refused;

  const topic = text(body.topic, 200);
  const visit = await visitMeta(req, body);
  const place = [visit.city, visit.region, visit.country].filter(Boolean).join(", ");
  const lead: Record<string, string> = {
    _subject: `New lead: ${form}${topic ? ` (${topic})` : ""}`,
    Form: form,
    ...(topic ? { Topic: topic } : {}),
    Page: visit.page,
    ...(visit.ip ? { "IP address": visit.ip } : {}),
    ...(place ? { "Location (from IP)": place } : {}),
    ...(visit.referrer ? { Referrer: visit.referrer } : {}),
  };
  for (const [key, label] of Object.entries(FIELDS)) {
    const value = text(body[key]);
    if (value) lead[label] = value;
  }

  const stored = await forwardToWorker(req, "/v1/leads", {
    form,
    topic,
    ...visit,
    name: text(body.name),
    email: text(body.email),
    company: text(body.company),
    jobTitle: text(body.jobTitle),
    mobile: text(body.mobile),
    industry: text(body.industry),
    goal: text(body.goal),
    maturity: text(body.maturity),
    hear: text(body.hear),
    projects: text(body.projects),
    comments: text(body.comments, 4000),
    consent: "yes",
  });
  if (stored) return stored;

  return deliver(req, process.env.FORMSPREE_ENDPOINT, lead, "lead");
}
