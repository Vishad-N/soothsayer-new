import { Buffer } from "node:buffer";
import { careerMail, caseStudyMail, contactMail, teamCareerMail, teamCaseStudyMail, teamContactMail, webinarMail, type Mail } from "./copy";
import { findRegistration } from "./webinars";
import { findStudy, STUDIES } from "./catalog";
import type { Env } from "./env";
import type { Db } from "./db";
import type { ApplicationFile } from "./files";
import { insertSend } from "./db";
import { leadKind, type ApplicationInput, type LeadInput } from "./validate";

const PDF_CAP = 8 * 1024 * 1024;

type Outbound = Mail & {
  role: "team" | "visitor";
  to: string;
  cc?: string;
  replyTo?: string;
  /** Sent from this address instead of MAIL_FROM. */
  from?: string;
  /** `content` is base64. */
  attachments?: { filename: string; content: string }[];
};

function assetHref(origin: string, path: string) {
  const base = origin.endsWith("/") ? origin : `${origin}/`;
  return new URL(path, base).href;
}

/** The PDF from the first origin that has it, with the address it came from. */
export async function findPdf(origins: (string | undefined)[], pdfPath: string) {
  for (const origin of origins) {
    if (!origin) continue;
    const file = await loadPdf(origin, pdfPath).catch(() => null);
    if (file) return { file, href: assetHref(origin, pdfPath) };
  }
  return null;
}

const base64 = (bytes: ArrayBuffer) => Buffer.from(bytes).toString("base64");

async function loadPdf(origin: string, pdfPath: string) {
  const href = assetHref(origin, pdfPath);
  const res = await fetch(href, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) return null;
  const buf = await res.arrayBuffer();
  if (buf.byteLength < 5 || buf.byteLength > PDF_CAP) return null;
  if (new TextDecoder().decode(buf.slice(0, 5)) !== "%PDF-") return null;
  const filename = decodeURIComponent(new URL(href).pathname.split("/").pop() || "case-study.pdf");
  return { filename, content: base64(buf) };
}

/** The full address of the page a form was sent from. Only ever an address on the site itself. */
function pageHref(origin: string, page: string) {
  if (!page.startsWith("/")) return "";
  const url = new URL(assetHref(origin, page));
  return url.origin === new URL(origin).origin ? url.href : "";
}

/** A comma-separated list of addresses as the list Resend wants, or nothing. */
function addresses(list?: string) {
  const found = [...new Set((list ?? "").split(",").map((a) => a.trim()).filter(Boolean))];
  return found.length ? found : undefined;
}

export async function postResend(apiKey: string, from: string, message: Outbound) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: addresses(message.to),
      cc: addresses(message.cc),
      subject: message.subject,
      text: message.text,
      html: message.html,
      reply_to: message.replyTo,
      attachments: message.attachments?.length ? message.attachments : undefined,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const body = await res.json().catch(() => ({})) as { id?: string; message?: string };
  if (!res.ok) return { status: "failed" as const, error: `${res.status} ${(body.message ?? "").slice(0, 240)}` };
  return { status: "sent" as const, providerId: body.id };
}

async function sendOne(db: Db, env: Env, parent: { leadId?: string; applicationId?: string }, message: Outbound) {
  const base = { ...parent, role: message.role, to: message.to, subject: message.subject };
  if (!env.RESEND_API_KEY || !env.MAIL_FROM || !message.to) {
    await insertSend(db, { ...base, status: "skipped", error: "mail is not configured" });
    return;
  }
  try {
    const result = await postResend(env.RESEND_API_KEY, message.from || env.MAIL_FROM, message);
    await insertSend(db, { ...base, status: result.status, providerId: result.status === "sent" ? result.providerId : undefined, error: result.status === "failed" ? result.error : undefined });
  } catch (error) {
    const reason = error instanceof Error ? error.message.slice(0, 240) : "send failed";
    await insertSend(db, { ...base, status: "failed", error: reason });
  }
}

export async function mailLead(db: Db, env: Env, id: string, lead: LeadInput) {
  const at = new Date();
  const page = pageHref(env.ASSET_ORIGIN, lead.page);
  let team: Mail, visitor: Mail;
  let attachments: Outbound["attachments"];
  if (leadKind(lead.form) === "case_study") {
    const study = findStudy(STUDIES, lead.page, lead.topic);
    const title = study?.title || lead.topic || "our case study";
    team = teamCaseStudyMail(lead, title, page, at);
    // attached, and linked at whichever origin has the file today
    const found = study?.pdf ? await findPdf([env.ASSET_ORIGIN, env.ASSET_FALLBACK_ORIGIN], study.pdf) : null;
    attachments = found ? [found.file] : undefined;
    visitor = caseStudyMail(lead.name, title, found?.href ?? (study?.pdf ? assetHref(env.ASSET_ORIGIN, study.pdf) : ""));
  } else {
    team = teamContactMail(lead, page, at);
    const registration = findRegistration(lead.form, lead.page, env);
    visitor = registration ? webinarMail(lead.name, registration) : contactMail(lead.name);
  }
  const cc = env.LEADS_CC?.trim() || undefined;
  await sendOne(db, env, { leadId: id }, { role: "team", to: env.LEADS_TO, cc, ...team, replyTo: lead.email });
  await sendOne(db, env, { leadId: id }, { role: "visitor", to: lead.email, ...visitor, attachments });
}

/** The team's email, with the PDFs attached for the program that reads JOBS_TO, then the candidate's from JOBS_FROM. */
export function applicationMessages(env: Env, app: ApplicationInput, files: ApplicationFile[], at: Date): Outbound[] {
  // applications go to JOBS_TO alone unless JOBS_CC names someone; LEADS_CC is for enquiries only
  const cc = env.JOBS_CC?.trim() || undefined;
  const attachments = files.map((file) => ({ filename: file.filename, content: base64(file.bytes) }));
  return [
    { role: "team", to: env.JOBS_TO, cc, ...teamCareerMail(app, at, files), replyTo: app.email, attachments },
    { role: "visitor", to: app.email, from: env.JOBS_FROM, ...careerMail(app.firstName, app.jobTitle) },
  ];
}

export async function mailApplication(db: Db, env: Env, id: string, app: ApplicationInput, files: ApplicationFile[]) {
  for (const message of applicationMessages(env, app, files, new Date())) await sendOne(db, env, { applicationId: id }, message);
}
