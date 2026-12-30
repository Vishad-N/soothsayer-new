# Routing: how paths reach the right page

Every page of the site is a native Next.js page. Nothing is proxied to the old
`soothsayeranalytics.ai` or `soothsayeranalytics.com` sites. The one thing still loaded from `.com`
is the video files (see `lib/video.ts`).

## Native pages

| Area | Paths | Content lives in |
|------|-------|------------------|
| Home | `/` | `data/content.ts` |
| Capabilities | `/capabilities`, `/capabilities/<slug>` (6) | `data/capabilities.ts`, `components/capability/` |
| Services | `/services`, `/services/<slug>` (8) | `data/services.ts`, `components/services/` |
| Webinars | `/webinars`, `/webinars/<slug>` (12) | `data/webinars.ts` + `data/webinars.json`, `components/webinars/` |
| Solutions | `/solutions`, `/solutions/<product>`, `/solutions/esg-analytics` | `data/solutions.ts`, `data/productPages.ts`, `components/solutions/` |
| Industries | `/industries`, `/industries/<slug>` (6) | `lib/industries.ts`, `lib/industry-copy.ts`, `components/ported/industry/` |
| Bespoke AI | `/bespoke-ai` and its capability pages (`/generative-ai`, `/computer-vision`, ...) | `content/pages.json`, `app/[page]/` |
| Company | `/about`, `/contact`, `/careers`, `/careers/<slug>` | `app/`, `content/jobs.json` |
| Library | `/case-studies`, `/blog`, `/media` and their pages, `/videos`, `/podcasts` | `content/*.json`, `components/ported/` |
| Legal | `/privacy-policy`, `/terms-conditions`, `/employee-referral-program` | `content/pages.json` |
| Foundation | `/philanthropy` | `app/philanthropy/page.tsx` |
| Guides and session pages | `/<slug>` (11 webinar session pages and the guides), `/uae/*` (4) | `data/site-pages.json`, `components/flow/` |
| Other | `/digital-twin-and-genai-a-manager-guide`, `/genai-adoption-strategies-for-leaders`, `/digital-competency`, `/procurement`, `/responsible-ai`, `/soothgpt` | `app/` |
| Search engines | `/robots.txt`, `/sitemap.xml` | `app/robots.ts`, `app/sitemap.ts` (the sitemap lists every page under `app/` plus the data-driven ones) |
| Forms | `POST /api/lead` | `app/api/lead/route.ts`, `components/forms/LeadForm.tsx` |
| Admin | `/admin/registrations` (password, not linked, not indexed), `/api/admin/*` | `app/admin/`, `app/api/admin/`, `lib/admin-session.ts`, `lib/registrations.ts` |

## Hidden pages

The paths in `data/hidden-pages.json` are built but not wanted on the site for now. They answer at
their own address and are marked `noindex`, left out of the sitemap, and dropped from every menu,
button and content link (`lib/hidden.ts`). To bring one back, remove it from that list.

## Redirects (`next.config.ts`)

- **301, moved pages:** addresses from the old `.com` site (`/about-us`, `/contact-us`, `/insurance`, ...) go to the page that replaces them, and anything under `/index.php/` loses that prefix.
- **301, closed jobs:** old job addresses go to `/careers`.
- **301, Services:** retired pages (`/strategy-blueprint`, `/corporate-training`, `/research-and-development`, ...) go to their `/services/...` replacement.
- **301, Webinars:** `/responsible-ai-webinar`, which is blank on the live site, goes to its recap page under `/webinars/`.
- **308:** the site's one address is `https://soothsayeranalytics.com`. `www.soothsayeranalytics.com` and both `.ai` hostnames go to it.
- **301, press releases:** old `.com` addresses made from the article title (with spaces) go to the article.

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
| `/case-studies/<slug>` | Case study download |
| `/digital-competency`, `/procurement`, `/responsible-ai`, `/soothgpt` | `<page> enquiry` |
| `/uae/procurement`, `/uae/soothgpt` | `UAE <page> enquiry` |
| The 4 guide pages | Guide registration |
| The 11 webinar session pages | Webinar registration |
| `/solutions/augent`, `/solutions/avantiq` | AuGENT demo request, AvantiQ walkthrough request |
| `/webinars/<slug>` | Webinar presentation request, 1-hour AI advisory request |

**Set `FORMSPREE_ENDPOINT` (`https://formspree.io/f/<id>`) in the host's environment variables, then redeploy.** Without it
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

    node scripts/check-links.mjs http://localhost:3000   # follows every link on the running site

It fails on a broken link or anchor, a link to an old site, or a sitemap page without one `h1`,
a title and its own canonical address.

## Before pointing the real domain at this project

Follow [DEPLOYMENT.md](DEPLOYMENT.md).
