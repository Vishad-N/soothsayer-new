# AI search (GEO) audit: Soothsayer Analytics

Tested 18 December 2026, against the live site at `soothsayeranalytics.ai` (all 181 sitemap URLs), the old site at `soothsayeranalytics.com`, and this repository. Replaces the audit of 16 December 2026, which was run before launch.

**Decision (18 December 2026): `https://soothsayeranalytics.com` is the main address for SEO, GEO and AEO.** The code is changed (canonicals, sitemap, robots.txt, structured data, share tags) but not released. `.ai` will redirect to `.com` once the cutover in `DEPLOYMENT.md` is done. Measurements below describe the live sites as they were on the test date.

## Summary

The new site is live on `.ai` and AI search crawlers can read it. Three things hold it back:

1. **`.com` still serves the old site, and `.ai` serves the new one.** Google and the assistants see two Soothsayer websites. The fix is to serve the new site on `.com` and redirect `.ai` to it.
2. **The metadata fixes from 17 December are not deployed.** 28 live pages still say "Data Science" in their title or description, and 19 share one placeholder description.
3. **The company does not appear for any of the four non-brand searches tested.**

## 1. GEO readiness score: 72/100

A checklist score, used to order the work. It does not predict how often the company will be cited.

| Area | Score | Why |
|---|---|---|
| Citability | 17/25 | Real numbers and 57 case studies, but the home page never says "Soothsayer Analytics is ..." |
| Structure | 17/20 | All 181 pages have exactly one H1 and a canonical. Duplicate titles and descriptions until the next deploy |
| Images and video | 12/15 | Large video library with `VideoObject` markup, many visuals |
| Authority and brand | 10/20 | Good on-site schema. Off-site profiles are unclaimed, unreviewed and contradictory |
| Technical access | 16/20 | Server-rendered, open robots.txt, valid sitemap. Loses points for running two sites on two domains |

## 2. Platform readiness

Qualitative only. No assistant-tracking tool was used, so no per-platform scores are given.

| Platform | Readiness | Main blocker |
|---|---|---|
| Google AI Overviews | Technically ready | No non-brand visibility in the searches tested; signals split between `.com` and `.ai` |
| Google AI Mode | Technically ready | Same, plus weak off-site entity signals |
| ChatGPT Search | Technically ready (`OAI-SearchBot` allowed) | Third-party sources about the company are thin and dated |
| Perplexity | Technically ready (`PerplexityBot` allowed) | Little community discussion or independent coverage found |
| Bing Copilot | Technically ready (bingbot gets 200) | Depends on Bing indexing the new site on `.com`; not verified |

## 3. Search and entity grounding check (WebSearch proxy)

Run on 2026-12-18 through a US web search tool, with the same six queries as 16 December. This is **not** a measurement of ChatGPT, Perplexity or AI Overviews answers. Results are non-deterministic and vary by model, location and session, so treat them as directional. **Recheck with the same six queries on 2027-01-17.**

| Query | Type | Appeared | `.ai` cited | Main sources returned | Factual issues |
|---|---|---|---|---|---|
| Soothsayer Analytics | Brand | Yes | No | GoodFirms, Clutch, Owler, SoftwareSuggest, Krowdbase, Metromode | Summary says "The company's official site is soothsayeranalytics.com". HQ given as Livonia. Described as a "data science and AI consulting firm". Staff given as 10-49 and 50-249. Confused with an Elixir library and an R package |
| Soothsayer Analytics AI company reviews | Brand | Yes | No | Clutch, SoftwareSuggest, GoodFirms, Krowdbase, Owler | No reviews anywhere. Sends readers to `soothsayeranalytics.com`. Rates given as $25-49 and $100-149 per hour |
| best AI consulting companies for manufacturing | Category | No | No | Adastra, Addepto, Phos AI Labs, Master of Code, Clutch | None observed |
| enterprise AI consulting company Detroit Michigan | Category | No | No | Clutch, Opinosis, AI Superior, DesignRush, GoodFirms, Zfort | None observed |
| AI for MRO spare parts deduplication | Use case | No | No | Verusen, SPARETECH, Plant Services, Machine Design | None observed |
| AI demand and price prediction for raw materials procurement | Use case | No | No | TU Delft, Oracle, Roland Berger | None observed |

