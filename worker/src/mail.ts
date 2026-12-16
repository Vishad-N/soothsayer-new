import { careerMail, caseStudyMail, contactMail, teamLeadText } from "./copy";
import { findStudy, STUDIES } from "./catalog";
import type { Env } from "./env";
import type { Db } from "./db";
import { insertSend } from "./db";
import type { ApplicationInput, LeadInput } from "./validate";

const PDF_CAP = 8 * 1024 * 1024;

type Outbound = {
  role: "team" | "visitor";
  to: string;
  cc?: string;
  subject: string;
  text: string;
  replyTo?: string;
  attachment?: { filename: string; content: string };
};

function assetHref(origin: string, pdfPath: string) {
  const base = origin.endsWith("/") ? origin : `${origin}/`;
  return new URL(pdfPath, base).href;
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

async function loadPdf(origin: string, pdfPath: string) {
  const href = assetHref(origin, pdfPath);
  const res = await fetch(href, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) return null;
  const buf = await res.arrayBuffer();
  if (buf.byteLength < 5 || buf.byteLength > PDF_CAP) return null;
  const head = new TextDecoder().decode(buf.slice(0, 5));
  if (head !== "%PDF-") return null;
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x2000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x2000));
  }
  const filename = decodeURIComponent(new URL(href).pathname.split("/").pop() || "case-study.pdf");
  return { filename, content: btoa(binary) };
}

/** A comma-separated list of addresses as the list Resend wants, or nothing. */
function addresses(list?: string) {
  const found = [...new Set((list ?? "").split(",").map((a) => a.trim()).filter(Boolean))];
  return found.length ? found : undefined;
}

async function postResend(apiKey: string, from: string, message: Outbound) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [message.to],
      cc: addresses(message.cc),
      subject: message.subject,
      text: message.text,
      reply_to: message.replyTo,
      attachments: message.attachment ? [message.attachment] : undefined,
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
    const result = await postResend(env.RESEND_API_KEY, env.MAIL_FROM, message);
    await insertSend(db, { ...base, status: result.status, providerId: result.status === "sent" ? result.providerId : undefined, error: result.status === "failed" ? result.error : undefined });
  } catch (error) {
    const reason = error instanceof Error ? error.message.slice(0, 240) : "send failed";
    await insertSend(db, { ...base, status: "failed", error: reason });
  }
}

export async function mailLead(db: Db, env: Env, id: string, lead: LeadInput) {
  const study = findStudy(STUDIES, lead.page, lead.topic);
  const found = study?.pdf ? await findPdf([env.ASSET_ORIGIN, env.ASSET_FALLBACK_ORIGIN], study.pdf) : null;
  const pdf = found?.file ?? null;
  const title = study?.title || lead.topic || "our case study";
  const visitor = lead.form.toLowerCase().includes("case study")
    ? caseStudyMail(lead.name, title, Boolean(pdf))
    : contactMail(lead.name);
  const cc = env.LEADS_CC?.trim() || undefined;
  const teamText = teamLeadText([
    ["Form", lead.form],
    ["Page", lead.page],
    ["Topic", lead.topic],
    ["Case study", study?.slug ?? ""],
    ["PDF", study?.pdf ? found?.href ?? assetHref(env.ASSET_ORIGIN, study.pdf) : ""],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Company", lead.company],
    ["Job title", lead.jobTitle],
    ["Phone", lead.mobile],
    ["Industry", lead.industry],
    ["Goal", lead.goal],
    ["Maturity", lead.maturity],
    ["Heard from", lead.hear],
    ["Projects", lead.projects],
    ["Comments", lead.comments],
    ["Location", [lead.city, lead.region, lead.country].filter(Boolean).join(", ")],
    ["Came from", lead.referrer],
    ["Device", [lead.device, lead.browser, lead.os].filter(Boolean).join(", ")],
  ]);
  await sendOne(db, env, { leadId: id }, {
    role: "team",
    to: env.LEADS_TO,
    cc,
    subject: `New lead: ${lead.form}${lead.topic ? ` (${lead.topic})` : ""}`,
    text: teamText,
    replyTo: lead.email,
  });
  await sendOne(db, env, { leadId: id }, {
    role: "visitor",
    to: lead.email,
    subject: visitor.subject,
    text: visitor.text,
    attachment: pdf ?? undefined,
  });
}

export async function mailApplication(db: Db, env: Env, id: string, app: ApplicationInput) {
  const visitor = careerMail(app.firstName, app.lastName, app.jobTitle);
  // JOBS_TO gets the application; JOBS_CC (info@ and Gaurav) are told of it too
  const cc = [env.LEADS_CC, env.JOBS_CC].filter(Boolean).join(",") || undefined;
  const teamText = teamLeadText([
    ["Job", app.jobTitle],
    ["Page", app.page],
    ["Name", `${app.firstName} ${app.lastName}`],
    ["Email", app.email],
    ["Phone", app.phone],
    ["City", app.city],
    ["State", app.state],
    ["Country", app.country],
    ["LinkedIn", app.linkedin],
    ["Most recent job title", app.recentJobTitle],
    ["Heard from", app.source],
    ["Resume", app.resumeLink],
    ["Additional document", app.additionalDocumentLink],
  ]);
  await sendOne(db, env, { applicationId: id }, {
    role: "team",
    to: env.JOBS_TO,
    cc,
    subject: `Job application: ${app.jobTitle}`,
    text: teamText,
    replyTo: app.email,
  });
  await sendOne(db, env, { applicationId: id }, {
    role: "visitor",
    to: app.email,
    subject: visitor.subject,
    text: visitor.text,
  });
}
