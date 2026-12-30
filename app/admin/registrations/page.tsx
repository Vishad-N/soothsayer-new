import type { Metadata } from "next";
import { cookies } from "next/headers";
import { PageShell } from "@/components/page/PageShell";
import { upcomingSessions } from "@/data/upcoming-webinars";
import { ADMIN_COOKIE, adminEnabled, validSession } from "@/lib/admin-session";
import { formatRegistered, getRegistrations } from "@/lib/registrations";
import { Backdrop, Registrations, type Row, type WebinarOption } from "./Registrations";

export const metadata: Metadata = {
  title: "Webinar registrations",
  robots: { index: false, follow: false },
  // not the home page's canonical address, which the layout would otherwise give it
  alternates: null,
};

type Query = { webinar?: string | string[]; error?: string | string[] };

const ERRORS: Record<string, string> = {
  password: "That password was not accepted.",
  limit: "Too many attempts. Wait ten minutes and try again.",
};
const PRIMARY = "reg-press h-12 w-full rounded-md bg-brand px-5 text-sm font-semibold text-on-brand hover:bg-brand-300";

export default async function RegistrationsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  // checked before anything is fetched
  const signedIn = validSession((await cookies()).get(ADMIN_COOKIE)?.value);

  return (
    <PageShell>
      {!adminEnabled() ? (
        <Card title="Webinar registrations">
          <p className="mt-3 text-white/80">This page is off. Set ADMIN_PASSWORD (at least 12 characters) in the hosting settings to turn it on.</p>
        </Card>
      ) : !signedIn ? (
        <SignIn error={typeof query.error === "string" ? ERRORS[query.error] : undefined} />
      ) : (
        <List webinar={typeof query.webinar === "string" ? query.webinar : ""} />
      )}
    </PageShell>
  );
}

/** The one centred panel behind sign-in, "off" and load errors. */
function Card({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="relative isolate grid min-h-[80vh] items-center overflow-hidden bg-abyss pb-16 pt-28 text-white sm:pt-32">
      <Backdrop />
      <div className="container-page">
        <div className="mx-auto max-w-[420px] rounded-[16px] border border-white/15 bg-white/[0.05] p-6 text-center sm:p-8">
          {icon}
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-[28px]">{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}

function SignIn({ error }: { error?: string }) {
  const lock = (
    <span aria-hidden className="mx-auto mb-4 grid size-12 place-items-center rounded-full border border-brand-300/30 bg-brand/15 text-brand-300">
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    </span>
  );
  return (
    <Card title="Webinar registrations" icon={lock}>
      <p className="mt-2 text-white/75">Enter the password to see who has registered.</p>
      <form method="post" action="/api/admin/login" encType="multipart/form-data" className="mt-6 space-y-4 text-left">
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-white/85">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            autoFocus
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "password-error" : undefined}
            className="mt-2 h-12 w-full rounded-md border border-white/25 bg-white/[0.06] px-4 text-base text-white aria-[invalid=true]:border-gold-light"
          />
          {error && <p id="password-error" role="alert" className="mt-2 text-sm text-gold-light">{error}</p>}
        </div>
        <button type="submit" className={PRIMARY}>Sign in</button>
      </form>
    </Card>
  );
}

async function List({ webinar }: { webinar: string }) {
  const result = await getRegistrations();

  if (!result.ok) {
    return (
      <Card title="Webinar registrations">
        <p role="alert" className="mt-3 text-gold-light">
          {result.error === "not_configured"
            ? "Registrations cannot be read: LEADS_API_URL and LEADS_API_SECRET are not set in the hosting settings."
            : "Registrations could not be loaded just now. Try again in a few minutes."}
        </p>
        {/* a plain link: a full load asks the server again */}
        <a href="/admin/registrations" className="mt-4 inline-flex min-h-11 items-center text-brand-300 underline">Try again</a>
        <form method="post" action="/api/admin/logout" className="mt-2">
          <button type="submit" className="reg-press h-11 rounded-md border border-white/25 px-5 text-sm font-medium text-white hover:border-brand-300">Sign out</button>
        </form>
      </Card>
    );
  }

  // only what is shown goes to the browser; times are formatted here so server and browser cannot disagree
  const rows: Row[] = result.rows.map((r) => {
    const registered = formatRegistered(r.createdAt);
    const [, date = registered, time = ""] = /^(.*?)(?:,| at) (\d{1,2}:\d\d.*)$/.exec(registered) ?? [];
    return { id: r.id, webinar: r.webinar, name: r.name, email: r.email, company: r.company, jobTitle: r.jobTitle, phone: r.phone, location: r.location, comments: r.comments, date, time };
  });

  // upcoming sessions first, even with nobody yet, then any other webinar found in the data
  const sessions = upcomingSessions();
  const names = new Set([...sessions.map((s) => s.title), ...rows.map((r) => r.webinar)]);
  const options: WebinarOption[] = [...names].map((name) => {
    const s = sessions.find((x) => x.title === name);
    return { name, count: rows.filter((r) => r.webinar === name).length, upcoming: s ? { date: s.date, cover: s.cover, hero: s.hero } : null };
  });

  return <Registrations rows={rows} options={options} initial={names.has(webinar) ? webinar : ""} truncated={result.truncated} />;
}