No meaningful change from 16 December. The last two queries are topics of the site's own case studies.

## 4. AI crawler access

Live `robots.txt` allows everything except `/api/`.

Search and citation:

| Crawler | Governs | robots.txt | Live request |
|---|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed | 200 |
| OAI-SearchBot | Citation in ChatGPT Search | Allowed | 200 |
| Claude-SearchBot | Citation in Claude search | Allowed | 200 |
| PerplexityBot | Citation in Perplexity | Allowed | 200 |
| Applebot | Siri, Spotlight, Safari search | Allowed | 200 with Apple's published user agent |

Training (a licensing choice, separate from search visibility):

| Crawler | Governs | robots.txt | Live request |
|---|---|---|---|
| GPTBot | OpenAI model training | Allowed | 200 |
| ClaudeBot | Anthropic model training | Allowed | 200 |
| CCBot | Common Crawl dataset | Allowed | 200 with Common Crawl's published user agent |
| Google-Extended | Gemini training and grounding | Allowed (no rule) | n/a, it is a robots token |
| Applebot-Extended | Apple model training | Allowed (no rule) | n/a, it is a robots token |

These were user-agent tests from one location; IP-based rules were not tested. Short made-up versions of the Applebot and CCBot user agents got no response while the published ones got a 200, which suggests the host has some bot filtering. Worth checking in the server logs that the real crawlers are getting through.

No RSL 1.0 licensing file (`/.well-known/rsl.xml` is a 404). Optional.

## 5. llms.txt

Missing (404). Google Search ignores it and it carries no weight in the score. If wanted for other systems, `public/llms.txt`:

```
# Soothsayer Analytics
> Enterprise AI company founded in 2014. Designs, builds and runs AI in production.

## Main pages
- [About](https://soothsayeranalytics.com/about): Company, team and locations
- [Services](https://soothsayeranalytics.com/services): AI consulting and delivery services
- [Solutions](https://soothsayeranalytics.com/solutions): AuGENT and the other products
- [Industries](https://soothsayeranalytics.com/industries): Work by industry
- [Case studies](https://soothsayeranalytics.com/case-studies): Projects by industry
- [Contact](https://soothsayeranalytics.com/contact)
```

## 6. Off-site entity consistency

