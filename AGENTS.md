<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Rule: case studies on the home page, "AI in Action"

- The "All" tab shows one case study, one podcast, one short and one video, then a single More circle to /resources (`SAMPLE` in `components/ActionRail.tsx`). The Case studies, Podcasts, Shorts and Videos tabs each show four, then their own circle.
- The four are, in this order (the client's, 16 December 2026; do not reorder or swap them unasked): AI-Powered Document Processing for Finance Operations; AI Driven Demand and Price Prediction for Raw Materials for a Global Chemical Manufacturer; AI Based Inventory Optimization for an Animal Health Distribution Company; Deep Learning Vision Based Quality Inspection for a Leading Appliance Manufacturer. The same four are the thumbnails under "Featured case studies" on /resources.
- A newly added case study takes first place automatically: give it an `order` above 57 in `content/caseStudies.json`. The others move down one and the fourth is no longer shown. Of several new ones, the highest `order` comes first.
- The Videos tab and "Featured videos" on /resources show the client's four (16 December 2026), in this order: GenAI Agent to Automate Insurance Claim Processing | AuGENT; Asset Health Intelligence Predictive Maintenance for Industrial; Industrial Grid Stabilization; AI Driven Multivariate Revenue Forecasting for a Very Large Fiberglass Composites Manufacturer. They are picked in `lib/featured-videos.ts`.
- Code: `lib/featured-cases.ts` (the four, for both pages) and `components/ActionRail.tsx` (`SHOWN`).

## Rule: metadata follows content

- When the visible content of a page changes (headline, intro line, body, a count, a list, a section), update that same page's metadata in the same change: title, meta description, Open Graph and Twitter text, and any structured data (JSON-LD) that repeats it. Do not leave the old wording in any of them.
- Where the content and the metadata can come from one source, use that source instead of typing the text twice. Pages built from `content/*.json`, `data/*` or a component get their metadata from `generateMetadata` or `metadata` in the page's `page.tsx` (or `flowMetadata` in `components/flow/Flow.tsx`); change both together.
- A change to a page's metadata alone is also a copy change: it needs the client's order like any other (see the golden rule).
- Check it: rebuild, then read the page's `<title>`, `description`, `og:` and `twitter:` tags and its JSON-LD from `.next/server/app/<path>.html` and confirm none contradicts what the page now says.
- Numbers: the client does not want counts of case studies, projects or industries shown on the case studies page. Do not add them to its text, its filters or its metadata.

## Rule: testimonials on the home page and /podcasts order

- The home page shows only the first four of `TESTIMONIALS` (`data/content.ts`), then a last slide with a "More" button to `/about#testimonials`, which opens the Testimonials tab of the people block on the About page. The full list stays in the data file. Code: `app/page.tsx`, `components/Testimonials.tsx` (`more`), `components/ported/about/PeopleTabs.tsx` (`hash`, `anchor`).
- `/podcasts` lists the client's four featured episodes first (AI in Chemical Manufacturing Part 1, AI in Forecasting Procurement and S&OP, AI's Impact & The Regulatory Response, AI Personalized Learning and the Future of Work), then the rest in their old order; the archive disclaimer sits below the list (`after` in the videos section of `content/pages.json`).

## Rule: upcoming webinars

- The hero carousel and the calendar on `/webinars` come from `data/upcoming-webinars.ts`, soonest first; a session stays until the end of its day in US Eastern time.
- Dates are written "Day, Month Date, Year" (e.g. "Wednesday, February 17, 2027").
- A date change is also made in `worker/src/webinars.ts` and its check in `worker/src/self-check.ts`.
