# AI search (GEO) audit: Soothsayer Analytics

Tested 16 December 2026. Covers the new site in this repository (checked on `localhost:3000`) and what is live today on `soothsayeranalytics.ai` and `soothsayeranalytics.com`.

## Summary

The new site is technically ready for Google, ChatGPT, Claude and Perplexity to read. The problems are around it:

1. **The domain cutover can put the site in a redirect loop.** Fix this before launch.
2. **None of this is live yet.** `.ai` still serves the old Webflow site and `.com` still serves the old Apache site.
3. **The company does not appear for any of the four non-brand searches tested.** For its own name, directories appear instead of a clear, consistent company profile.

## 1. GEO readiness score: 69/100

A checklist score for the new site, used to order the work. It does not predict how often the company will be cited.

| Area | Score | Why |
|---|---|---|
| Citability | 17/25 | Real numbers and 57 case studies, but few pages open with a plain "what this is" sentence |
| Structure | 15/20 | One H1 per page, good titles and descriptions, FAQs on service pages |
| Images and video | 11/15 | 85 videos and many visuals, but no `VideoObject` markup |
| Authority and brand | 9/20 | Thin Organization schema, unclaimed directory profiles, conflicting facts off-site |
| Technical access | 17/20 | Server-rendered, open robots.txt, sitemap present. Redirect loop risk at cutover |

## 2. Critical: redirect loop at cutover

| Request | Response today |
|---|---|
| `https://soothsayeranalytics.ai/about` on the live server | 301 to `https://www.soothsayeranalytics.ai/about` |
| `Host: www.soothsayeranalytics.ai`, `/about` on the new code | 308 to `https://soothsayeranalytics.ai/about` |

The live edge sends non-www to www. The new code (`lib/site.ts`, `next.config.ts`) sends www to non-www. If `www` is pointed at the new site while the existing apex forward stays in place, every visitor and crawler bounces between the two until the browser gives up.

Pick one before launch:

- **Keep non-www (what the code does now):** point the apex DNS record at the new host and delete the existing apex-to-www forward.
- **Keep www (what is live now):** change `SITE` and `REDIRECTED_HOSTS` in `lib/site.ts` so www is the main host and the apex redirects to it.

## 3. URL migration: safe

Every URL in both live sitemaps was requested against the new site, following redirects.

| Sitemap | URLs | Resolve to a 200 page | Broken |
|---|---|---|---|
| `soothsayeranalytics.com/sitemap.xml` | 137 | 137 | 0 |
| `www.soothsayeranalytics.ai/sitemap.xml` | 66 | 66 | 0 |

This checks that each path answers. It does not check that every destination is the best topical match. `.com` is not redirecting to `.ai` yet, so that redirect also has to be live at launch for the old rankings to carry over.

## 4. AI crawler access

New site: `robots.txt` allows everything except `/api/`. Live `www.soothsayeranalytics.ai`: nothing disallowed, and each user agent below got a 200 (user-agent test only; IP-based rules were not tested).

Search and citation:

| Crawler | Governs | Allowed |
|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | Yes |
| OAI-SearchBot | Citation in ChatGPT Search | Yes |
| Claude-SearchBot | Citation in Claude search | Yes |
| PerplexityBot | Citation in Perplexity | Yes |
| Applebot | Siri, Spotlight, Safari search | Yes |

Training (a licensing choice, separate from search visibility):

| Crawler | Governs | Allowed |
|---|---|---|
| GPTBot | OpenAI model training | Yes |
| ClaudeBot | Anthropic model training | Yes |
| CCBot | Common Crawl dataset | Yes |
| Google-Extended | Gemini training and grounding | Yes (no rule) |
| Applebot-Extended | Apple model training | Yes (no rule) |

No change needed unless the client wants to opt out of training.

## 5. llms.txt

Missing on both live domains and in the repository. Google Search ignores it, so this is optional and not a priority. If wanted, `public/llms.txt`:

