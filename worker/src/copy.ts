/**
 * The six form emails, from the client's document "Soothsayer Website Form Emails" (15 December 2026).
 * Each form sends one to the visitor and one to the team. The three visitor emails are word for word
 * the document's, with nothing added: no banner, cards, buttons or extra lines. Do not change their
 * text or add to them unless the client's document changes.
 *
 * A field left blank shows "Not provided" in a team email and is left out of a visitor email.
 */
import type { ApplicationFile } from "./files";
import type { ApplicationInput, LeadInput } from "./validate";

export type Mail = { subject: string; text: string; html?: string };

/** A subject is one header line, whatever was typed into the form. */
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

const firstOf = (name: string) => name.trim().split(/\s+/)[0] ?? "";
const greeting = (first: string) => (first ? [`Hi ${first},`, ""] : []);

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** The people a visitor email can offer as a direct contact. */
const PEOPLE = [
  { name: "Gaurav Agrawal", role: "Chief Executive Officer", email: "gaurav@soothsayeranalytics.com" },
  { name: "Eric Christopher", role: "AI Strategy and Growth Lead", email: "eric@soothsayeranalytics.com" },
];
const REACH = "If you would like to reach us sooner, write to either of us directly.";

/**
 * A contact card with a button that opens a new message to that person, the subject filled in.
 * Mail apps drop stylesheets and scripts, so it is tables and inline styles. The two cards sit side by
 * side where there is room and stack on a phone.
 */
function card(person: (typeof PEOPLE)[number], subject: string) {
  const first = firstOf(person.name);
  const initials = person.name.split(" ").map((part) => part[0]).join("");
  const href = escape(`mailto:${person.email}?subject=${encodeURIComponent(`Re: ${subject}`)}`);
  return [
    `<div style="display:inline-block;width:100%;max-width:262px;margin:0 3px 12px;vertical-align:top">`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;background:#f3f8fa;border:1px solid #dbe7ec;border-radius:16px">`,
    `<tr><td align="center" style="padding:22px 14px 20px;text-align:center">`,
    `<table role="presentation" align="center" cellpadding="0" cellspacing="0"><tr><td align="center" valign="middle" width="56" height="56" bgcolor="#0c2631" style="width:56px;height:56px;border-radius:28px;background:#0c2631;color:#6fdcf0;font-size:19px;font-weight:bold;letter-spacing:1px;border:3px solid #00b4d8">${initials}</td></tr></table>`,
    `<div style="margin-top:12px;font-size:16px;font-weight:bold;color:#0c2631">${person.name}</div>`,
    `<div style="margin-top:3px;font-size:13px;line-height:1.4;color:#50666f">${person.role}</div>`,
    `<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin-top:14px"><tr><td align="center" bgcolor="#00b4d8" style="border-radius:999px;background:#00b4d8"><a href="${href}" style="display:inline-block;padding:11px 22px;font-size:14px;font-weight:bold;color:#06202a;text-decoration:none;border-radius:999px">Email ${first}</a></td></tr></table>`,
    `<div style="margin-top:11px;font-size:11.5px"><a href="${href}" style="color:#00657d;text-decoration:underline">${person.email}</a></div>`,
    `</td></tr></table>`,
    `</div>`,
  ].join("");
}

