import postgres from "postgres";
import schemaSql from "../schema.sql";
import type { ApplicationInput, LeadInput } from "./validate";
import { WINDOW_MINUTES } from "./validate";

export function openDb(url: string) {
  // Neon and Supabase poolers require TLS. A local test database does not.
  const local = /127\.0\.0\.1|localhost/.test(url) || /sslmode=disable/.test(url);
  return postgres(url, {
    max: 1,
    prepare: false,
    fetch_types: false,
    ssl: local ? false : "require",
    connect_timeout: 10,
    idle_timeout: 5,
  });
}

export type Db = ReturnType<typeof openDb>;

export function endDb(db: Db) {
  return db.end({ timeout: 5 });
}

export function isMissingTable(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && (error as { code: string }).code === "42P01";
}

export function dbCode(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error ? String((error as { code: unknown }).code) : "unknown";
}

/** Statements from schema.sql. Comment-only chunks are dropped. */
export function schemaStatements() {
  return schemaSql
    .split(/;\s*(?:\r?\n|$)/)
    .map((part) => part.trim())
    .filter((part) => /^(create|alter) /i.test(part));
}

export async function migrate(db: Db) {
  for (const statement of schemaStatements()) await db.unsafe(statement);
}

export async function ping(db: Db) {
  await db`select 1`;
}

export async function rateCounts(db: Db, ipHash: string, emailHash: string) {
  const rows = await db<{ by_ip: number; by_email: number }[]>`
    select
      (count(*) filter (where ip_hash = ${ipHash}))::int as by_ip,
      (count(*) filter (where email_hash = ${emailHash}))::int as by_email
    from (
      select ip_hash, email_hash, created_at from leads
      union all
      select ip_hash, email_hash, created_at from applications
    ) recent
    where created_at > now() - (${WINDOW_MINUTES} || ' minutes')::interval
      and (ip_hash = ${ipHash} or email_hash = ${emailHash})
  `;
  return { byIp: Number(rows[0]?.by_ip ?? 0), byEmail: Number(rows[0]?.by_email ?? 0) };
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
  await db`
    insert into leads (
      id, kind, form, page, topic, name, email, company, phone, job_title,
      payload, case_study_slug, ip_hash, email_hash, referrer, city, region, country
    ) values (
      ${id}::uuid, ${kind}, ${lead.form}, ${lead.page || null}, ${lead.topic || null},
      ${lead.name}, ${lead.email}, ${lead.company}, ${lead.mobile || null}, ${lead.jobTitle || null},
      ${db.json(payload)}, ${slug}, ${ipHash}, ${emailHash},
      ${lead.referrer || null}, ${lead.city || null}, ${lead.region || null}, ${lead.country || null}
    )
  `;
}

export async function insertApplication(db: Db, id: string, app: ApplicationInput, ipHash: string, emailHash: string) {
  await db`
    insert into applications (
      id, job_title, page, first_name, last_name, email, phone, city, state, country,
      linkedin, recent_job_title, source, resume_link, additional_document_link, ip_hash, email_hash
    ) values (
      ${id}::uuid, ${app.jobTitle}, ${app.page || null}, ${app.firstName}, ${app.lastName}, ${app.email},
      ${app.phone}, ${app.city}, ${app.state}, ${app.country}, ${app.linkedin}, ${app.recentJobTitle},
      ${app.source}, ${app.resumeLink}, ${app.additionalDocumentLink || null}, ${ipHash}, ${emailHash}
    )
  `;
  // separate from the insert, so an application is still stored if these columns have not been added yet
  try {
    await db`
      update applications
      set ip = ${app.ip || null}, ip_city = ${app.ipCity || null}, ip_region = ${app.ipRegion || null}, ip_country = ${app.ipCountry || null}
      where id = ${id}::uuid
    `;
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
  await db`
    insert into email_sends (id, lead_id, application_id, role, to_address, subject, status, provider_id, error)
    values (
      ${crypto.randomUUID()}::uuid,
      ${row.leadId ?? null}::uuid,
      ${row.applicationId ?? null}::uuid,
      ${row.role}, ${row.to}, ${row.subject}, ${row.status},
      ${row.providerId ?? null}, ${row.error ?? null}
    )
  `;
}

function csvCell(value: unknown) {
  const text = value == null ? ""
    : value instanceof Date ? value.toISOString()
    : typeof value === "object" ? JSON.stringify(value)
    : String(value);
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function exportCsv(db: Db, which: "leads" | "applications" | "sends") {
  const rows = which === "leads"
    ? await db<Record<string, unknown>[]>`
        select id, created_at, kind, form, page, referrer, city, region, country, topic, name, email, company, phone, job_title, case_study_slug, payload
        from leads order by created_at desc limit 5000
      `
    : which === "applications"
    ? await db<Record<string, unknown>[]>`
        select id, created_at, job_title, page, first_name, last_name, email, phone, city, state, country,
               linkedin, recent_job_title, source, resume_link, additional_document_link,
               ip, ip_city, ip_region, ip_country
        from applications order by created_at desc limit 5000
      `
    : await db<Record<string, unknown>[]>`
        select id, created_at, lead_id, application_id, role, to_address, subject, status, provider_id, error
        from email_sends order by created_at desc limit 5000
      `;
  const header = rows[0] ? Object.keys(rows[0]) : which === "leads"
    ? ["id", "created_at", "kind", "form", "page", "referrer", "city", "region", "country", "topic", "name", "email", "company", "phone", "job_title", "case_study_slug", "payload"]
    : which === "applications"
    ? ["id", "created_at", "job_title", "page", "first_name", "last_name", "email", "phone", "city", "state", "country", "linkedin", "recent_job_title", "source", "resume_link", "additional_document_link", "ip", "ip_city", "ip_region", "ip_country"]
    : ["id", "created_at", "lead_id", "application_id", "role", "to_address", "subject", "status", "provider_id", "error"];
  const lines = [header.join(",")];
  for (const row of rows) lines.push(header.map((key) => csvCell(row[key])).join(","));
  return lines.join("\r\n");
}
