/**
 * Boots the Worker with a temporary D1 database in the same runtime Cloudflare uses locally,
 * then walks the production requests: migrate, lead, application, export, and the rate limit.
 */
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { unstable_dev } from "wrangler";

const secret = "test-secret";
// an empty local database each run, so an earlier run cannot trip the rate limit
const dir = await mkdtemp(join(tmpdir(), "soothsayer-leads-"));

let worker;

try {
  worker = await unstable_dev("src/index.ts", {
    config: "wrangler.toml",
    envFiles: [],
    local: true,
    persistTo: dir,
    ip: "127.0.0.1",
    port: 8791,
    inspectorPort: 9239,
    logLevel: "error",
    vars: {
      LEADS_API_SECRET: secret,
      HASH_SALT: "test-salt",
      RESEND_API_KEY: "",
    },
    experimental: { disableExperimentalWarning: true },
  });

  const auth = { authorization: `Bearer ${secret}` };

  const health = await call("/health");
  expect(health.status === 200, health);

  const database = await call("/health", { headers: auth });
  expect(database.status === 200 && database.text.includes('"database":true'), database);

  const migrated = await call("/v1/migrate", { method: "POST", headers: auth });
  expect(migrated.status === 200, migrated);
  const migratedAgain = await call("/v1/migrate", { method: "POST", headers: auth });
  expect(migratedAgain.status === 200, migratedAgain);

  const denied = await call("/v1/leads", { method: "POST", body: "{}" });
  expect(denied.status === 401, denied);

  const email = `ada.${Date.now()}@example.com`;
  const lead = await call("/v1/leads", {
    method: "POST",
    headers: { ...auth, "content-type": "application/json", "x-visitor-ip": "203.0.113.10" },
    body: JSON.stringify({
      form: "Case study download",
      topic: "Wrong title",
      page: "/case-studies/ai-guided-idea-intake-for-a-global-manufacturing-group",
      name: "Ada Lovelace",
      email,
      company: "Analytical Engines",
      jobTitle: "Engineer",
      consent: "yes",
    }),
  });
  expect(lead.status === 200, lead);
  await waitFor(email);

  const exported = await call("/v1/export/leads", { headers: auth });
  expect(exported.status === 200 && exported.text.includes(email), exported);
  expect(exported.text.includes("ai-guided-idea-intake-for-a-global-manufacturing-group"), exported);

  const sends = await call("/v1/export/sends", { headers: auth });
  expect(sends.text.includes("skipped") && sends.text.includes("Your case study: "), sends);
  expect(sends.text.includes("info@soothsayeranalytics.com"), sends);

  const bot = await call("/v1/leads", {
    method: "POST",
    headers: { ...auth, "content-type": "application/json" },
    body: JSON.stringify({
      website: "http://spam.example",
      form: "Case study download",
      name: "Bot",
      email: "bot@example.com",
      company: "Spam",
      jobTitle: "Bot",
      consent: "yes",
    }),
  });
  expect(bot.status === 200, bot);
  const afterBot = await call("/v1/export/leads", { headers: auth });
  expect(!afterBot.text.includes("bot@example.com"), afterBot);

  const contactEmail = `grace.${Date.now()}@example.com`;
  const contact = await call("/v1/leads", {
    method: "POST",
    headers: { ...auth, "content-type": "application/json", "x-visitor-ip": "203.0.113.11" },
    body: JSON.stringify({
      form: "Contact page enquiry",
      name: "Grace Hopper",
      email: contactEmail,
      company: "Navy",
      mobile: "15551212",
      comments: "A question",
      consent: "yes",
      page: "/contact",
    }),
  });
  expect(contact.status === 200, contact);

  const applicant = `alan.${Date.now()}@example.com`;
  const linkOnly = await call("/v1/applications", {
    method: "POST",
    headers: { ...auth, "content-type": "application/json", "x-visitor-ip": "203.0.113.12" },
    body: JSON.stringify({ resumeLink: "https://files.example/resume.pdf", consent: "yes" }),
  });
  expect(linkOnly.status === 400, linkOnly);
  const application = await apply({
    jobTitle: "Prompt Engineer",
    firstName: "Alan",
    lastName: "Turing",
    email: applicant,
    phone: "15557654",
    city: "London",
    state: "London",
    country: "UK",
    linkedin: "https://www.linkedin.com/in/alan",
    recentJobTitle: "Researcher",
    source: "Site",
    consent: "yes",
    page: "/careers/prompt-engineer-michigan",
  }, "%PDF-1.4 resume", "203.0.113.12");
  expect(application.status === 200, application);
  await waitFor("Thank you for applying to Soothsayer Analytics");
  const applications = await call("/v1/export/applications", { headers: auth });
  expect(applications.text.includes(applicant) && applications.text.includes("/resume.pdf") && !applications.text.includes("https://files.example"), applications);

  expect(/"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z"/.test(exported.text), exported);
  const formula = await call("/v1/leads", {
    method: "POST",
    headers: { ...auth, "content-type": "application/json", "x-visitor-ip": "203.0.113.13" },
    body: JSON.stringify({ form: "Guide registration", name: "=1+1", email: "formula@example.com", company: 'Quo"te', jobTitle: "Role", comments: "it's; drop table leads;--", consent: "yes", page: "/guide" }),
  });
  expect(formula.status === 200, formula);
  const after = await call("/v1/export/leads", { headers: auth });
  expect(after.text.includes(`"'=1+1"`) && after.text.includes('"Quo""te"') && after.text.includes("it's; drop table leads;--"), after);

  const withFiles = `files.${Date.now()}@example.com`;
  const upload = (resume) => apply({ jobTitle: "Prompt Engineer", firstName: "Joan", lastName: "Clarke", email: withFiles, phone: "15557654", city: "London", state: "London", country: "UK", linkedin: "https://www.linkedin.com/in/joan", recentJobTitle: "Researcher", source: "Site", consent: "yes" }, resume, "203.0.113.14");
  const noResume = await upload(null);
  expect(noResume.status === 422, noResume);
  const notPdf = await upload("MZ");
  expect(notPdf.status === 422, notPdf);
  const uploaded = await upload("%PDF-1.4 resume".padEnd(2_900_000));
  expect(uploaded.status === 200, uploaded);
  const stored = await call("/v1/export/applications", { headers: auth });
  const row = stored.text.split("\r\n").find((line) => line.includes(withFiles)) ?? "";
  expect(/applications\/[0-9a-f-]{36}\/resume\.pdf/.test(row) && /applications\/[0-9a-f-]{36}\/cover-letter\.pdf/.test(row), row);
  const open = await call(`/${/applications\/[0-9a-f-]{36}\/resume\.pdf/.exec(row)[0]}`);
  expect(open.status === 401, open);

  const flood = `flood.${Date.now()}@example.com`;
  for (let i = 0; i < 5; i++) {
    const accepted = await call("/v1/leads", {
      method: "POST",
      headers: { ...auth, "content-type": "application/json", "x-visitor-ip": "203.0.113.50" },
      body: JSON.stringify({
        form: "Guide registration",
        name: "Flood",
        email: flood,
        company: "Co",
        jobTitle: "Role",
        consent: "yes",
        page: "/guide",
      }),
    });
    expect(accepted.status === 200, accepted);
  }
  const blocked = await call("/v1/leads", {
    method: "POST",
    headers: { ...auth, "content-type": "application/json", "x-visitor-ip": "203.0.113.51" },
    body: JSON.stringify({
      form: "Guide registration",
      name: "Flood",
      email: flood,
      company: "Co",
      jobTitle: "Role",
      consent: "yes",
      page: "/guide",
    }),
  });
  expect(blocked.status === 429, blocked);

  console.log("flow passed");
} finally {
  if (worker) await worker.stop().catch(() => undefined);
  // Windows can hold the database file for a moment after the worker stops
  await rm(dir, { recursive: true, force: true, maxRetries: 5 }).catch(() => undefined);
}

function expect(condition, detail) {
  if (!condition) {
    console.error(detail);
    throw new Error("flow failed");
  }
}

/** An application as the site sends it: a form with the PDFs in it. */
async function apply(fields, resume, ip) {
  const form = new FormData();
  for (const [name, value] of Object.entries(fields)) form.set(name, value);
  if (resume) form.set("resume", new File([resume], "cv.pdf", { type: "application/pdf" }));
  form.set("coverLetter", new File(["%PDF-1.4 letter"], "letter.pdf", { type: "application/pdf" }));
  // wrangler's fetch does not know Node's own FormData, so send the encoded bytes
  const packed = new Response(form);
  return call("/v1/applications", {
    method: "POST",
    headers: { authorization: `Bearer ${secret}`, "x-visitor-ip": ip, "content-type": packed.headers.get("content-type") },
    body: await packed.arrayBuffer(),
  });
}

async function call(path, init = {}) {
  const res = await worker.fetch(path, init);
  return { status: res.status, text: await res.text() };
}

async function waitFor(needle) {
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    const found = await call("/v1/export/sends", { headers: { authorization: `Bearer ${secret}` } });
    if (found.status === 200 && found.text.includes(needle)) return;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`timed out waiting for ${needle}`);
}
