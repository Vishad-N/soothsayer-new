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

## Rule: ask about the webinar work before any production release

- The two new webinar pages (`/webinars/the-missing-ai-brief`, `/webinars/agents-that-click-call-and-buy`) and the webinar registration confirmation email (`worker/src/webinars.ts`) were pushed to `main` only, on 16 December 2026. They were deliberately kept off production.
- Before pushing anything to `production` or `d1-production`, running the "Release to production" workflow, or deploying the `soothsayer-leads` Worker, ask the user whether this webinar work should be merged in, and wait for the answer. A release from `main` takes it along automatically, even if the release is for something else.
- Also outstanding for go-live: the join link (`JOIN_LINK_MISSING_AI_BRIEF`) and the presenter photo. Remove this rule once the user has had it merged.
