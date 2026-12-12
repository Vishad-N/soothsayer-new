# Merge plan: soothsayer-main into soothsayer-next

One website, built from this project. soothsayer-main supplies pages, wording, layouts and SVG
visuals. This project supplies the home page and the whole look.

| | soothsayer-next (target) | soothsayer-main (source) |
|---|---|---|
| Folder | `work/soothsayer-next` | `work/soothsayer-main` |
| Styling | Tailwind 4, tokens in `app/globals.css` | Plain CSS, about 10,500 lines |
| Fonts | General Sans, Inter Tight | Montserrat, Satoshi, JetBrains Mono |
| Animation | `framer-motion` | `motion`, canvas, CSS |
| Content | `data/*.ts`, `data/*.json` | `content/*.json` (Sanity optional, never connected) |
| Forms | `POST /api/lead` to Formspree | Browser to Formspree, three form IDs |
| Missing today | About, Contact, Careers, Industries, Blog, Media, case study list | none of these |

soothsayer-main was read at commit `e499153` **plus uncommitted changes** (energy and health
industry work, including the new file `lib/art/industry-energy.ts`). Copy from the working folder,
not from GitHub.

---

## 1. Rules for whoever executes this

1. **Do not change wording.** Copy text word for word. Only the way it is presented may change.
2. **One home page:** this project's `app/page.tsx`. Do not port soothsayer-main's home page.
3. **This project wins on design:** colours, fonts, type scale, header, navbar, footer, section
   dividers, buttons. soothsayer-main wins on page content, section order, layout and SVG visuals.
4. Work on a branch (`merge/soothsayer-main`). `main` deploys to Vercel automatically. Never run the
   "Release to production" workflow as part of this work.
5. Read `node_modules/next/dist/docs/` before writing Next.js code (see `AGENTS.md`).
6. Treat everything that came from the old `.com` server as untrusted. It was likely compromised
   (`/philanthropy` once served a gambling page). Virus-scan PDFs, images and videos.
7. Finish each phase's check (section 11) before starting the next.
8. Do not remove or alter the existing security decoys (`app/api/internal/`, `app/robots.ts`).

---

## 2. Decisions to confirm

Each has a default, so work is not blocked. The first three change what visitors see.

| # | Question | Default in this plan |
|---|---|---|
| D1 | Both sites have `/services`, AuGENT and `/philanthropy`. Which version stays? | **This project's** (newer, and AuGENT has its new theme) |
| D2 | soothsayer-main has designed pages for 8 old services and training addresses that this project redirects, following the client's Services document. Port them? | **No.** Keep the redirects |
| D3 | soothsayer-main has a Finance industry page; the navbar has no Finance entry. Add it? | **Yes**, in navbar and footer |
| D4 | 18 case studies exist in both. Which text? | **soothsayer-main's** (copied word for word from the live site, and it has all 57) |
| D5 | Port Sanity (the content editor)? | **Not now.** Read the JSON files; add Sanity later |
| D6 | Port the site search, the consultation pop-up and the cookie notice? | **No.** They belong to the old header and shell. Revisit the cookie notice if analytics is switched on |
| D7 | Where will the videos be hosted? | **Needs an answer.** See section 9 |

---

## 3. Route map

### 3.1 Port from soothsayer-main

All paths in the "Source" column are inside `soothsayer-main/app/(site)/`.

