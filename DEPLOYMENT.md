# Deploying to SiteGround

The site runs on SiteGround as a **Node.js project**, built from this GitHub repository. It needs a
running Node server (lead form API, redirects, image resizing), so uploading files to `public_html`
will not work.

SiteGround menu names below come from SiteGround's published help pages (read December 2026).
They have not been tried against this account, so some labels may differ.

## How a release works

    pull request or push to main  ->  GitHub "Verify" job (checks only)
    manual run on main            ->  "Verify"  ->  production branch  ->  SiteGround builds it

| Branch | Purpose |
|---|---|
| `main` | Where work is merged. Never deployed directly. |
| `production` | What is live. The CI workflow merges `main` into it, only after every check passes. It also holds the live backend's D1 code from `d1-production`. **Do not commit to it.** |
| `d1-production` | The live Cloudflare backend (D1). Change and deploy the worker from here. |

**Verify** runs: install, type check, route check, production build, start the site, request every old
address, test the lead form endpoint (nothing is sent), and check that stored image paths exist.

A green "Release to production" means GitHub updated the branch. It does **not** mean SiteGround's
build succeeded: check the build log in SiteGround.

## One-time setup

### 1. GitHub

1. Push these files to `main`. Then **Actions > CI and deploy > Run workflow** (branch `main`).
   Its second job creates the `production` branch.
2. If that job fails with a permission error, check **Settings > Actions > General > Workflow permissions**.
3. Recommended, under **Settings > Rules > Rulesets**:
   - `main`: require a pull request and the **Verify** status check.
   - `production`: block force pushes and deletion. Do not require pull requests here, or the release job cannot push.

### 2. SiteGround

Node.js projects are described as available on StartUp (1 project), GrowBig (5), GoGeek (10) and
Cloud. SiteGround's pages have not all agreed on this, so confirm your plan shows **Node.js Projects**.

1. **Client Area > Websites > Node.js Projects > New Project > Import Git repository**.
2. Authorise the SiteGround GitHub App. Give it access to this repository only.
   (SiteGround says one GitHub account can be linked to only one SiteGround Client Area.)
3. Choose the repository and continue. The project gets a temporary domain.
4. Open the project's **Site Tools > Node.js > Deployment Options** and set:

| Setting | Value |
|---|---|
| Branch | `production` (important: if left on `main`, untested commits go live) |
| Framework preset | Next.js |
| Node version | 22 |
| Package manager | npm |
| Build command | `npm run build` |
| Start command, if asked | `npm run start` (it reads the `PORT` variable) |

5. Add the environment variables, then deploy again so the build picks them up.

| Variable | Needed | Value |
|---|---|---|
| `FORMSPREE_ENDPOINT` | Until the worker is live | `https://formspree.io/f/<your id>` |
| `LEADS_API_URL` | With the worker | `https://soothsayer-leads.<account>.workers.dev` |
| `LEADS_API_SECRET` | With the worker | Same secret as the worker's `LEADS_API_SECRET` |
| `ADMIN_PASSWORD` | For `/admin/registrations` | Long random password, at least 12 characters. Needs the worker |
| `NEXT_PUBLIC_GTM_ID` | Optional | Google Tag Manager id |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics id |
| `BUILD_CPUS` | Only if needed | `1` (see Troubleshooting) |

Keep a copy of these values in a password manager. They are not in git or in the GitHub backup.

6. Check that auto-deploy is on and that a new push to `production` starts a build. The branch is
   pushed by GitHub Actions, so confirm this once with a small change.

### 3. Test on the temporary domain

- [ ] Home page, `/services`, `/webinars`, a case study, `/solutions/augent`
- [ ] Images appear and videos play
- [ ] `/about`, `/contact`, `/careers`, `/industries` and `/case-studies` load
- [ ] `/about-us` goes to `/about`, and `/strategy-blueprint` goes to `/services/ai-strategy-roadmap`
- [ ] Submit one lead form and confirm it arrives in Formspree
- [ ] `/sitemap.xml` and `/robots.txt` load

