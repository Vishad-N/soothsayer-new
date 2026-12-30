/** Server only. Webinar registrations, read from the leads export of the Cloudflare Worker. */

export type Registration = {
  id: string;
  createdAt: string;
  webinar: string;
  page: string;
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  phone: string;
  location: string;
  comments: string;
};

export type Registrations =
  | { ok: true; rows: Registration[]; truncated: boolean }
  | { ok: false; error: "not_configured" | "unavailable" };

/** The most rows the worker's export returns, all forms together. */
const EXPORT_LIMIT = 5000;

/** RFC 4180: quoted cells may hold commas, newlines and doubled quotes. */
function parseCsv(input: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (input[i + 1] === '"') cell += input[++i];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && input[i + 1] === "\n") i++;
      rows.push([...row, cell]);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell || row.length) rows.push([...row, cell]);
  return rows;
}

function comments(payload: string) {
  try {
    const value = (JSON.parse(payload) as { comments?: unknown } | null)?.comments;
    return typeof value === "string" ? value : "";
  } catch {
    return "";
  }
}

export async function getRegistrations(): Promise<Registrations> {
  const base = process.env.LEADS_API_URL?.replace(/\/$/, "");
  const secret = process.env.LEADS_API_SECRET;
  if (!base || !secret) return { ok: false, error: "not_configured" };

  let body: string;
  try {
    const res = await fetch(`${base}/v1/export/leads`, {
      headers: { Authorization: `Bearer ${secret}` },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) {
      console.error("[admin] export refused:", res.status);
      return { ok: false, error: "unavailable" };
    }
    body = await res.text();
  } catch (error) {
    console.error("[admin] export unreachable:", error instanceof Error ? error.message : "unknown");
    return { ok: false, error: "unavailable" };
  }

  const [header = [], ...lines] = parseCsv(body);
  if (!header.includes("form")) {
    console.error("[admin] export is not the expected CSV");
    return { ok: false, error: "unavailable" };
  }
  const rows: Registration[] = [];
  for (const line of lines) {
    // the worker puts an apostrophe before a cell a spreadsheet would run as a formula; it is not shown
    const get = (name: string) => (line[header.indexOf(name)] ?? "").replace(/^'(?=[=+\-@])/, "");
    if (get("form") !== "Webinar registration") continue;
    rows.push({
      id: get("id"),
      createdAt: get("created_at"),
      webinar: get("topic") || get("page"),
      page: get("page"),
      name: get("name"),
      email: get("email"),
      company: get("company"),
      jobTitle: get("job_title"),
      phone: get("phone"),
      location: [get("city"), get("region"), get("country")].filter(Boolean).join(", "),
      comments: comments(get("payload")),
    });
  }
  return { ok: true, rows, truncated: lines.length >= EXPORT_LIMIT };
}

/** An empty name means every webinar. */
export const forWebinar = (rows: Registration[], webinar: string) => (webinar ? rows.filter((r) => r.webinar === webinar) : rows);

const eastern = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

/** Postgres gives ISO with a zone; SQLite gives "YYYY-MM-DD HH:MM:SS", which is UTC. */
export function formatRegistered(value: string) {
  let iso = value.replace(" ", "T").replace(/([+-]\d\d)$/, "$1:00");
  if (!/(Z|[+-]\d\d:?\d\d)$/.test(iso)) iso += "Z";
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? value : eastern.format(date);
}

const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`;

/** For the download. The byte order mark makes Excel read names as UTF-8. */
export function toCsv(rows: Registration[]) {
  const lines = [
    ["Registered", "Webinar", "Name", "Email", "Company", "Job title", "Phone", "Location", "Comments"],
    ...rows.map((r) => [formatRegistered(r.createdAt), r.webinar, r.name, r.email, r.company, r.jobTitle, r.phone, r.location, r.comments]),
  ];
  return `\uFEFF${lines.map((line) => line.map(cell).join(",")).join("\r\n")}\r\n`;
}
