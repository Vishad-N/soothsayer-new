# Leads worker

Cloudflare Worker that stores case-study, contact, and other leads, and job applications, in Postgres. It then emails the team and the visitor. The Next.js routes `/api/lead` and `/api/apply` forward here when `LEADS_API_URL` and `LEADS_API_SECRET` are set. Until then they still use Formspree.

The database can be Neon or Supabase. Use the pooler connection string, not the direct one. The worker opens one short connection per request and does not hold a session.

| Database | Connection string to put in `DATABASE_URL` |
|---|---|
| Neon | Pooled string. The host contains `-pooler`. |
| Supabase | Transaction pooler, port `6543`. The user is `postgres.<project ref>`. |

## Videos

The same worker serves the site's videos from the R2 bucket `soothsayer-videos`, with no secret: `GET` and `HEAD` on `.mp4` files under `public/home/assets/videos/`, `webflow/` and `wix/`. Create the bucket before the first deploy, because the deploy fails without it:

```powershell
npx wrangler r2 bucket create soothsayer-videos
```

The bucket key of each file is its path inside the video folder. Upload the whole folder, and after deploying, check that every file is served at its full size:

```powershell
npm run videos -- <folder>
```

```powershell
npm run videos -- <folder> --check <worker url>
```

Then set `NEXT_PUBLIC_VIDEO_BASE_URL` to the worker URL on the site and rebuild.

## Deploy

From this directory:

```powershell
npm install
npx wrangler login
npx wrangler secret put DATABASE_URL
npx wrangler secret put LEADS_API_SECRET
npx wrangler secret put HASH_SALT
npx wrangler secret put RESEND_API_KEY
npx wrangler deploy
```

`LEADS_API_SECRET` is a long random string. `HASH_SALT` is a second random string used so visitor addresses are not stored in the clear. Generate both locally. Do not commit them.

`npx wrangler deploy` prints the worker URL. That URL is `LEADS_API_URL` on SiteGround, and the same secret is `LEADS_API_SECRET`.

Create the tables once:

```powershell
curl -X POST "$url/v1/migrate" -H "Authorization: Bearer $secret"
```

Check the database:

```powershell
curl "$url/health" -H "Authorization: Bearer $secret"
```

A check without the secret only says the worker is up. It does not touch the database.

Mail is sent with [Resend](https://resend.com). Verify the domain and add the DNS records Resend shows, then set `MAIL_FROM` in `wrangler.toml` to an address on that domain. `LEADS_TO` (comma-separated) receives case-study and contact mail. `JOBS_TO` receives applications; nobody else is copied unless `JOBS_CC` (comma-separated) is set. The wording of all six emails is in `src/copy.ts`, taken from the client's "Website Form Emails" document. Set `LEADS_CC` to the leads inbox if you want a copy. Redeploy after changing `wrangler.toml`.

`ASSET_ORIGIN` is where the case-study PDFs are publicly served. The visitor's email links to the PDF for the case study they asked for. Until the new site is on that domain, point `ASSET_ORIGIN` at the host that already has the files.

## What the site sends

The browser still posts to this site. The site checks the origin, the honeypot, and the fields, then calls:

- `POST /v1/leads`
- `POST /v1/applications`

Both require `Authorization: Bearer <LEADS_API_SECRET>`. The lead is stored before the email is sent. If mail fails, the form still succeeds and the case-study download is shown. The failure is written to `email_sends`.

Five accepts per visitor address and five per email are allowed in ten minutes. The count is in Postgres, so it holds across worker isolates.

Export, with the same secret:

- `GET /v1/export/leads`
- `GET /v1/export/applications`
- `GET /v1/export/sends` (mail outcomes: sent, failed, or skipped)

## Resumes and cover letters

An application is posted as `multipart/form-data` with the PDFs in `resume` (required, 3 MB) and `coverLetter` (optional, 1 MB). They are kept in the private R2 bucket `soothsayer-applications` under `applications/<id>/`, and attached to the email to `JOBS_TO`. The `resume_link` and `additional_document_link` columns hold the bucket keys. Links are not accepted, so release this worker together with the site version that uploads files. Create the bucket before the first deploy, and leave public access off:

```powershell
npx wrangler r2 bucket create soothsayer-applications
```

If the email to `JOBS_TO` failed, the files are still in the bucket:

```powershell
npx wrangler r2 object get soothsayer-applications/applications/<id>/resume.pdf --remote --file resume.pdf
```

The candidate's confirmation is sent from `JOBS_FROM`.

## Local

```powershell
copy .dev.vars.example .dev.vars
npm run dev
```

Put the real secrets in `.dev.vars`. That file is gitignored.

`npm run test:flow` starts a temporary Postgres and the worker, then runs migrate, a case-study lead, a contact, an application, the three exports, and the five-attempt limit. It does not send email.