/** An email to a visitor, as plain text and as HTML: the message, then the two contact cards. */
function visitorMail(subject: string, first: string, paragraphs: string[], link?: { label: string; href: string }, people = PEOPLE): Mail {
  const reach = people.length === 1 ? `If you would like to reach us sooner, write to ${firstOf(people[0].name)} directly.` : REACH;
  const p = (inner: string) => `<p style="margin:0 0 16px">${inner}</p>`;
  return {
    subject,
    text: [
      ...greeting(first),
      ...paragraphs.flatMap((paragraph, i) => [paragraph, "", ...(i === 0 && link ? [link.href, ""] : [])]),
      reach,
      "",
      "Best regards,",
      "",
      ...people.flatMap((person) => [person.name, person.role, person.email, ""]),
      "Soothsayer Analytics",
      "www.soothsayeranalytics.com",
    ].join("\n"),
    html: [
      `<div style="background:#eef4f6;padding:24px 10px;font-family:Arial,Helvetica,sans-serif">`,
      `<table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;border-collapse:separate;background:#ffffff;border-radius:20px">`,
      `<tr><td bgcolor="#0c2631" style="background:#0c2631;border-radius:20px 20px 0 0;border-bottom:4px solid #00b4d8;padding:20px 26px;color:#ffffff;font-size:19px;font-weight:bold">Soothsayer <span style="color:#6fdcf0;font-weight:normal">Analytics</span></td></tr>`,
      `<tr><td style="padding:28px 26px 8px;font-size:15.5px;line-height:1.6;color:#1f3a44">`,
      first ? p(`Hi ${escape(first)},`) : "",
      ...paragraphs.map((paragraph, i) => p(escape(paragraph)) + (i === 0 && link
        ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px"><tr><td bgcolor="#0c2631" style="border-radius:999px;background:#0c2631"><a href="${escape(link.href)}" style="display:inline-block;padding:12px 24px;font-size:14.5px;font-weight:bold;color:#ffffff;text-decoration:none">${escape(link.label)}</a></td></tr></table>`
        : "")),
      p(escape(reach)),
      `</td></tr>`,
      `<tr><td align="center" style="padding:4px 16px 12px;text-align:center;font-size:0">${people.map((person) => card(person, subject)).join("")}</td></tr>`,
      `<tr><td style="padding:8px 26px 26px;font-size:13.5px;line-height:1.6;color:#50666f">Best regards,<br>The Soothsayer Analytics Team<br><a href="https://www.soothsayeranalytics.com" style="color:#00657d">www.soothsayeranalytics.com</a></td></tr>`,
      `</table>`,
      `</div>`,
    ].join(""),
  };
}

/**
 * One of the client's visitor emails, as plain text and as HTML with the same words and line breaks.
 * Each block is a paragraph of the document; addresses and links in it are made clickable.
 */
function letter(subject: string, first: string, blocks: string[][], link = ""): Mail {
  const all = [...(first ? [[`Hi ${first},`]] : []), ...blocks];
  const anchor = (href: string, label: string) => `<a href="${escape(href)}">${escape(label)}</a>`;
  const line = (value: string) => {
    if (link && value === link) return anchor(link, link);
    if (value === SITE_LINE) return anchor(`https://${SITE_LINE}`, SITE_LINE);
    if (PEOPLE.some((person) => person.email === value)) return anchor(`mailto:${value}`, value);
    return escape(value);
  };
  return {
    subject,
    text: all.map((block) => block.join("\n")).join("\n\n"),
    html: [
      `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1f2328">`,
      ...all.map((block) => `<p style="margin:0 0 16px">${block.map(line).join("<br>")}</p>`),
      `</div>`,
    ].join(""),
  };
}

const SITE_LINE = "www.soothsayeranalytics.com";
const TEAM_SIGN_OFF = ["Best regards,", "The Soothsayer Analytics Team", SITE_LINE];

export function careerMail(first: string, position: string): Mail {
  return letter("Thank you for applying to Soothsayer Analytics", first, [
    [`Thank you for applying for the ${position} role at Soothsayer Analytics. We have received your application, and a member of our team will be in touch soon.`],
    TEAM_SIGN_OFF,
  ]);
}

export function contactMail(name: string): Mail {
  return letter("Thank you for contacting Soothsayer Analytics", firstOf(name), [
    ["Thank you for reaching out. We have received your message, and a member of our team will be in touch soon."],
    [REACH],
    ["Best regards,"],
    ...PEOPLE.map((person) => [person.name, person.role, person.email]),
    ["Soothsayer Analytics", SITE_LINE],
  ]);
}

export function caseStudyMail(name: string, title: string, link: string): Mail {
  return letter(oneLine(`Your case study: ${title}`), firstOf(name), [
    // with no file to link to, the sentence that introduces the link is left out with it
    ...(link
      ? [[`Thank you for downloading our case study, ${title}. You can open it any time here:`], [link]]
      : [[`Thank you for downloading our case study, ${title}.`]]),
    ["If it raises a question about your own business, reply to this email and a member of our team will be in touch."],
    TEAM_SIGN_OFF,
  ], link);
}