| New address | Source | Pages | Notes |
|---|---|---|---|
| `/industries` | `industries/page.tsx` | 1 | |
| `/industries/{manufacturing, energy, retail, finance, insurance, healthcare}` | `industries/[slug]/` | 6 | Richest visuals. Port first |
| `/bespoke-ai` | `bespoke-ai/page.tsx` | 1 | Has 8 anchored capability sections |
| `/generative-ai`, `/pattern-recognition`, `/predictive-analytics`, `/optimization`, `/unstructured-data`, `/text-analytics-nlp`, `/computer-vision`, `/iot-big-data` | `[page]/page.tsx` | 8 | Same addresses as the old site |
| `/solutions/esg-analytics` | `[page]` entry `/solutions` | 1 | **Address changes:** `/solutions` is this project's hub |
| `/gen-ai-for-business-transformation`, `/multilingual-virtual-assistant` | `[page]` | 2 | Port the pages, **keep them out of the navbar** (removed on request) |
| `/about` | `about/page.tsx` | 1 | |
| `/contact` | `contact/page.tsx` | 1 | Form moves to `/api/lead` |
| `/careers`, `/careers/<slug>` | `careers/` | 1 + 21 | Application form, section 8 |
| `/case-studies`, `/case-studies/<slug>` | `case-studies/` | 1 + 57 | Replaces the 18 hand-made folders here |
| `/blog`, `/blog/<slug>` | `blog/` | 1 + 7 | |
| `/media`, `/media/<slug>` | `media/` | 1 + 17 | |
| `/videos`, `/podcasts` | `[page]` | 2 | |
| `/privacy-policy`, `/terms-conditions`, `/employee-referral-program` | `[page]` | 3 | Legal text: copy exactly, then have the client's legal contact confirm it |

### 3.2 Do not port

| soothsayer-main | Reason |
|---|---|
| `/` (`page.tsx`, `home.css`, `components/home/`) | One home page only |
| `/services` | D1 |
| `/augent` | D1. Redirect to `/solutions/augent` |
| `/philanthropy` | D1 |
| `/data-science-consulting`, `/strategy-blueprint`, `/research-and-development`, `/corporate-training`, and the 4 training pages | D2. Already redirected here |
| `/preview/a`, `/preview/b` | Unapproved drafts |
| `/studio`, `app/api/revalidate`, `sanity/` | D5 |
| `proxy.ts`, `lib/decoys.ts` | Its matcher includes `/api/internal/:path*` and would swallow this project's own decoy route |
| `components/layout/` (header, footer, wordmark, office clocks) | This project's header and footer |

### 3.3 Already here, unchanged

`/`, `/capabilities/*`, `/services/*`, `/solutions` and its five products, `/webinars/*`,
`/philanthropy`, `/procurement`, `/responsible-ai`, `/soothgpt`, `/uae/*`, the guide and session
pages, `/soothsayer-new/*`.

---

## 4. Redirects

In `next.config.ts`:

1. **Delete** the `COM_PAGES` constant and the whole `rewrites()` function.
2. **Delete** the `/about` to `.com` redirect.
3. **Keep** the existing `SERVICE_REDIRECTS`, `WEBINAR_REDIRECTS` and bare-domain redirect.
4. **Add:**

```ts
/** Old addresses of pages that now live elsewhere on this site. */
const MOVED_REDIRECTS: [string, string][] = [
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
  ["/bespoke-a-i-solutions", "/bespoke-ai"],
  ["/augent", "/solutions/augent"],
  ["/manufacturing-and-automotive", "/industries/manufacturing"],
  ["/specialized-consulting-retail", "/industries/retail"],
  ["/industries/supply-chain-retail", "/industries/retail"],
  ["/insurance", "/industries/insurance"],
  ["/specialized-consulting-energy", "/industries/energy"],
  ["/specialized-consulting-utilities", "/industries/energy"],
  ["/specialized-consulting-healthcare", "/industries/healthcare"],
  // two case studies were published here under slightly different addresses
  ["/case-studies/enterprise-chatgpt-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors",
   "/case-studies/enterprise-chat-gpt-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors"],
  ["/case-studies/fine-tuned-llm-based-information-extractor-for-fintech-company",
   "/case-studies/fine-tuned-llm-based-information-extractor-for-fin-tech-company"],
];

/** Closed jobs from the old site. */
const OLD_JOBS = [
  "cloud-big-data-architect", "it-developers", "data-scientist-intern", "business-development-professional-michigan",
  "business-development-executive", "business-development-professional", "technical-writer", "junior-data-scientist",
  "computer-systems-analyst", "software-developer", "business-intelligence-analyst", "junior-data-scientist-hyderabad",
  "it-openings-multiple-roles",
];
```

