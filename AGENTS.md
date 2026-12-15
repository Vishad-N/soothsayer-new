<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Rule: case studies on the home page, "AI in Action"

- The "All" tab shows one case study, one podcast, one short and one video, then a single More circle to /resources (`SAMPLE` in `components/ActionRail.tsx`). The Case studies, Podcasts, Shorts and Videos tabs each show four, then their own circle.
- The four are, in this order (the client's; do not reorder or swap them unasked): Demand and Price Prediction for Raw Materials; Ship from Store Optimization; AI Based Inventory Optimization; MRO Spare Parts Deduplication.
- A newly added case study takes first place automatically: give it an `order` above 57 in `content/caseStudies.json`. The others move down one and the fourth is no longer shown. Of several new ones, the highest `order` comes first.
- Code: `components/AIInAction.tsx` (`PICKED_UP_TO`) and `components/ActionRail.tsx` (`SHOWN`).
