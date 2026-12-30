import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { PageShell } from "@/components/page/PageShell";
import { ADMIN_COOKIE, adminEnabled, validSession } from "@/lib/admin-session";
import { cn } from "@/lib/cn";
import { formatRegistered, forWebinar, getRegistrations } from "@/lib/registrations";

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
const COLUMNS = ["Registered", "Webinar", "Name", "Email", "Company", "Job title", "Phone", "Location", "Comments"];
const BUTTON = "rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-white hover:border-brand-300";
const PRIMARY = "rounded-md bg-brand px-4 py-2 text-sm font-semibold text-on-brand hover:bg-brand-300";

export default async function RegistrationsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  // checked before anything is fetched
  const signedIn = validSession((await cookies()).get(ADMIN_COOKIE)?.value);

  return (
    <PageShell>
      <section className="min-h-[70vh] bg-abyss pb-20 pt-28 text-white sm:pt-32">
        <div className="container-page">
          <h1 className="text-[30px] font-semibold tracking-[-0.02em] text-white sm:text-[40px]">Webinar registrations</h1>
          {!adminEnabled() ? (
            <p className="mt-6 max-w-[620px] text-white/80">This page is off. Set ADMIN_PASSWORD (at least 12 characters) in the hosting settings to turn it on.</p>
          ) : !signedIn ? (
            <SignIn error={typeof query.error === "string" ? ERRORS[query.error] : undefined} />
          ) : (
            <List webinar={typeof query.webinar === "string" ? query.webinar : ""} />
          )}
        </div>
      </section>
    </PageShell>
  );
}

function SignIn({ error }: { error?: string }) {
  return (
    <form method="post" action="/api/admin/login" encType="multipart/form-data" className="mt-8 max-w-[360px] space-y-4">
      {error && <p role="alert" className="text-gold-light">{error}</p>}
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-white/80">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="mt-2 w-full rounded-md border border-white/20 bg-white/[0.06] px-3 py-2 text-white" />
      </div>
      <button type="submit" className={PRIMARY}>Sign in</button>
    </form>
  );
}

async function List({ webinar }: { webinar: string }) {
  const result = await getRegistrations();
  const all = result.ok ? result.rows : [];
  const rows = forWebinar(all, webinar);
  const counts = new Map<string, number>();
  for (const r of all) counts.set(r.webinar, (counts.get(r.webinar) ?? 0) + 1);
  const filters: [string, string, number][] = [["", "All", all.length], ...[...counts].map(([name, n]): [string, string, number] => [name, name, n])];

  return (
    <>
      <form method="post" action="/api/admin/logout" className="mt-6">
        <button type="submit" className={BUTTON}>Sign out</button>
      </form>

      {!result.ok ? (
        <p role="alert" className="mt-8 max-w-[620px] text-gold-light">
          {result.error === "not_configured"
            ? "Registrations cannot be read: LEADS_API_URL and LEADS_API_SECRET are not set in the hosting settings."
            : "Registrations could not be loaded just now. Try again in a few minutes."}
        </p>
      ) : (
        <>
          <nav aria-label="Filter by webinar" className="mt-8 flex flex-wrap gap-2">
            {filters.map(([value, label, n]) => (
              <Link
                key={value}
                href={value ? { pathname: "/admin/registrations", query: { webinar: value } } : "/admin/registrations"}
                prefetch={false}
                aria-current={webinar === value ? "page" : undefined}
                className={cn(BUTTON, webinar === value && "border-brand bg-brand/20")}
              >
                {label} ({n})
              </Link>
            ))}
          </nav>
          <p className="mt-5">
            {/* a plain link: the answer is a file, not a page */}
            <a href={`/api/admin/registrations${webinar ? `?webinar=${encodeURIComponent(webinar)}` : ""}`} className={cn(PRIMARY, "inline-block")}>Download CSV</a>
          </p>
          {result.truncated && <p className="mt-5 text-gold-light">Only the newest 5,000 form submissions can be read, so older registrations may be missing.</p>}

          {rows.length === 0 ? (
            <p className="mt-8 text-white/80">No registrations yet.</p>
          ) : (
            <div role="region" aria-label="Registrations table" tabIndex={0} className="mt-8 overflow-x-auto rounded-[12px] border border-white/10">
              <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
                <caption className="sr-only">Webinar registrations, newest first. Times are US Eastern.</caption>
                <thead className="bg-white/[0.06]">
                  <tr>{COLUMNS.map((c) => <th key={c} scope="col" className="px-3 py-3 font-semibold text-brand-100">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-t border-white/10 align-top text-white/85 [&>*]:px-3 [&>*]:py-3">
                      <td className="whitespace-nowrap">{formatRegistered(r.createdAt)}</td>
                      <td>{r.webinar}</td>
                      <th scope="row" className="font-medium text-white">{r.name}</th>
                      {/* encoded so an address holding "?" or "&" cannot add fields to the message */}
                      <td><a href={`mailto:${encodeURIComponent(r.email).replace("%40", "@")}`} className="text-brand-300 underline">{r.email}</a></td>
                      <td>{r.company}</td>
                      <td>{r.jobTitle}</td>
                      <td className="whitespace-nowrap">{r.phone}</td>
                      <td>{r.location}</td>
                      <td className="min-w-[220px] whitespace-pre-wrap break-words">{r.comments}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </>
  );
}
