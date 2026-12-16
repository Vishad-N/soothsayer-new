/**
 * Boots a temporary Postgres and the Worker in the same runtime Cloudflare uses locally,
 * then walks the production requests: migrate, lead, application, export, and the rate limit.
 */
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import EmbeddedPostgres from "embedded-postgres";
import { unstable_dev } from "wrangler";

const secret = "test-secret";
const dir = await mkdtemp(join(tmpdir(), "soothsayer-leads-"));
const port = 55432;
const pg = new EmbeddedPostgres({
  databaseDir: dir,
  port,
  user: "postgres",
  password: "password",
  persistent: false,
  onLog: () => {},
  onError: (message) => console.error("[postgres]", message),
});

let worker;
let started = false;

try {
  await pg.initialise();
  await pg.start();
  started = true;
  await pg.createDatabase("leads_test");

  worker = await unstable_dev("src/index.ts", {
    config: "wrangler.toml",
    envFiles: [],
    local: true,
    ip: "127.0.0.1",
    port: 8791,
    inspectorPort: 9239,
    logLevel: "error",
    vars: {
      DATABASE_URL: `postgres://postgres:password@127.0.0.1:${port}/leads_test`,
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
      ip: "198.51.100.7",
      city: "Detroit",
      region: "Michigan",
      country: "United States",
    }),
  });
  expect(contact.status === 200, contact);

  const applicant = `alan.${Date.now()}@example.com`;
  const application = await call("/v1/applications", {
    method: "POST",
    headers: { ...auth, "content-type": "application/json", "x-visitor-ip": "203.0.113.12" },
    body: JSON.stringify({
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
      resumeLink: "https://files.example/resume.pdf",
      consent: "yes",
      page: "/careers/prompt-engineer-michigan",
      ip: "198.51.100.8",
      ipCity: "Hyderabad",
      ipRegion: "Telangana",
      ipCountry: "India",
    }),
  });
  expect(application.status === 200, application);
  await waitFor("Thank you for applying to Soothsayer Analytics");
  const applications = await call("/v1/export/applications", { headers: auth });
  expect(applications.text.includes(applicant) && applications.text.includes("https://files.example/resume.pdf"), applications);

  const withPlace = await call("/v1/export/leads", { headers: auth });
  expect(withPlace.text.includes("198.51.100.7") && withPlace.text.includes("Detroit"), withPlace);
  expect(applications.text.includes("198.51.100.8") && applications.text.includes("Hyderabad"), applications);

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
  if (started) await pg.stop().catch(() => undefined);
  await rm(dir, { recursive: true, force: true });
}

function expect(condition, detail) {
  if (!condition) {
    console.error(detail);
    throw new Error("flow failed");
  }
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