and inside `redirects()`:

```ts
{ source: "/index.php", destination: "/", statusCode: 301 },
{ source: "/index.php/:path*", destination: "/:path*", statusCode: 301 },
...MOVED_REDIRECTS.map(([source, destination]) => ({ source, destination, statusCode: 301 })),
...OLD_JOBS.map((slug) => ({ source: `/careers/${slug}`, destination: "/careers", statusCode: 301 })),
```

`/augent-guided-evolution-of-neural-transformation` is already redirected here. The old
`/solutions` address needs no redirect: it now opens the hub, which links to ESG Analytics.

---

## 5. Link rewiring

### 5.1 `data/links.ts`

Change only the values. Every component that reads `LINKS` then follows.

| Key | New value |
|---|---|
| `about` | `/about` |
| `contact`, `booking` | `/contact` |
| `careers` | `/careers` |
| `generativeAI` | `/generative-ai` |
| `patternRecognition` | `/pattern-recognition` |
| `predictiveAnalytics` | `/predictive-analytics` |
| `optimization` | `/optimization` |
| `unstructuredData` | `/unstructured-data` |
| `textAnalyticsNLP` | `/text-analytics-nlp` |
| `computerVision` | `/computer-vision` |
| `iotBigData` | `/iot-big-data` |
| `dataScienceConsulting`, `services` | `/services` |
| `strategyBlueprint` | `/services/ai-strategy-roadmap` |
| `researchDevelopment` | `/services/applied-ai-research` |
| `corporateTraining`, `aiDlCourse`, `advancedCertificate`, `blockchainWorkshop`, `iotLeadership` | `/services/ai-enablement` |
| `manufacturing` | `/industries/manufacturing` |
| `supplyChainRetail` | `/industries/retail` |
| `insurance` | `/industries/insurance` |
| `utilities` | `/industries/energy` |
| `healthcare` | `/industries/healthcare` |
| `esgAnalytics` | `/solutions/esg-analytics` |
| `genAIBusiness` | `/gen-ai-for-business-transformation` |
| `multilingualVA` | `/multilingual-virtual-assistant` |
| `bespokeAI` | `/bespoke-ai` |
| `media`, `videos`, `blog`, `podcasts` | `/media`, `/videos`, `/blog`, `/podcasts` |
| `caseStudies` | `/case-studies` |
| `caseStudy1` to `caseStudy6` | `/case-studies/<same slug as now>` (all six slugs exist in soothsayer-main; verify with the link check) |
| `privacy` | `/privacy-policy` |
| `terms` | `/terms-conditions` |
| `employeeReferral` | `/employee-referral-program` |

Unchanged: phone, e-mail, social links, `augentExternal` and `idp` (augent.ai).

Update the comment at the top of the file, and remove the `TODO` on `booking` only if the client
accepts `/contact` (a booking calendar link is still expected).

Afterwards, look for `target="_blank"` on links that read these keys (`components/AIInAction.tsx`,
`Navbar.tsx`, `Footer.tsx`). Internal links should open in the same tab. The privacy and terms
links beside consent checkboxes may stay in a new tab so a half-filled form is not lost.

### 5.2 `.com` addresses written directly into files

| File | What | Change to |
|---|---|---|
| `data/capabilities.ts` (line 99) | One case study URL | Path |
| `data/site-pages.json` | 20 case study URLs | Paths (use the `fin-tech` and `chat-gpt` slugs) |
| `data/site-pages.json` | 25 video URLs | Video resolver, section 9 |
| `app/soothgpt/page.tsx` | `CASE`, `COM_VIDEO` | Path, video resolver |
| `app/procurement/page.tsx` | `VIDEOS` | Video resolver |
| `components/AIInAction.tsx` | `VIDEOS` | Video resolver |
| `data/video-routes.json` | Map of old video URLs | Input for the resolver; delete once unused |