```
# Soothsayer Analytics
> Bespoke AI and data science solutions that turn complex challenges into better business decisions.

## Main pages
- [About](https://soothsayeranalytics.ai/about): Company, team and locations
- [Services](https://soothsayeranalytics.ai/services): AI consulting and delivery services
- [Solutions](https://soothsayeranalytics.ai/solutions): AuGENT and the other products
- [Industries](https://soothsayeranalytics.ai/industries): Work by industry
- [Case studies](https://soothsayeranalytics.ai/case-studies): 57 projects across 6 industries
- [Contact](https://soothsayeranalytics.ai/contact)
```

## 6. Search and entity grounding check (WebSearch proxy)

Six queries run through a US web search tool on 2026-12-16. This is not a measurement of ChatGPT, Perplexity or AI Overviews answers. Results vary by model, location and session, so treat it as directional. **Recheck with the same six queries on 2027-01-15.**

| Query | Type | Company appeared | Own domain in results | Main sources returned | Factual issues |
|---|---|---|---|---|---|
| Soothsayer Analytics | Brand | Yes | No (named in the summary, not linked) | GoodFirms, Clutch, Owler, SoftwareSuggest, Metromode | Employee count given as 10-49 and 50-249. An unrelated Elixir library called Soothsayer also ranks |
| Soothsayer Analytics AI company reviews | Brand | Yes | No | Clutch, SoftwareSuggest, GoodFirms, Krowdbase | No reviews on any profile. Clutch profile unclaimed. Rates listed as $25-49 and $100-149 per hour |
| best AI consulting companies for manufacturing | Category | No | No | Adastra, Addepto, Phos AI Labs, Master of Code, Clutch | None observed |
| enterprise AI consulting company Detroit Michigan | Category | No | No | Clutch, Opinosis, AI Superior, DesignRush, GoodFirms | None observed |
| AI for MRO spare parts deduplication | Use case | No | No | Verusen, SPARETECH, Plant Services, Machine Design | None observed |
| AI demand and price prediction for raw materials procurement | Use case | No | No | Oracle, Roland Berger, TU Delft | None observed |

The last two are topics of the site's own featured case studies. Verusen owns the MRO query with a series of explainer articles on exactly that problem.

## 7. Off-site entity consistency

