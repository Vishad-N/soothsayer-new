import schemaSql from "../schema.sql";
import type { ApplicationInput, LeadInput } from "./validate";
import { WINDOW_MINUTES } from "./validate";

/** The database is Cloudflare D1 (SQLite), bound to the worker as DB. It holds no connection open. */
export type Db = D1Database;

export function openDb(db: D1Database): Db {
  return db;
}

export async function endDb(_db: Db) {}

export function isMissingTable(error: unknown) {
  return error instanceof Error && /no such table/i.test(error.message);
}

/** The SQLite code only: an error message can quote what was being written. */
export function dbCode(error: unknown) {
  return error instanceof Error ? /SQLITE_[A-Z_]+/.exec(error.message)?.[0] ?? "unknown" : "unknown";
}

/** Statements from schema.sql. Comment-only chunks are dropped. */
export function schemaStatements() {
  return schemaSql
    .split(/;\s*(?:\r?\n|$)/)
    .map((part) => part.trim())
    .filter((part) => /^(create|alter) /i.test(part));
}

export async function migrate(db: Db) {
  for (const statement of schemaStatements()) {
    try {
      await db.prepare(statement).run();
    } catch (error) {
      // SQLite has no "add column if not exists": a column that is already there is not a failure
      if (/^alter /i.test(statement) && error instanceof Error && /duplicate column/i.test(error.message)) continue;
      throw error;
    }
  }
}

export async function ping(db: Db) {
  await db.prepare("select 1").first();
}

export async function rateCounts(db: Db, ipHash: string, emailHash: string) {
  // created_at is stored as ISO text in UTC, so it compares as text with a time written the same way
  const row = await db.prepare(`
    select
      sum(ip_hash = ?1) as by_ip,
      sum(email_hash = ?2) as by_email
    from (
      select ip_hash, email_hash, created_at from leads
      union all
      select ip_hash, email_hash, created_at from applications
    ) recent
    where created_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ?3)
      and (ip_hash = ?1 or email_hash = ?2)
  `).bind(ipHash, emailHash, `-${WINDOW_MINUTES} minutes`).first<{ by_ip: number | null; by_email: number | null }>();
  return { byIp: Number(row?.by_ip ?? 0), byEmail: Number(row?.by_email ?? 0) };
}

export async function insertLead(db: Db, id: string, kind: string, lead: LeadInput, slug: string | null, ipHash: string, emailHash: string) {
  const payload = {
    industry: lead.industry,
    goal: lead.goal,
    maturity: lead.maturity,
    hear: lead.hear,
    projects: lead.projects,
    comments: lead.comments,
    visit: {
      ip: lead.ip,
      device: lead.device,
      browser: lead.browser,
      os: lead.os,
      language: lead.language,
      timezone: lead.timezone,
      utm_source: lead.utmSource,
      utm_medium: lead.utmMedium,
      utm_campaign: lead.utmCampaign,
    },
  };
  await db.prepare(`
    insert into leads (
      id, kind, form, page, topic, name, email, company, phone, job_title,
      payload, case_study_slug, ip_hash, email_hash, referrer, city, region, country
    ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    id, kind, lead.form, lead.page || null, lead.topic || null,
    lead.name, lead.email, lead.company, lead.mobile || null, lead.jobTitle || null,
    JSON.stringify(payload), slug, ipHash, emailHash,
    lead.referrer || null, lead.city || null, lead.region || null, lead.country || null,
  ).run();
}

export async function insertApplication(db: Db, id: string, app: ApplicationInput, ipHash: string, emailHash: string) {
  await db.prepare(`
    insert into applications (
      id, job_title, page, first_name, last_name, email, phone, city, state, country,
      linkedin, recent_job_title, source, resume_link, additional_document_link, ip_hash, email_hash
    ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    id, app.jobTitle, app.page || null, app.firstName, app.lastName, app.email,
    app.phone, app.city, app.state, app.country, app.linkedin, app.recentJobTitle,
    app.source, app.resumeLink, app.additionalDocumentLink || null, ipHash, emailHash,
  ).run();
  // separate from the insert, so an application is still stored if these columns have not been added yet
  try {
    await db.prepare("update applications set ip = ?2, ip_city = ?3, ip_region = ?4, ip_country = ?5 where id = ?1")
      .bind(id, app.ip || null, app.ipCity || null, app.ipRegion || null, app.ipCountry || null).run();
  } catch (error) {
    console.error("[leads] application location", dbCode(error));
  }
}

export async function insertSend(db: Db, row: {
  leadId?: string;
  applicationId?: string;
  role: string;
  to: string;
  subject: string;
  status: string;
  providerId?: string;
  error?: string;
}) {
  await db.prepare(`
    insert into email_sends (id, lead_id, application_id, role, to_address, subject, status, provider_id, error)
    values (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    crypto.randomUUID(), row.leadId ?? null, row.applicationId ?? null,
    row.role, row.to, row.subject, row.status, row.providerId ?? null, row.error ?? null,
  ).run();
}

function csvCell(value: unknown) {
  const text = value == null ? ""
    : value instanceof Date ? value.toISOString()
    : typeof value === "object" ? JSON.stringify(value)
    : String(value);
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

const EXPORTS = {
  leads: ["leads", ["id", "created_at", "kind", "form", "page", "referrer", "city", "region", "country", "topic", "name", "email", "company", "phone", "job_title", "case_study_slug", "payload"]],
  applications: ["applications", ["id", "created_at", "job_title", "page", "first_name", "last_name", "email", "phone", "city", "state", "country", "linkedin", "recent_job_title", "source", "resume_link", "additional_document_link", "ip", "ip_city", "ip_region", "ip_country"]],
  sends: ["email_sends", ["id", "created_at", "lead_id", "application_id", "role", "to_address", "subject", "status", "provider_id", "error"]],
} as const;

export async function exportCsv(db: Db, which: keyof typeof EXPORTS) {
  const [table, header] = EXPORTS[which];
  const { results } = await db.prepare(`select ${header.join(", ")} from ${table} order by created_at desc limit 5000`).all<Record<string, unknown>>();
  const lines = [header.join(",")];
  for (const row of results) lines.push(header.map((key) => csvCell(row[key])).join(","));
  return lines.join("\r\n");
}
