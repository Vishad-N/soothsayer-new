import { STUDIES, findStudy } from "./catalog";
import { dbCode, endDb, exportCsv, insertApplication, insertLead, isMissingTable, migrate, openDb, ping, rateCounts } from "./db";
import type { Env } from "./env";
import { readFiles, removeFiles, storeFiles } from "./files";
import { bearer, json, safeEqual, sha256 } from "./http";
import { mailApplication, mailLead } from "./mail";
import { leadKind, overLimit, readApplication, readLead } from "./validate";
import { serveVideo } from "./videos";

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    // Videos are public, so they are answered before the secret is asked for.
    const video = await serveVideo(request, env, url);
    if (video) return video;
    if (request.method === "GET" && url.pathname === "/health") return health(request, env, ctx);
    if (!env.LEADS_API_SECRET || !env.DATABASE_URL || !env.HASH_SALT) return json({ error: "not_configured" }, 503);
    if (!safeEqual(bearer(request), env.LEADS_API_SECRET)) return json({ error: "unauthorized" }, 401);

    if (request.method === "POST" && url.pathname === "/v1/migrate") return withDb(env, ctx, (db) => migrate(db).then(() => json({ ok: true })));
    if (request.method === "GET" && url.pathname === "/v1/export/leads") return withDb(env, ctx, async (db) => csv(await exportCsv(db, "leads"), "leads.csv"));
    if (request.method === "GET" && url.pathname === "/v1/export/applications") return withDb(env, ctx, async (db) => csv(await exportCsv(db, "applications"), "applications.csv"));
    if (request.method === "GET" && url.pathname === "/v1/export/sends") return withDb(env, ctx, async (db) => csv(await exportCsv(db, "sends"), "sends.csv"));
    if (request.method === "POST" && url.pathname === "/v1/leads") return acceptLead(request, env, ctx);
    if (request.method === "POST" && url.pathname === "/v1/applications") return acceptApplication(request, env, ctx);
    return json({ error: "not_found" }, 404);
  },
} satisfies ExportedHandler<Env>;

function csv(body: string, filename: string) {
  return new Response(body, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="${filename}"`,
      "cache-control": "no-store",
    },
  });
}

async function health(request: Request, env: Env, ctx: ExecutionContext) {
  if (!bearer(request)) return json({ ok: true });
  if (!env.DATABASE_URL || !env.LEADS_API_SECRET || !safeEqual(bearer(request), env.LEADS_API_SECRET)) return json({ error: "unauthorized" }, 401);
  return withDb(env, ctx, async (db) => {
    await ping(db);
    return json({ ok: true, database: true });
  });
}

async function acceptLead(request: Request, env: Env, ctx: ExecutionContext) {
  const body = await readBody(request);
  if (body instanceof Response) return body;
  if (typeof body.website === "string" && body.website.trim()) return json({ ok: true });
  const lead = readLead(body);
  if (!lead) return json({ error: "invalid" }, 422);
  const ipHash = await sha256(env.HASH_SALT, request.headers.get("x-visitor-ip")?.slice(0, 100) || "unknown");
  const emailHash = await sha256(env.HASH_SALT, lead.email);
  const id = crypto.randomUUID();
  const study = findStudy(STUDIES, lead.page, lead.topic);
  return withDb(env, ctx, async (db) => {
    const counts = await rateCounts(db, ipHash, emailHash);
    if (overLimit(counts.byIp, counts.byEmail)) return json({ error: "too_many" }, 429, { "Retry-After": "600" });
    await insertLead(db, id, leadKind(lead.form), lead, study?.slug ?? null, ipHash, emailHash);
    return defer(ctx, db, () => mailLead(db, env, id, lead));
  });
}

/** An application comes as a form with the PDFs in it. Links to files are not taken. */
async function acceptApplication(request: Request, env: Env, ctx: ExecutionContext) {
  const form = await readMultipart(request);
  if (form instanceof Response) return form;
  const body = Object.fromEntries(form) as Record<string, unknown>;
  if (typeof body.website === "string" && body.website.trim()) return json({ ok: true });
  const application = readApplication(body);
  const id = crypto.randomUUID();
  const files = application && await readFiles(form, id, `${application.firstName} ${application.lastName}`);
  const resume = files?.find((file) => file.field === "resume");
  if (!application || !files || !resume) return json({ error: "invalid" }, 422);
  application.resumeKey = resume.key;
  application.coverLetterKey = files.find((file) => file.field === "coverLetter")?.key ?? "";
  const ipHash = await sha256(env.HASH_SALT, request.headers.get("x-visitor-ip")?.slice(0, 100) || "unknown");
  const emailHash = await sha256(env.HASH_SALT, application.email);
  return withDb(env, ctx, async (db) => {
    const counts = await rateCounts(db, ipHash, emailHash);
    if (overLimit(counts.byIp, counts.byEmail)) return json({ error: "too_many" }, 429, { "Retry-After": "600" });
    try {
      await storeFiles(env, files);
    } catch (error) {
      console.error("[leads] files", error instanceof Error ? error.message : "unknown");
      return json({ error: "delivery_failed" }, 502);
    }
    try {
      await insertApplication(db, id, application, ipHash, emailHash);
    } catch (error) {
      await removeFiles(env, files).catch(() => undefined);
      throw error;
    }
    return defer(ctx, db, () => mailApplication(db, env, id, application, files));
  });
}

const FORM_CAP = 5 * 1024 * 1024;

async function readMultipart(request: Request): Promise<FormData | Response> {
  if (Number(request.headers.get("content-length")) > FORM_CAP) return json({ error: "too_large" }, 413);
  try {
    return await request.formData();
  } catch {
    return json({ error: "bad_request" }, 400);
  }
}

async function readBody(request: Request): Promise<Record<string, unknown> | Response> {
  try {
    const raw = await request.text();
    if (raw.length > 20_000) return json({ error: "bad_request" }, 400);
    const body = JSON.parse(raw) as unknown;
    if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "bad_request" }, 400);
    return body as Record<string, unknown>;
  } catch {
    return json({ error: "bad_request" }, 400);
  }
}

const HOLD = "x-db-hold";

/** The response goes out now. Mail uses the same connection, then closes it. */
function defer(ctx: ExecutionContext, db: ReturnType<typeof openDb>, work: () => Promise<void>) {
  ctx.waitUntil((async () => {
    try {
      await work();
    } catch (error) {
      console.error("[leads] mail", dbCode(error));
    } finally {
      await endDb(db).catch(() => undefined);
    }
  })());
  return json({ ok: true }, 200, { [HOLD]: "1" });
}

/** Opens one Postgres connection and closes it when the handler finishes, unless `defer` owns the close. */
async function withDb(env: Env, ctx: ExecutionContext, run: (db: ReturnType<typeof openDb>) => Promise<Response>) {
  const db = openDb(env.DATABASE_URL);
  try {
    const response = await run(db);
    if (response.headers.get(HOLD) === "1") {
      const headers = new Headers(response.headers);
      headers.delete(HOLD);
      return new Response(response.body, { status: response.status, headers });
    }
    ctx.waitUntil(endDb(db).catch(() => undefined));
    return response;
  } catch (error) {
    ctx.waitUntil(endDb(db).catch(() => undefined));
    if (isMissingTable(error)) return json({ error: "not_ready" }, 503);
    console.error("[leads] database", dbCode(error));
    return json({ error: "delivery_failed" }, 502);
  }
}
