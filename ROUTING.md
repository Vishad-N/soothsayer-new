# Routing: how paths reach the right page

Every page of the site is a native Next.js page. Nothing is proxied to the old
`www.soothsayeranalytics.ai` Webflow site any more. The only external rewrites left
in [`vercel.json`](vercel.json) go to the `.com` site, for two pages that are not built here yet.

## Native pages

| Area | Paths | Content lives in |
|------|-------|------------------|
| Home | `/` | `data/content.ts` |
| Capabilities | `/capabilities`, `/capabilities/<slug>` (6) | `data/capabilities.ts`, `components/capability/` |
| Services | `/services`, `/services/<slug>` (8) | `data/services.ts`, `components/services/` |
| Webinars | `/webinars`, `/webinars/<slug>` (12) | `data/webinars.ts` + `data/webinars.json`, `components/webinars/` |
| Solutions | `/solutions/augent`, `/solutions/avantiq` | `data/solutions.ts`, `components/solutions/` |
| Foundation | `/philanthropy` | `app/philanthropy/page.tsx` |
| Guides and session pages | `/<slug>` (11 webinar session pages and the guides), `/uae/*` (4) | `data/site-pages.json`, `components/flow/` |
| Case studies | `/case-studies/<slug>` (18) | `data/site-pages.json`, `components/flow/` |
| Other | `/digital-twin-and-genai-a-manager-guide`, `/genai-adoption-strategies-for-leaders`, `/digital-competency`, `/procurement`, `/responsible-ai`, `/soothgpt` | `app/` |
| Search engines | `/robots.txt`, `/sitemap.xml` | `app/robots.ts`, `app/sitemap.ts` (the sitemap lists every page under `app/` plus the data-driven ones) |
| Forms | `POST /api/lead` | `app/api/lead/route.ts`, `components/forms/LeadForm.tsx` |

## Rewrites that remain (`vercel.json`)

| Source | Destination | Why |
|--------|-------------|-----|
| `/case-studies` | `soothsayeranalytics.com/case-studies` | The listing of 57 studies is not built here; only 18 detail pages are |
| `/contact` | `soothsayeranalytics.com/contact-us` | The contact form lives on the `.com` site |

## Redirects (`next.config.ts`)

- **301, Services:** eight retired pages (`/strategy-blueprint`, `/corporate-training`, `/research-and-development`, ...) go to their `/services/...` replacement.
- **301, Webinars:** `/responsible-ai-webinar`, which is blank on the live site, goes to its recap page under `/webinars/`.
- **307:** `/about` goes to `soothsayeranalytics.com/about-us` until an About page is built here.

Anything else that is not a page answers with a normal 404.

## The `/soothsayer-new/*` draft pages

The live site publishes 13 pages of a redesign still in progress. They are rebuilt here at the same
addresses, with their wording, images and links copied as published (including placeholder
"lorem ipsum" text, repeated sample cards and buttons that have no destination).

| What | Where |
|---|---|
| Content | `data/drafts.json` |
| Layouts | `components/drafts/` |
| Route | `app/soothsayer-new/[slug]/page.tsx` |

They are marked `noindex` and left out of the sitemap. When the client signs a page off, remove
the `robots` line in the route and add the address to `app/sitemap.ts`. Their forms are sent to
Formspree as "New site draft enquiry" (the contact page: "Contact page enquiry").

## Lead forms

Every lead form is the same component (`components/forms/LeadForm.tsx`). It posts to `/api/lead`,
which checks the submission and forwards it to Formspree. Each lead carries a `Form` name and the
`Page` it came from.

| Pages | `Form` value |
|---|---|
| `/` | Homepage enquiry |
| `/case-studies/<slug>` | Case study enquiry |
| `/digital-competency`, `/procurement`, `/responsible-ai`, `/soothgpt` | `<page> enquiry` |
| `/uae/procurement`, `/uae/soothgpt` | `UAE <page> enquiry` |
| The 4 guide pages | Guide registration |
| The 11 webinar session pages | Webinar registration |
| `/solutions/augent`, `/solutions/avantiq` | AuGENT demo request, AvantiQ walkthrough request |
| `/webinars/<slug>` | Webinar presentation request, 1-hour AI advisory request |

**Set `FORMSPREE_ENDPOINT` (`https://formspree.io/f/<id>`) in Vercel, then redeploy.** Without it
the endpoint answers 503 and the form tells the visitor delivery failed and offers an e-mail
address, rather than claiming a submission that went nowhere. For local testing put the same
line in `.env.local`.

To add a form to another page, pass `form={{ form: "Name" }}` to its `ContactBand`.

## Auditing against the live site

The sitemap of the live `.ai` site does not list every page (`/procurement` was missing from it),
and some of its forms are loaded by a script (Sender.net), so they do not show in the page source.
When re-auditing, add web-archive addresses to the sitemap and look for `data-sender-form-id`.

## Checking the routing

    python scripts/check-routes.py                       # offline
    python scripts/check-routes.py --base http://localhost:3000   # also requests every path

The script fails if any rewrite or redirect points at the old `.ai` host, or if a path from
the old sitemap (`scripts/sitemap-paths.txt`) is no longer served.

## Before pointing the real domain at this project

With the proxy gone there is no longer a loop to worry about. Add the production domain in
Vercel, and set `FORMSPREE_ENDPOINT` and the analytics ids (`NEXT_PUBLIC_GTM_ID`,
`NEXT_PUBLIC_GA_ID`).
