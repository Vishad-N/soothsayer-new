import { NextResponse } from "next/server";
import { captchaFailed, isEmail, rateLimited, readForm, text } from "@/lib/form-guard";
import { forwardToWorker } from "@/lib/leads-api";
import { visitMeta } from "@/lib/visitor-meta";

/**
 * Job applications post here as a form with the resume and cover letter in it. The Cloudflare Worker in
 * LEADS_API_URL stores them and emails them. Without it the form reports a failure: Formspree cannot
 * take the files, and an application must not arrive without its resume.
 */
export const runtime = "nodejs";

/** The text fields. All of them must be filled in. */
const FIELDS = [
  "jobTitle", "firstName", "lastName", "email", "phone", "city", "state", "country",
  "linkedin", "recentJobTitle", "source",
];
/** The PDFs and their size caps, the same as in ApplicationForm and in worker/src/files.ts. */
const FILES = [
  { name: "resume", cap: 3 * 1024 * 1024, required: true },
  { name: "coverLetter", cap: 1024 * 1024, required: false },
];

/** The file in a field, null when there is none, or "invalid" when it is not a PDF of an allowed size. */
async function pdfIn(value: unknown, cap: number): Promise<File | null | "invalid"> {
  if (!(value instanceof File) || (!value.size && !value.name)) return null;
  if (value.size > cap) return "invalid";
  // some programs write a few bytes before the header, and PDF readers allow it
  return (await value.slice(0, 1024).text()).includes("%PDF-") ? value : "invalid";
}

export async function POST(req: Request) {
  const body = await readForm(req);
  if (body instanceof Response) return body;

  const files = await Promise.all(FILES.map(async ({ name, cap, required }) => ({ name, required, file: await pdfIn(body[name], cap) })));
  const valid = body.consent === "yes" && isEmail(text(body.email)) && FIELDS.every((name) => text(body[name]))
    && /^https?:\/\//i.test(text(body.linkedin))
    && files.every(({ file, required }) => file !== "invalid" && (file || !required));
  if (!valid) return NextResponse.json({ error: "invalid" }, { status: 422 });
  const limited = rateLimited(req);
  if (limited) return limited;
  const refused = await captchaFailed(req, body);
  if (refused) return refused;

  const visit = await visitMeta(req, body);
  const application = new FormData();
  for (const [name, value] of Object.entries({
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
    ip: visit.ip,
    ipCity: visit.city,
    ipRegion: visit.region,
    ipCountry: visit.country,
    consent: "yes",
  })) application.set(name, value);
  for (const { name, file } of files) if (file instanceof File) application.set(name, file);

  const stored = await forwardToWorker(req, "/v1/applications", application);
  if (stored) return stored;
  console.warn("[apply] LEADS_API_URL and LEADS_API_SECRET are not set; the application was not delivered.");
  return NextResponse.json({ error: "not_configured" }, { status: 503 });
}