| Surface | Name match | State | Action |
|---|---|---|---|
| `soothsayeranalytics.com` | Match | Live old site, self-canonical, title "Data Science Consultants" | Serve the new site here; 301 `.ai` to it |
| [Clutch](https://clutch.co/profile/soothsayer-analytics) | Match | Unclaimed, no reviews | Claim, correct, ask two or three clients for reviews |
| [GoodFirms](https://www.goodfirms.co/company/soothsayer-analytics) | Match | No reviews, old tagline | Claim and update |
| [SoftwareSuggest](https://www.softwaresuggest.com/services/soothsayer-analytics) | Match | 10-49 employees, $100-149/hr | Update |
| [Krowdbase](https://www.krowdbase.com/service/soothsayer-analytics) | Match | 50-249 employees, $25-49/hr | Update or request removal |
| Owler | Match | 25-100 employees, from a 2014 article | Update |
| [YouTube](https://www.youtube.com/@SoothsayerAnalytics), [Facebook](https://www.facebook.com/SoothsayerAnalytics), [Instagram](https://www.instagram.com/soothsayeranalytics) | Handle matches | Links resolve; bios not inspected | Check each links to `.com` and says AI, not Data Science |
| [LinkedIn](https://www.linkedin.com/company/soothsayer-analytics/) | URL matches | Blocks automated checks | Check by hand |
| [X](https://x.com/RealDataScience) | No | Handle is `@RealDataScience`; `sameAs` still uses the `twitter.com` address | Client decision on renaming. If renamed, update `lib/schema.tsx` and `app/layout.tsx` |
| Wikipedia | n/a | No page found in these searches | No action |

Contradictions:

- **Headquarters.** The client has confirmed Detroit, and the site says Detroit. Directories, press and search summaries say Livonia, and the postal address on the site and in the schema is Livonia. Use "Headquartered in Detroit" in every profile and keep the Livonia street address as the address.
- **Team size.** About page: 120+ AI engineers. Directories: anywhere from 10 to 249 employees.
- **Positioning.** The client wants "AI". Third-party descriptions still lead with "data science".
- **Canonical domain.** Directories, press, search summaries and company email already use `.com`, which supports making it the main address.

## 7. Passage-level citability

Already good:

- About: "Putting AI into production since 2014", with client, solution and team counts.
- Case studies: background, challenge and solution in server-rendered text, not locked behind the download form.
- Service pages: FAQ sections with direct questions and answers.

Weak:

- The home page H1 is "Enterprise AI built to move from strategy to production." No sentence near the top says who the company is, where it is or since when.
- AuGENT's H1 is "Retrieve knowledge. Automate decisions. Execute with confidence." It names neither the product category nor what the product is.
- `/case-studies` and `/videos` have the H1s "Our Case Studies" and "Videos", with no subject.
- Case study openings rarely state the measured result.
- There is no explainer content for the problems the company ranks nowhere for. Verusen holds the MRO deduplication results with a series of articles on that one problem.

## 8. Server-side rendering

Passes. All 181 pages return their text in the initial HTML: median 768 words, minimum 249 (`/philanthropy`). Home has about 1,960, About 2,310, Manufacturing 1,740. Pages are prerendered and cached. Time to first byte for the home page was 1.2 to 1.3 seconds from the test machine; that is one location, not field data.

## 9. Top 5 changes, in order

| # | Change | Who | Effort |
|---|---|---|---|
| 1 | Put the new site on `soothsayeranalytics.com` and 301 `.ai` to it, following `DEPLOYMENT.md`. Then use Change of Address in Google Search Console from `.ai` to `.com` and submit the `.com` sitemap there and in Bing Webmaster Tools | Developer and whoever controls SiteGround | A few hours |
| 2 | Deploy the metadata fixes already made in this repository. They clear the "Data Science" titles and descriptions and all the duplicates found on live | Developer | One deploy |
| 3 | Claim and correct Clutch, GoodFirms and the other profiles: `.com` link, Detroit HQ, AI positioning, one team size. Collect client reviews | Client and marketing | A few hours, plus waiting on clients |
| 4 | Add a one-sentence company definition to the home page and a product definition to AuGENT (section 11) | Client approval, then developer | Under an hour after approval |
| 5 | Publish explainer articles on problems the case studies already solve, starting with MRO spare parts deduplication and raw material price prediction, each linking to its case study | Content, client approval | Ongoing |

## 10. Schema

Already live: `Organization` on all 181 pages, `WebSite`, `BreadcrumbList` on 153, `Article` on 57 case studies, `BlogPosting`, `NewsArticle`, `SoftwareApplication`, `FAQPage`, `Event`, `Person`, `VideoObject`.

Worth adding, in order of value:

1. **Named authors on blog posts**, as `Person` with a profile link, where the client can say who wrote them.
2. **`dateModified`** on articles and case studies, only when a page is really revised.
3. **`JobPosting`** on open roles. It serves Google's jobs results more than AI citations, and needs a real posting date for each job.
4. **`sameAs` additions**: the claimed Clutch and GoodFirms profiles, once they are claimed and correct.

## 11. Suggested copy changes (need client approval)

Copy on this site changes only on the client's instruction, so these are proposals. Every fact in them already appears on the site.

1. **Home, first paragraph under the hero:** "Soothsayer Analytics is an enterprise AI company, founded in 2014 and headquartered in Detroit. It designs, builds and runs AI in production for manufacturing, retail, insurance, energy and healthcare companies."
2. **AuGENT, line above or below the H1:** "AuGENT is Soothsayer's enterprise agentic AI platform: one governed, multi-tenant, multi-LLM foundation for agents, document automation and analytics, in your infrastructure."
3. **Each case study, first sentence:** client type, problem, method and result in one sentence, using only results cleared for publication.

## Not measured

- Actual answers from ChatGPT, Perplexity, Gemini or AI Overviews (needs a tracking tool).
- Search Console, analytics, backlinks, keyword volumes and Core Web Vitals.
- Whether Google or Bing have indexed the new site yet (Search Console will show this).
- The content of the company's social profiles.