| Surface | Name | State | Action |
|---|---|---|---|
| [Clutch](https://clutch.co/profile/soothsayer-analytics) | Match | Unclaimed, no reviews | Claim it, correct the facts, ask two or three clients for reviews |
| [GoodFirms](https://www.goodfirms.co/company/soothsayer-analytics) | Match | No reviews | Claim and update |
| [SoftwareSuggest](https://www.softwaresuggest.com/services/soothsayer-analytics) | Match | 10-49 employees, $100-149/hr | Update |
| [Krowdbase](https://www.krowdbase.com/service/soothsayer-analytics) | Match | 50-249 employees, $25-49/hr | Update or request removal |
| Owler | Match | 25-100 employees | Update |
| LinkedIn, YouTube, X, Facebook, Instagram | Declared in `sameAs` | Profile contents not inspected | Check each links to `soothsayeranalytics.ai` and uses the same description. X handle is `@RealDataScience`, which does not contain the company name |
| Wikipedia | n/a | No page found in these searches | No action |

Contradictions to settle:

- **Headquarters.** The footer and About page say "Detroit, USA (HQ)". `lib/data.ts` says Livonia is the global HQ, and directories and press say Livonia. Livonia is in metro Detroit, but machines treat them as two cities. The client should pick the wording.
- **Team size.** The About page says 120+ AI engineers. Directories say anywhere from 10 to 249 employees.
- **Domain.** Directories, press and the company email address use `.com`. After launch, profiles should link to `.ai`.

## 8. Passage-level citability

Already good:

- About: "Putting AI into production since 2014" with 75+ global clients, 100+ solutions deployed, 120+ AI engineers.
- AuGENT meta description: a clean "AuGENT is ..." definition.
- Case studies: background, challenge and solution in server-rendered text, not locked behind the download form.

Weak:

- The home page never states "Soothsayer Analytics is a ..." in one sentence near the top.
- Case study pages describe the work but the opening rarely states the measured result.
- H1s such as "Retrieve knowledge. Automate decisions. Execute with confidence." do not name the product or the category.

## 9. Server-side rendering

Passes. Body text is in the initial HTML on every page sampled: home (about 1,970 words), manufacturing (1,755), videos (1,190), services (1,110), case studies (1,090), AuGENT (900), a case study detail page (680). Crawlers that do not run JavaScript get the content.

## 10. Top 5 changes, in order

| # | Change | Who | Effort |
|---|---|---|---|
| 1 | Resolve the www / non-www direction before launch (section 2) | Developer and whoever controls DNS | Under an hour |
| 2 | Launch the new site and turn on the `.com` to `.ai` 301s. Then add both domains to Google Search Console and Bing Webmaster Tools, use Change of Address, and submit the new sitemap | Developer and client | Half a day |
| 3 | Expand the Organization schema and add schema to case studies, blog posts and videos (section 11) | Developer, no visible change | About a day |
| 4 | Settle HQ and team size, then claim and correct Clutch, GoodFirms and the other profiles; collect client reviews | Client and marketing | A few hours, plus waiting on clients |
| 5 | Publish explainer articles on the problems the case studies already solve, starting with MRO spare parts deduplication and raw material price prediction, each linking to its case study | Content, client approval needed | Ongoing |

## 11. Schema recommendations

**Added on 16 December 2026** (`lib/schema.tsx`), not yet deployed. All of the rows below are done, with three limits: `founder` and leaders' LinkedIn links are left out because the site does not state them, and 19 of the 85 videos are left out of the `VideoObject` list because they have no upload date. The score and the "Now" column describe the site as it was audited, before this.

| Where | Before | Added |
|---|---|---|
| Every page, `app/layout.tsx` | `Organization` with name, url, email, phone, `sameAs` | `logo`, `description`, `foundingDate: "2014"`, `address`, `founder`, `alternateName`, a stable `@id`. The old `.com` site had `LocalBusiness` with address and coordinates, so launching as is loses that |
| Home | None beyond Organization | `WebSite` linked to the Organization `@id` |
| `/blog/[slug]`, `/media/[slug]` | Breadcrumbs only | `BlogPosting` / `NewsArticle` with headline, `datePublished`, author, image |
| `/case-studies/[slug]` | Breadcrumbs only | `Article` with headline, `about` (industry), publisher |
| `/videos` | Breadcrumbs only | `ItemList` of `VideoObject` with name, thumbnail, upload date, URL |
| `/solutions/augent` and other products | Breadcrumbs, FAQs on some | `SoftwareApplication` with name, description, publisher |
| `/about` leadership | None | `Person` for each leader with `jobTitle` and LinkedIn in `sameAs` |

Existing `FAQPage` markup can stay, but Google shows FAQ rich results for very few sites, so it is not worth extending for that reason.

## 12. Suggested copy changes (need client approval)

Copy on this site changes only on the client's instruction, so these are proposals to send them. Every fact in them already appears on the site.

1. **Home, first paragraph under the hero.** Add: "Soothsayer Analytics is an enterprise AI and data science company, founded in 2014 and headquartered in metro Detroit. It designs, builds and runs AI in production for manufacturing, retail, insurance, energy and healthcare companies."
2. **AuGENT, line above or below the H1.** Add the definition that is currently only in the meta description: "AuGENT is Soothsayer's enterprise agentic AI platform: one governed, multi-tenant, multi-LLM foundation for agents, document automation and analytics, in your infrastructure."
3. **Each case study, first sentence.** Lead with client type, problem, method and result in one sentence, using only results the client has cleared for publication.

## Not measured

- Actual answers from ChatGPT, Perplexity, Gemini or AI Overviews (needs a tracking tool).
- Search Console, analytics, backlinks, keyword volumes and Core Web Vitals.
- The content of the company's social profiles.
