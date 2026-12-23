import assert from "node:assert/strict";
import { STUDIES, findStudy } from "./catalog";
import { careerMail, caseStudyMail, contactMail, easternTime, teamCareerMail, teamContactMail, webinarMail } from "./copy";
import { findRegistration } from "./webinars";
import { schemaStatements } from "./db";
import worker from "./index";
import { findPdf } from "./mail";
import { overLimit, readApplication, readLead } from "./validate";

const ctx = { waitUntil() {}, passThroughOnException() {}, props: {} };

const configured = {
  // the checks below never reach the database: the binding only has to be there or not
  DB: "bound",
  LEADS_API_SECRET: "secret",
  HASH_SALT: "salt",
  RESEND_API_KEY: "",
  ASSET_ORIGIN: "https://soothsayeranalytics.com",
  MAIL_FROM: "Soothsayer Analytics <info@example.com>",
  LEADS_TO: "info@example.com",
  JOBS_TO: "jobs@example.com",
  LEADS_CC: "",
};

function call(path: string, init: RequestInit = {}, env: Record<string, string> = configured) {
  return worker.fetch(new Request(`https://leads.example${path}`, init), env, ctx);
}

const health = await call("/health", {}, { ...configured, LEADS_API_SECRET: "", DB: "", HASH_SALT: "" });
assert.equal(health.status, 200);

const unconfigured = await call("/v1/leads", { method: "POST", body: "{}" }, { ...configured, DB: "" });
assert.equal(unconfigured.status, 503);

const denied = await call("/v1/leads", { method: "POST", headers: { authorization: "Bearer wrong" }, body: "{}" });
assert.equal(denied.status, 401);

const bot = await call("/v1/leads", {
  method: "POST",
  headers: { authorization: "Bearer secret", "content-type": "application/json" },
  body: JSON.stringify({ website: "http://spam.example", consent: "yes" }),
});
assert.equal(bot.status, 200);

const invalid = await call("/v1/leads", {
  method: "POST",
  headers: { authorization: "Bearer secret", "content-type": "application/json" },
  body: JSON.stringify({ consent: "no" }),
});
assert.equal(invalid.status, 422);

const lead = readLead({
  form: "Case study download", name: "Ada", email: "ada@example.com", company: "Analytical Engines",
  jobTitle: "Engineer", consent: "yes",
});
assert.ok(lead);

const contact = readLead({
  form: "Contact page enquiry", name: "Ada", email: "ada@example.com", company: "Analytical Engines",
  jobTitle: "Engineer", consent: "yes",
});
assert.equal(contact, null);

const application = readApplication({
  jobTitle: "Engineer", firstName: "Ada", lastName: "Lovelace", email: "ada@example.com", phone: "15551212",
  city: "London", state: "London", country: "UK", linkedin: "https://www.linkedin.com/in/ada",
  recentJobTitle: "Mathematician", source: "Site", resumeLink: "https://files.example/resume.pdf", consent: "yes",
});
assert.ok(application);
assert.equal(readApplication({ ...application, resumeLink: "not-a-url", consent: "yes" }), null);

const study = findStudy(STUDIES, "/case-studies/ai-guided-idea-intake-for-a-global-manufacturing-group", "Wrong title");
assert.equal(study?.slug, "ai-guided-idea-intake-for-a-global-manufacturing-group");
assert.equal(findStudy(STUDIES, "/not-a-study", study?.title ?? "")?.slug, study?.slug);

assert.equal(caseStudyMail("Ada Lovelace", "Ship from Store", "https://x.example/a.pdf").subject, "Your case study: Ship from Store");
assert.match(caseStudyMail("Ada Lovelace", "Ship from Store", "https://x.example/a.pdf").text, /^Hi Ada,\n[\s\S]*open it any time here:\n\nhttps:\/\/x\.example\/a\.pdf\n/);
assert.doesNotMatch(caseStudyMail("Ada", "Ship from Store", "").text, /open it any time/);
assert.match(careerMail("Ada", "Prompt Engineer").text, /for the Prompt Engineer role at Soothsayer Analytics/);
assert.match(contactMail("Ada Lovelace").text, /eric@soothsayeranalytics\.com/);
// the visitor emails are the client's document, word for word, with nothing added
const sign = "Best regards,\nThe Soothsayer Analytics Team\nwww.soothsayeranalytics.com";
assert.equal(careerMail("Ada", "Prompt Engineer").text,
  `Hi Ada,\n\nThank you for applying for the Prompt Engineer role at Soothsayer Analytics. We have received your application, and a member of our team will be in touch soon.\n\n${sign}`);
assert.equal(contactMail("Ada Lovelace").text,
  "Hi Ada,\n\nThank you for reaching out. We have received your message, and a member of our team will be in touch soon.\n\nIf you would like to reach us sooner, write to either of us directly.\n\nBest regards,\n\nGaurav Agrawal\nChief Executive Officer\ngaurav@soothsayeranalytics.com\n\nEric Christopher\nAI Strategy and Growth Lead\neric@soothsayeranalytics.com\n\nSoothsayer Analytics\nwww.soothsayeranalytics.com");