/** The confirmation a visitor gets for registering for an upcoming webinar. */
export function webinarMail(name: string, webinar: { title: string; when: { date: string; time?: string }; link: string }): Mail {
  const { title, when, link } = webinar;
  const booked = when.time
    ? `Thank you for registering for our webinar, ${title}. Your place is confirmed for ${when.date} at ${when.time}, live online.`
    : `Thank you for registering for our webinar, ${title}. Your place is confirmed for ${when.date}, live online. We will email you the time as soon as it is set.`;
  return visitorMail(oneLine(`You're registered: ${title}`), firstOf(name), [
    link ? `${booked} Join on the day with this link:` : booked,
    link
      ? "Please keep this email, so you have the link to hand when the webinar starts."
      : "We will email you the join link before the webinar.",
  ], link ? { label: "Join the webinar", href: link } : undefined);
}

/** A team email: one opening line, then the Field / Value table, as HTML and as plain text. */
function teamMail(subject: string, intro: string, fields: [string, string][]): Mail {
  const rows = fields.map(([label, value]) => [label, value.trim() || "Not provided"]);
  const cell = "border:1px solid #d0d7de;padding:8px 12px;text-align:left;vertical-align:top";
  return {
    subject: oneLine(subject),
    text: [intro, "", ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n"),
    html: [
      `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#1f2328">`,
      `<p>${escape(intro)}</p>`,
      `<table cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px">`,
      `<tr><th style="${cell};background:#f0f3f6">Field</th><th style="${cell};background:#f0f3f6">Value</th></tr>`,
      ...rows.map(([label, value]) => `<tr><td style="${cell};font-weight:bold;width:34%">${escape(label)}</td><td style="${cell}">${escape(value).replace(/\r?\n/g, "<br>")}</td></tr>`),
      `</table>`,
      `</div>`,
    ].join(""),
  };
}

/** The two rows every team email carries about where the form was sent from. */
const origin = (ip: string, ...place: string[]): [string, string][] => [
  ["IP address", ip],
  ["Location (from IP)", place.filter(Boolean).join(", ")],
];

export function easternTime(at: Date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric", month: "long", day: "numeric",
    hour: "numeric", minute: "2-digit", timeZoneName: "short",
  }).format(at);
}

export function teamCareerMail(app: ApplicationInput, at: Date, files: ApplicationFile[]): Mail {
  const attached = (field: ApplicationFile["field"]) => {
    const file = files.find((f) => f.field === field);
    return file ? `Attached: ${file.filename}` : "";
  };
  const name = `${app.firstName} ${app.lastName}`.trim();
  return teamMail(`New job application: ${app.jobTitle}, ${name}`, "A new application was submitted through the Careers page.", [
    ["Name", name],
    ["Email", app.email],
    ["Phone", app.phone],
    ["Position", app.jobTitle],
    ["Location", [app.city, app.state, app.country].filter(Boolean).join(", ")],
    ["LinkedIn", app.linkedin],
    // the form has no message field
    ["Message", ""],
    ["Resume", attached("resume")],
    ["Cover letter", attached("coverLetter")],
    ...origin(app.ip, app.ipCity, app.ipRegion, app.ipCountry),
    ["Submitted", easternTime(at)],
  ]);
}

export function teamContactMail(lead: LeadInput, pageUrl: string, at: Date): Mail {
  // every enquiry form on the site shares this template; only the Contact page is called that
  const source = lead.form === "Contact page enquiry" ? "Contact Us page" : `"${lead.form}" form`;
  return teamMail(`New inquiry: ${lead.company}, ${lead.name}`, `A new inquiry was submitted through the ${source}.`, [
    ["Name", lead.name],
    ["Job title", lead.jobTitle],
    ["Company", lead.company],
    ["Email", lead.email],
    ["Phone", lead.mobile],
    ["Country", lead.country],
    ["Problem described", lead.comments || lead.goal],
    ["Page submitted from", pageUrl],
    ...origin(lead.ip, lead.city, lead.region, lead.country),
    ["Submitted", easternTime(at)],
  ]);
}

export function teamCaseStudyMail(lead: LeadInput, title: string, pageUrl: string, at: Date): Mail {
  return teamMail(`Case study downloaded: ${title}, ${lead.company}`, "A case study was downloaded from the website.", [
    ["Case study", title],
    ["Case study page", pageUrl],
    ["Name", lead.name],
    ["Job title", lead.jobTitle],
    ["Company", lead.company],
    ["Email", lead.email],
    ["Phone", lead.mobile],
    ...origin(lead.ip, lead.city, lead.region, lead.country),
    ["Downloaded", easternTime(at)],
  ]);
}