Page addresses in the sitemap, canonical tags and link previews are fixed to
`https://soothsayeranalytics.ai` (the address is set once, in `lib/site.ts`), so link previews are only correct after the domain is connected.

## Moving the site to soothsayeranalytics.com

The code has `https://soothsayeranalytics.com` as the main address. Do these in order; the section
after this one describes the earlier `.ai` launch.

1. In SiteGround, add `soothsayeranalytics.com` and `www.soothsayeranalytics.com` to the Node.js project
   that serves `.ai`. Ask support if the screen only offers to replace the primary domain: `.ai` must
   stay attached.
2. Back up the old `.com` site's files. Screenshot every DNS record of `.com` (its DNS is at SiteGround).
3. Release this code, **without** `REDIRECT_AI_TO_COM` set. `.ai` keeps working as it does now.
4. In the `.com` DNS zone, change only the `@` A record from `132.148.130.26` to the project's IP
   (`www` is a CNAME to `@` and follows it). Do not touch MX, SPF, DKIM or other records: email is on Microsoft 365.
5. Install the SSL certificate for both `.com` names. Check that `https://soothsayeranalytics.com` shows
   the new site, `https://www.soothsayeranalytics.com` goes to it, and a test lead form arrives. If Turnstile
   is in use, add `soothsayeranalytics.com` to the widget's hostnames in Cloudflare first.
6. Only then add the environment variable `REDIRECT_AI_TO_COM=1` and redeploy. `.ai` now 308s to `.com`.
7. In Google Search Console use Change of Address from `.ai` to `.com`, and submit
   `https://soothsayeranalytics.com/sitemap.xml` there and in Bing Webmaster Tools.
8. Deploy the worker from `d1-production` with `ASSET_ORIGIN = "https://soothsayeranalytics.com"` and the
   `.com` sign-off in its emails.

To go back before step 6: put the `@` A record back to `132.148.130.26`.

## Connecting the domain

Current public DNS (checked 1 December 2026):

| Record | Value |
|---|---|
| Nameservers for `soothsayeranalytics.ai` | `ns13` / `ns14.domaincontrol.com` (GoDaddy) |
| `@` A | `198.202.211.1` (current site) |
| `www` CNAME | `cdn.webflow.com` |
| MX and TXT on the main domain | none found |

**Before you start:** finish the tests above, move the videos off Webflow (see the last section), and
keep the Webflow site published until the new one is confirmed. Take a screenshot of every DNS record
in GoDaddy. That is your way back. Only records at the main domain were checked, not every subdomain.

### 1. Add the domain to the project

**Client Area > Websites > Node.js Projects > the project's Actions menu > Change Primary Domain >
Existing Domain**. Enter `www.soothsayeranalytics.ai` if it is accepted. If SiteGround only takes the
bare domain, enter `soothsayeranalytics.ai` and ask support to confirm that `www` is served too.
The success screen shows SiteGround's nameservers.

### 2. Point DNS: choose one method

**A. Keep DNS at GoDaddy (recommended).** Only the website moves, and every other record stays as it is.
SiteGround documents this method for websites in general, not specifically for Node.js projects, so
ask support to confirm it and to give you the project's IP address.

1. Find the IP address in SiteGround (Site Tools, site information).
2. In GoDaddy: **My Products > the domain > DNS**.
3. Edit the `@` **A** record: replace `198.202.211.1` with the SiteGround IP. Remove any other `@` A or AAAA records.
4. Edit `www`: change the CNAME from `cdn.webflow.com` to `soothsayeranalytics.ai`.
5. Leave every other record alone.

**B. Move nameservers to SiteGround.** This is the method SiteGround's Node.js screen shows.
SiteGround then manages **all** DNS, so first recreate every other GoDaddy record (subdomains,
verification and email records) in SiteGround's DNS Zone Editor. In GoDaddy, change the nameservers to
the ones SiteGround shows (its general guide lists `ns1.siteground.net` and `ns2.siteground.net`).

Changes often show within an hour, but SiteGround says to allow up to 72 hours.

### 3. HTTPS

1. After DNS points to SiteGround, open **Site Tools > Security > SSL Manager**. Wait for **Active**,
   or choose Let's Encrypt and install it. Make sure it covers both `www` and the bare domain.