assert.equal(caseStudyMail("Ada", "Ship from Store", "https://x.example/a.pdf").text,
  `Hi Ada,\n\nThank you for downloading our case study, Ship from Store. You can open it any time here:\n\nhttps://x.example/a.pdf\n\nIf it raises a question about your own business, reply to this email and a member of our team will be in touch.\n\n${sign}`);
for (const mail of [careerMail("Ada", "Prompt Engineer"), contactMail("Ada"), caseStudyMail("Ada", "Ship from Store", "https://x.example/a.pdf")]) {
  assert.doesNotMatch(mail.html ?? "", /<table|subject=|Email Gaurav|Open the case study/);
}
assert.doesNotMatch(contactMail("<img/src=x>").html ?? "", /<img/);
const at = new Date("2026-12-16T20:45:00Z");
assert.match(easternTime(at), /December 16, 2026.*3:45\sPM EST/);
assert.match(teamCareerMail(application, at).text, /^Message: Not provided$/m);
const teamContact = teamContactMail({ ...lead, form: "Contact page enquiry", comments: "<b>hi</b>" }, "", at);
assert.match(teamContact.text, /^Page submitted from: Not provided$/m);
assert.match(teamContact.html ?? "", /&lt;b&gt;hi&lt;\/b&gt;/);
const briefPage = "/webinars/the-missing-ai-brief";
const joinEnv = { JOIN_LINK_MISSING_AI_BRIEF: "https://meet.example/brief" };
const withLink = webinarMail("Ada Lovelace", findRegistration("Webinar registration", briefPage, joinEnv)!);
assert.match(withLink.subject, /^You're registered: The missing AI brief/);
assert.match(withLink.text, /Wednesday, January 27, 2027 at 10:00 am EST[\s\S]*\n\nhttps:\/\/meet\.example\/brief\n/);
assert.match(withLink.html ?? "", /href="https:\/\/meet\.example\/brief"[^>]*>Join the webinar</);
const noLink = webinarMail("Ada", findRegistration("Webinar registration", `${briefPage}/`, {})!);
assert.match(noLink.text, /We will email you the join link before the webinar/);
assert.doesNotMatch(noLink.text, /with this link/);
assert.equal(findRegistration("Webinar registration", briefPage, { JOIN_LINK_MISSING_AI_BRIEF: "javascript:alert(1)" })?.link, "");
assert.match(webinarMail("Ada", findRegistration("Webinar registration", "/webinars/agents-that-click-call-and-buy", joinEnv)!).text, /confirmed for Monday, February 15, 2027, live online\. We will email you the time as soon as it is set/);
assert.equal(findRegistration("Webinar presentation request", briefPage, joinEnv), null);
assert.equal(findRegistration("Webinar registration", "/webinars/some-other", joinEnv), null);
assert.equal(overLimit(4, 4), false);
assert.equal(overLimit(5, 1), true);

const statements = schemaStatements();
assert.equal(statements.length, 15);
assert.match(statements[0], /^create table if not exists leads/);

const clip = { size: 10, httpEtag: '"v1"', writeHttpMetadata() {} };
const bucket = {
  head: async (key: string) => (key === "wix/a b.mp4" ? clip : null),
  get: async (key: string) => (key === "wix/a b.mp4" ? { ...clip, body: new Response("0123456789").body, range: { offset: 0, length: 4 } } : null),
};
const videoEnv = { ...configured, LEADS_API_SECRET: "", VIDEOS: bucket } as unknown as Record<string, string>;
const part = await call("/wix/a%20b.mp4", { headers: { range: "bytes=0-3" } }, videoEnv);
assert.equal(part.status, 206);
assert.equal(part.headers.get("content-range"), "bytes 0-3/10");
assert.equal((await call("/wix/a%20b.mp4", { method: "HEAD" }, videoEnv)).headers.get("content-length"), "10");
assert.equal((await call("/wix/a%20b.mp4", { headers: { range: "bytes=10-" } }, videoEnv)).status, 416);
assert.equal((await call("/wix/none.mp4", {}, videoEnv)).status, 404);
assert.equal((await call("/private/a.mp4", {}, videoEnv)).status, 503);

// case-study PDFs: the main origin first, the fallback only when it has no file
const realFetch = globalThis.fetch;
const pdfFrom = async (has: string[]) => {
  globalThis.fetch = (async (input: unknown) => (has.includes(new URL(String(input)).host) ? new Response("%PDF-1.4 test") : new Response("no", { status: 404 }))) as typeof fetch;
  return (await findPdf(["https://main.test", "https://spare.test"], "/a.pdf"))?.href ?? null;
};
assert.equal(await pdfFrom(["main.test", "spare.test"]), "https://main.test/a.pdf");
assert.equal(await pdfFrom(["spare.test"]), "https://spare.test/a.pdf");
assert.equal(await pdfFrom([]), null);
globalThis.fetch = realFetch;

console.log("worker checks passed");
