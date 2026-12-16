import { clip, isEmail } from "./http";

/** The contact page writes the enquiry as a letter: phone is required and job title is not. */
export const CONTACT_FORM = "Contact page enquiry";

const LIMIT = 5;
const WINDOW_MINUTES = 10;

export { LIMIT, WINDOW_MINUTES };

export type LeadInput = {
  form: string;
  topic: string;
  page: string;
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  mobile: string;
  industry: string;
  goal: string;
  maturity: string;
  hear: string;
  projects: string;
  comments: string;
  /** Where and how the form was sent. The place is looked up from the address by the site. */
  ip: string;
  referrer: string;
  city: string;
  region: string;
  country: string;
  device: string;
  browser: string;
  os: string;
  language: string;
  timezone: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
};

export type ApplicationInput = {
  jobTitle: string;
  page: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  linkedin: string;
  recentJobTitle: string;
  source: string;
  resumeLink: string;
  additionalDocumentLink: string;
  /** The sender's address and the place it points to. city, state and country above are typed in. */
  ip: string;
  ipCity: string;
  ipRegion: string;
  ipCountry: string;
};

function httpUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

export function readLead(body: Record<string, unknown>): LeadInput | null {
  const lead: LeadInput = {
    form: clip(body.form, 120),
    topic: clip(body.topic, 200),
    page: clip(body.page, 300),
    name: clip(body.name),
    email: clip(body.email),
    company: clip(body.company),
    jobTitle: clip(body.jobTitle),
    mobile: clip(body.mobile),
    industry: clip(body.industry),
    goal: clip(body.goal),
    maturity: clip(body.maturity),
    hear: clip(body.hear),
    projects: clip(body.projects),
    comments: clip(body.comments, 4000),
    ip: clip(body.ip, 64),
    referrer: clip(body.referrer, 300),
    city: clip(body.city, 100),
    region: clip(body.region, 100),
    country: clip(body.country, 100),
    device: clip(body.device, 20),
    browser: clip(body.browser, 30),
    os: clip(body.os, 30),
    language: clip(body.language, 35),
    timezone: clip(body.timezone, 60),
    utmSource: clip(body.utmSource, 100),
    utmMedium: clip(body.utmMedium, 100),
    utmCampaign: clip(body.utmCampaign, 100),
  };
  if (clip(body.website)) return null;
  const contact = lead.form === CONTACT_FORM;
  const ok = lead.form && lead.name && lead.company && isEmail(lead.email) && body.consent === "yes"
    && (contact ? lead.mobile : lead.jobTitle);
  return ok ? lead : null;
}

export function readApplication(body: Record<string, unknown>): ApplicationInput | null {
  const app: ApplicationInput = {
    jobTitle: clip(body.jobTitle, 200),
    page: clip(body.page, 300),
    firstName: clip(body.firstName),
    lastName: clip(body.lastName),
    email: clip(body.email),
    phone: clip(body.phone),
    city: clip(body.city),
    state: clip(body.state),
    country: clip(body.country),
    linkedin: clip(body.linkedin, 1000),
    recentJobTitle: clip(body.recentJobTitle),
    source: clip(body.source),
    resumeLink: clip(body.resumeLink, 1000),
    additionalDocumentLink: clip(body.additionalDocumentLink, 1000),
    ip: clip(body.ip, 64),
    ipCity: clip(body.ipCity, 100),
    ipRegion: clip(body.ipRegion, 100),
    ipCountry: clip(body.ipCountry, 100),
  };
  if (clip(body.website)) return null;
  const required = [app.jobTitle, app.firstName, app.lastName, app.phone, app.city, app.state, app.country, app.recentJobTitle, app.source];
  const links = [app.resumeLink, app.linkedin];
  const extraOk = !app.additionalDocumentLink || httpUrl(app.additionalDocumentLink);
  const ok = body.consent === "yes" && isEmail(app.email) && required.every(Boolean) && links.every(httpUrl) && extraOk;
  return ok ? app : null;
}

export function leadKind(form: string): "case_study" | "contact" | "lead" {
  const name = form.toLowerCase();
  if (name.includes("case study")) return "case_study";
  if (name.includes("contact")) return "contact";
  return "lead";
}

/** Five accepts for this visitor, and five for this email, inside the window. */
export function overLimit(byIp: number, byEmail: number) {
  return byIp >= LIMIT || byEmail >= LIMIT;
}