E-mail addresses (`info@soothsayeranalytics.com`) are not web links. Leave them.

### 5.3 Navbar and footer (`data/content.ts`)

- `NAV` "Industries": add `href: "/industries"`, add Finance (D3).
- `NAV` "Solutions": ESG Analytics follows `LINKS.esgAnalytics`.
- `FOOTER` "Industries": add Finance. Keep all existing labels.
- Leave multilingual assistant and GenAI for business out of the navbar.
- Also update `data/solutionsHub.ts` (ESG card).

### 5.4 Internal links inside ported pages

| Link found in ported code or content | Replace with |
|---|---|
| `/augent`, `/augent#...` | `/solutions/augent` (check that the anchor exists) |
| `/solutions` meaning ESG analytics | `/solutions/esg-analytics` |
| `/data-science-consulting` | `/services` |
| `/strategy-blueprint` | `/services/ai-strategy-roadmap` |
| `/research-and-development` | `/services/applied-ai-research` |
| `/corporate-training` and training pages | `/services/ai-enablement` |
| `/services#...` (old page's anchors) | `/services` |
| `/bespoke-ai#<id>` | Unchanged |

In `lib/content/links.ts`, update the `MOVED` table to match section 4, so links inside articles go
straight to the final address.

### 5.5 Links that should exist between the two halves

So the ported pages are not a separate island:

- Each industry page: its case studies, `/contact`, and the matching `/capabilities/*` pages where
  the existing text already names them. Do not write new sentences to hold a link.
- `/bespoke-ai`: reachable from `/capabilities` and the footer.
- `/capabilities/*` "Related": unchanged, but its `/case-studies` link now stays on site.
- Breadcrumbs on every ported page: Home, then section, then page.

---

## 6. Design translation

The aim: a visitor cannot tell which project a page came from.

### 6.1 Colours

Define soothsayer-main's variable names **on a wrapper class** as aliases of this project's tokens.
Its CSS then recolours itself without being rewritten.

| soothsayer-main | Old value | Maps to |
|---|---|---|
| `--text`, `--ink` | `#231F20`, `#0F3147` | `var(--color-ink)` |
| `--deep` | `#061F31` | `var(--color-deep)` |
| `--night` | `#030C16` | `var(--color-abyss)` |
| `--steel` | `#38627E` | `#0f5568` |
| `--sky` | `#4AA5CC` | `var(--color-brand)` |
| `--ice` | `#AADEEF` | `var(--color-brand-300)` |
| `--mist` | `#EEF6FA` | `var(--color-mist)` |
| `--muted` | `#4B5B66` | `var(--color-ink-soft)` |
| `--muted-d` | `#BBD6E4` | `rgb(255 255 255 / 0.78)` |
| `--line` | | `var(--color-line)` |
| `--line-d` | | `rgb(111 220 240 / 0.2)` |
| `--display` | Montserrat | `var(--font-display)` |
| `--body` | Satoshi | `var(--font-sans)` |
| `--mono` | JetBrains Mono | `ui-monospace, Consolas, monospace` |

Colours are also **written directly** in the CSS (about 129 different values) and in the SVG and
canvas drawings (about 30). Replace them with a one-off script using this table, then check by eye:

| Old | New |
|---|---|
| `#4aa5cc`, `#35d0ea` | `#00b4d8` |
| `#aadeef`, `#8be3f2` | `#6fdcf0` |
| `#061f31` | `#061a20` |
| `#0a2a40` | `#0d2530` |
| `#0f3147` | `#0c2631` |
| `#38627e` | `#0f5568` |
| `#eef6fa` | `#d9f5fb` |

Blue `rgb()` and `rgba()` values (for example in `--depth-glows`) need the same treatment.

### 6.2 Keeping the two stylesheets apart

soothsayer-main styles bare `h1`, `p`, `a`, `ul` and short class names (`.s`, `.row`, `.flow`,
`.hero`). Imported as they are, they would break every existing page.

1. At the top of `app/globals.css`, before the Tailwind import:
   `@layer theme, base, legacy, components, utilities;`
2. Create `app/ported.css` holding only the parts of soothsayer-main's `globals.css` that ported
   pages use (`.wrap`, `.s*`, `.head`, `.row`, `.hero`, depth rules, backdrop rules). Leave out its
   header, footer, button and font rules.
3. Scope every selector under `.sm` and wrap every ported CSS file in `@layer legacy { ... }`.
   Unlayered CSS would override Tailwind utilities.
4. Every ported page renders `<PageShell><div className="sm p-xxx">...</div></PageShell>`.
5. Delete its element rules for `h1` to `h4` font sizes. Use this project's scale: section headings
   follow `.h-section` (32 / 40 / 52px); hero headings follow `PageHero` (34 to 60px).
6. Set `.sm .wrap` to match `.container-page` (max width 1240px, same side padding).

### 6.3 Component swaps

Keep soothsayer-main's component names as thin adapters, so page files need few edits.

| soothsayer-main | Becomes |
|---|---|
| `components/ui/Button` | Adapter over `KeycapButton` (on dark) and `LinkButton` (on light) |
| `components/ui/Head` | Adapter over `Heading` from `components/page/Shared.tsx` |
| `components/Divider` | Adapter that renders `SignalEdge` in the lower section's colour. Delete `lib/art/dividers.ts` once unused. Give the section above extra bottom padding (as `beforeDark` does). No divider between two sections of the same colour |
| `components/Cta` | `ContactBand` or `CTASection`, with the same title, text and button labels |
| `components/Cta` with `city` (industry pages) | `components/CTASection.tsx` (the home page panel) with the page's own headline and button text. Do not port the city drawing |
| `components/content/PageHero` | `PageHero` look; put the drawing in its `art` slot with `split` |
| `components/ui/Accordion` | Match the style of `Faqs` in `components/services/ServicePage.tsx` |
| `components/layout/SiteShell` | `PageShell` |
| `SmartLink`, `ArrowIcon` | `next/link` and `components/ui/ArrowIcon` |

**Heroes:** this navbar is white text over a dark hero. `/careers` and `/case-studies` open on a
**light** hero in soothsayer-main, which would hide the navbar. Give both the dark `bg-abyss`
hero, and recolour their drawings for a dark ground.

**Keep as they are** (these are the visuals worth moving): everything in `lib/art/`, the moving
backgrounds in `lib/vx/`, the canvas drawings, `components/industry/`, `components/bespoke/`,
`components/case-studies/`, `components/careers/`, and the "Illustrative diagram" captions.

---

## 7. What to copy, and where

| From soothsayer-main | To | Notes |
|---|---|---|
| `components/` (except `home/`, `layout/`, `preview/`, `services/`, `consulting/`, `strategy/`) | `components/ported/` | Avoids clashes (`ui/Button`, `forms/LeadForm`). Rewrite `@/components/` to `@/components/ported/` in copied files only |
| `lib/` (except `decoys.ts`, `preview.ts`, `home-content.ts`, `hero-slides.ts`) | `lib/` | No name clashes with `cn.ts` or `iso.ts` |
| `content/*.json` | `content/` | Do not hand-edit |
| Page folders in section 3.1 | `app/<route>/` | No `(site)` group |
| Page CSS files | Beside their pages | Wrapped as in 6.2 |
| `public/public/` (about 77 MB, includes 56 PDFs) | `public/public/` | Same addresses, so old links to PDFs keep working. Scan first |
| `app/assets/3d`, logos | Only if an imported page uses them | |
| `scripts/extract-*`, `migration/` | Not needed | Keep the old repository as the archive |

Code changes needed after copying:

- Replace `lib/content/index.ts` with a version that reads only the JSON files (drops `next-sanity`,
  D5). Remove imports of `sanity/env`.
- `lib/content/page-types.ts` imports `"./types.ts"`. Remove the `.ts` (this `tsconfig.json` does
  not allow it).
- `lib/site.ts`: use `https://www.soothsayeranalytics.ai`, the address this project already uses.
- No new npm packages should be needed. If a file imports `motion`, use `framer-motion`.
- Copy only what ported pages import. Delete files that end up unused.

**The case study switch:** delete the 18 folders under `app/case-studies/`, add `[slug]/page.tsx`,
and remove the `case-studies/*` entries from `data/site-pages.json` in the same commit, or the
sitemap lists them twice.

**The `[page]` route:** put it at `app/[page]/page.tsx` with `dynamicParams = false`. Filter its list
to the pages in section 3.1, so it does not generate `/solutions` or the D2 pages. Give ESG
Analytics its own `app/solutions/esg-analytics/page.tsx`.

---

## 8. Forms

All forms go through `components/forms/LeadForm.tsx` and `POST /api/lead`. Do not port
`useFormspree` or the three `NEXT_PUBLIC_FORMSPREE_*` variables.

| Form | Change |
|---|---|
| Contact (`/contact`) | `LeadForm`, form name "Contact page enquiry". Its topic and message map to `topic` and `comments` |
| Enquiry section on capability pages | `LeadForm`, form name "`<page>` enquiry" |
| Case study download | `LeadForm` needs an `onSuccess` hook; show the PDF button only after it fires |
| Job application | `/api/lead` accepts a fixed list of fields and requires company and job title, which applicants may not have. Add `app/api/apply/route.ts` with the same origin check, honeypot and rate limit. Ask for a CV **link**; file upload needs a paid Formspree plan |

Keep every field label as it is in soothsayer-main.

---

## 9. Videos

The one thing that cannot be finished with code alone.

- soothsayer-main lists **55 videos** (about 1.7 GB) that only exist on the old `.com` server.
- This project has `cloudflare-videos/soothsayeranalytics/` with **25** files; **14** match that
  list by name, so about **41 still need downloading**.
- Until they are hosted somewhere else, video playback still depends on `soothsayeranalytics.com`.

Steps:

1. Download the missing files **before the old server is switched off**, and scan them.
2. Upload everything to Cloudflare R2 (or the host chosen in D7), keyed by old path
   (`public/home/assets/videos/...`).
3. Use one resolver for both halves: `content/video-urls.json` first, then
   `NEXT_PUBLIC_VIDEO_BASE_URL` plus the old path. Add that variable to `.env.example` and the host.
4. Point `AIInAction.tsx`, `procurement`, `soothgpt` and `site-pages.json` at the resolver.
5. Until step 2 is done, set `NEXT_PUBLIC_VIDEO_BASE_URL=https://soothsayeranalytics.com` so nothing
   breaks, and record it as the last remaining dependency.

---

## 10. Search engines

- **Titles:** the root layout adds "| Soothsayer Analytics". Ported titles already end with it. Use
  `title: { absolute: ... }` or it appears twice.
- **Canonical:** the root layout sets `canonical: "/"`. **Every ported page must set its own**, or
  Google treats it as a copy of the home page.
- Give every ported page its description and Open Graph data.
- `app/sitemap.ts`: add the static pages and generate industries, case studies, blog, media and
  open jobs from the JSON. Redirected addresses stay out.
- Add breadcrumb structured data with the existing `schemaFor` helper.
- When the `.com` domain is later pointed at this site, change `SITE` in one pass (`layout.tsx`,
  `sitemap.ts`, `robots.ts`, `ServicePage.tsx`, `lib/site.ts`) and 301 `.ai` to it.

---

## 11. Order of work

Run after every phase:

```powershell
npm run typecheck
```

```powershell
npm run build
```

Then look at the new pages with Playwright at 1440px and 390px: no console errors, no sideways
scroll, navbar readable over the hero. Commit once the phase passes.

| Phase | Work | Done when |
|---|---|---|
| **0. Prepare** | Commit the pending work in both repositories. Create the branch. Record that the current build passes. Screenshot the existing home, services and AuGENT pages | Clean tree, baseline saved |
| **1. Foundation** | Copy `lib/`, `content/`, `public/public/`. Add `ported.css`, layer order, token aliases, adapters | Build passes; existing pages look identical to the screenshots |
| **2. Industries** (pilot) | 7 pages, recoloured, new dividers | **Show the user and get approval of the look before continuing** |
| **3. Capabilities** | `/bespoke-ai`, 8 capability pages, ESG, 2 GenAI pages | All drawings animate, and stop with reduced motion |
| **4. Company** | About, Contact, Careers and 21 jobs, forms | Each form returns 503 locally without `FORMSPREE_ENDPOINT`, and succeeds with it |
| **5. Library** | Case studies, blog, media, videos, podcasts, legal | 57 + 7 + 17 detail pages build; PDF appears only after the form |
| **6. Rewire** | Sections 4 and 5 | No `.com` web links left (check below) |
| **7. SEO and tooling** | Section 10, `check-routes.py`, CI, docs | CI passes on the branch |
| **8. Final check** | Section 12 | All boxes ticked |

For `scripts/check-routes.py`: add `/case-studies/`, `/blog/`, `/media/`, `/careers/` and
`/industries/` to `DYNAMIC` (with the files that list their slugs), and make it read
`MOVED_REDIRECTS`.

Update `README.md`, `ROUTING.md` (the rewrites section goes away) and the checklist in
`DEPLOYMENT.md`, which expects `/contact` and `/case-studies` to show the `.com` pages.

---

## 12. Final check

**No outside dependency**

```powershell
git grep -nE "https?://(www\.)?soothsayeranalytics\.com" -- app components data lib content next.config.ts
```

Expected: nothing, apart from the video base address (until section 9 is done) and plain text inside
old press releases.

**Every link works.** Add `scripts/check-links.mjs`: start the built site, read `/sitemap.xml`,
fetch each page, collect every `href`, and fail on any internal link that is not 200 (after
redirects) or any `#anchor` with no matching `id`.

- [ ] Link check passes
- [ ] Every row of `soothsayer-main/migration/url-list.csv` returns 200 or redirects to a 200
- [ ] Every navbar and footer item opens a page on this site (except augent.ai and social links)
- [ ] The home page looks the same as the phase 0 screenshot
- [ ] No page shows Montserrat or Satoshi, the old header, or an old divider
- [ ] Each page has one `h1`, its own title and its own canonical
- [ ] No sideways scroll at 320, 390, 768, 1024 and 1440px
- [ ] Reduced motion leaves every drawing complete and still
- [ ] Keyboard: the menu, filters, tabs and forms all work
- [ ] One real submission of each form arrives in Formspree
- [ ] Preview deployment on Vercel reviewed before merging to `main`

---

## 13. Risks

| Risk | What to do |
|---|---|
| Old CSS leaks into existing pages | The `.sm` scope and `legacy` layer; compare with phase 0 screenshots |
| Recolouring makes text unreadable on some drawings | Check contrast page by page, mainly drawings that move from light to dark ground |
| Videos lost when the old server goes | Download them first (section 9) |
| Infected files carried over | Scan `public/public/` and the videos |
| Three case studies have no body text (idea intake, invoice processing, sales order processing) | They were empty at the source. Show the PDF and ask the client |
| Some old press release images are missing | Already missing on the old site; see `soothsayer-main/migration/report.md` |
| Wording in soothsayer-main still awaiting client approval | Listed under "Open items" in its `CLAUDE.md`. Port as is and pass the list to the client |
| Large repository (PDFs add about 60 MB) | Acceptable now; move them next to the videos later if needed |