2. Turn on **Security > HTTPS Enforce**.

The app itself redirects `www.soothsayeranalytics.ai`, `soothsayeranalytics.com` and `www.soothsayeranalytics.com`
to `https://soothsayeranalytics.ai` (301, path kept; see `REDIRECTED_HOSTS` in `lib/site.ts`). For that to happen
the `.com` domain must also be added to the same project and its DNS (`@` and `www`) pointed at the same host.
Email on `.com` is not affected: leave its MX, SPF, DKIM and DMARC records as they are.

### 4. Check

    nslookup soothsayeranalytics.ai
    nslookup www.soothsayeranalytics.ai
    curl -I http://soothsayeranalytics.ai
    curl -I https://www.soothsayeranalytics.ai
    curl -I https://soothsayeranalytics.com/about    # expect 301 to https://soothsayeranalytics.ai/about

Both names should show SiteGround, the first `curl` should redirect, and the second should answer 200.
Then repeat the test list, and submit the sitemap in Google Search Console.

**To go back:** restore the two GoDaddy records from your screenshot (method A), or restore the
`domaincontrol.com` nameservers (method B).

## Releasing and rolling back

Merge to `main`, then release by hand: **Actions > CI and deploy > Run workflow**, branch `main`.
From a terminal: `gh workflow run ci.yml --ref main`.

To undo a bad release, revert it on `main`, so the fix passes the same checks:

    git revert <bad commit>
    git push origin main
    gh workflow run ci.yml --ref main

Before each release the workflow tags what was live as `release-before-<date>-<run>`, so
`git diff release-before-... production` shows what a release changed. SiteGround's pages do not
describe a one-click rollback for Node.js projects.

## Backups

**GitHub (`.github/workflows/backup.yml`)** runs every Monday at 02:00 India time, and on demand from
**Actions > Backup > Run workflow**. It saves all branches, tags and history as one tested file.

- Download it from the run's **Artifacts** section. It is deleted after **90 days**, so keep a
  monthly copy somewhere outside GitHub.
- GitHub can switch off scheduled workflows in a public repository after 60 days without activity.
- This repository is **public**, so anyone signed in to GitHub may be able to download these artifacts.

To restore:

    sha256sum -c repo-backup-<date>.bundle.sha256
    git clone --mirror repo-backup-<date>.bundle restored.git
    git -C restored.git push <new empty repository URL> "refs/heads/*:refs/heads/*" "refs/tags/*:refs/tags/*"

**Not in the GitHub backup:** environment variables, the videos, Formspree submissions, DNS records,
and anything on SiteGround. SiteGround advertises daily backups; confirm they cover your Node.js project.

## Troubleshooting

| Problem | What to try |
|---|---|
| Turbopack error: `binding to a port`, `Operation not permitted` | SiteGround's build does not allow Turbopack to open a local port while it processes the CSS. The build script is therefore `next build --webpack`. Keep that flag, and keep SiteGround's build command as `npm run build`, not `next build`. |
| Build stops with a process, thread or `EAGAIN` error | Add `BUILD_CPUS=1` and redeploy. A comment on SiteGround's blog reports a process limit stopping Next.js builds. If it still fails, ask support to read the build log. |
| Build cannot find `typescript` or `tailwindcss` | Development dependencies were skipped. Set the install to include them (`npm ci --include=dev`) or ask support. |
| Lead form reports that delivery failed | `FORMSPREE_ENDPOINT` is missing or wrong. Check **Site Tools > Statistics > Error Log** for lines starting `[lead]`. |
| A change on `main` is not live | Releases are manual: run the workflow. Then check the run and **Site Tools > Node.js > Logs**. |
| Analytics missing | The `NEXT_PUBLIC_` values are read during the build, so redeploy after setting them. |

## Before cancelling Webflow, Wix or the old server

The images are in this repository, but the **videos still load from Webflow, Wix and
`soothsayeranalytics.com`**. Upload them to Cloudflare and switch the links first
Upload them keyed by their old path and set `NEXT_PUBLIC_VIDEO_BASE_URL` to the new address
(`lib/video.ts`).
