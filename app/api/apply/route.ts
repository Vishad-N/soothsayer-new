import { NextResponse } from "next/server";
import { deliver, isEmail, readForm, text } from "@/lib/form-guard";

/**
 * Job applications post here. They go to the Formspree form in FORMSPREE_CAREERS_ENDPOINT, or to the
 * one the other forms use (FORMSPREE_ENDPOINT) if that is not set.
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

  const application: Record<string, string> = {
    _subject: `Job application: ${text(body.jobTitle, 200)}`,
    Form: "Job application",
    Page: text(body.page, 300),
  };
  for (const [name, label] of FIELDS) {
    const value = text(body[name]);
    if (value) application[label] = value;
  }

  return deliver(req, process.env.FORMSPREE_CAREERS_ENDPOINT || process.env.FORMSPREE_ENDPOINT, application, "apply");
}
