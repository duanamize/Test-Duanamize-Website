# duanamize.org website

Static marketing site for Duanamize Global Services Private Limited. Next.js 16 (App Router) with static export, Tailwind CSS 4 and TypeScript, served by Cloudflare Workers static assets. All page text lives in `content/content.json`.

## Requirements

- Node.js 22.18 or newer (24 LTS recommended; the unit tests use Node's built-in TypeScript support), npm 10 or newer
- For deployment: a Cloudflare account with the `duanamize.org` zone (wrangler is run with `npx`)

## Set up and run locally

From the repository root in PowerShell, enter the `site` directory first. The `package.json` and `.env.example` files are inside that directory.

```powershell
Set-Location .\site
npm install
Copy-Item .env.example .env.local
# Add your Web3Forms key to .env.local (see below).
npm run dev
```

Open http://localhost:3000. Do not enter the README headings or requirement descriptions as PowerShell commands.

## Environment settings (`.env.local`)

| Setting                     | Required | What it does                                                                                                                                                                                                      |
| --------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Yes      | Web3Forms access key. Enquiries from the contact form are emailed to the mailbox registered with this key. It is a public client key by design.                                                                   |
| `NEXT_PUBLIC_GA4_ID`        | No       | Google Analytics 4 measurement ID (`G-...`). Loads only after the visitor accepts analytics cookies. Sends `generate_lead`, `email_click`, `phone_click`, `booking_click`, `whatsapp_click` and CTA click events. |
| `NEXT_PUBLIC_SHOW_GAPS`     | No       | `true` shows `[CONTENT NEEDED]` markers. Use for preview builds only.                                                                                                                                             |

## Editing content

1. Open `content/content.json`.
2. Change the text you want. Keep the keys (the words before the colons) as they are.
3. Rebuild (`npm run build`) and deploy.

Where things live:

| Section of the site                                          | Key in content.json                                                                              |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Company details, phone, email, booking link, WhatsApp switch | `site`                                                                                           |
| Home page                                                    | `home`                                                                                           |
| The three service pages                                      | `services` (one entry per service; `slug` is the URL)                                            |
| Services hub heading and programmes table                    | `servicesHub`                                                                                    |
| Approach page                                                | `approach`                                                                                       |
| Engagement models and pricing                                | `engagement`                                                                                     |
| Success stories and case-study pages                         | `caseStudies` (`published: false` keeps a draft off the site; `roi` stays `null` until approved) |
| Industries page                                              | `industries`                                                                                     |
| About page and leadership                                    | `about`                                                                                          |
| Contact page and form wording                                | `contact`                                                                                        |
| Privacy policy and terms                                     | `legal`                                                                                          |

Common edits:

- Booking link: set `site.booking.url` to your booking page URL (for example Cal.com or Calendly). The "Book Meeting" card then opens it.
- WhatsApp: set `site.whatsapp.enabled` to `true` once +91 99447 19972 is confirmed as a WhatsApp Business number.
- Registered office and CIN: replace `site.registeredOffice`.
- Social links: add entries to `site.social`.
- Images: put new images in `public/images/` and run `python3 scripts/make_images.py` (see below), or replace the existing file with one of the same name and size.

## Images

Responsive WebP versions (480 to 1920 px) and a JPEG fallback are generated for every photo. The list is in `content/images.json`. To add a photo, create `public/images/<name>-<width>.webp` for each width and `public/images/<name>.jpg`, then add an entry to `content/images.json`.

## Scripts

Run these from `site/`.

| Command             | What it does                                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`       | Development server on http://localhost:3000                                                                                             |
| `npm run build`     | Static site in `out/`. Also runs `postbuild` (`scripts/fix-export-prefetch.mjs`), so always build through npm.                          |
| `npm run lint`      | ESLint (must report no errors and no warnings)                                                                                          |
| `npm run typecheck` | TypeScript, including a type check of `content/content.json` against the content types                                                  |
| `npm run test:unit` | `node --test`: search matcher, Cloudflare Worker redirects, `_redirects` rules                                                          |
| `npm run test:e2e`  | Playwright against `out/` served on port 4173. Run `npm run build` first; install browsers once with `npx playwright install chromium`. |
| `npm run format`    | Prettier (`format:check` only reports)                                                                                                  |
| `npx serve out`     | Preview the production build                                                                                                            |

GitHub Actions (`.github/workflows/ci.yml`) runs format check, lint, typecheck, unit tests, build and e2e tests on every push and pull request. Keep them all green.

## Deploy to Cloudflare Workers (production)

`wrangler.jsonc` deploys `out/` as Workers static assets. `public/_headers` (security headers, CSP, caching) and `public/_redirects` (retired pages) are copied into `out/` by the build. A small Worker, `deploy/worker.js`, runs only for the old query-string URLs (`/services?service=...`, `/case-study-details?caseStudy=...`), which `_redirects` cannot match.

Every release, from `site/`:

```powershell
npm ci
npm run build
npx wrangler deploy
```

If you deploy with Cloudflare Workers Builds instead, set the build command to `npm run build` (not `next build`, which skips the postbuild step), the root directory to `site`, and the deploy command to `npx wrangler deploy`. Add the environment settings above as build variables.

Rules that keep the deploy safe:

- Never add a real page to `run_worker_first` in `wrangler.jsonc`. `_headers` does not apply to Worker responses, so that page would lose its CSP and HSTS. A unit test enforces this.
- After changing `_headers`, check a page with `curl -sI https://duanamize.org/about/`.
- The CSP keeps `'unsafe-inline'` in `script-src`, because the static export inlines its page data scripts.
- HSTS is sent with `includeSubDomains; preload`. Every subdomain of `duanamize.org` must serve HTTPS before you submit the domain to the preload list.
- In Web3Forms, allow the domain `duanamize.org` for the access key.

After going live, submit `https://duanamize.org/sitemap.xml` in Google Search Console.

## Alternative: AWS S3 + CloudFront

`deploy/` also holds a CloudFront setup. Keep it in step with the Cloudflare files if you might switch: `deploy/cloudfront-function.js` mirrors `_redirects` and `worker.js` (a unit test checks this), and `deploy/response-headers-policy.json` mirrors `_headers`.

1. Create a private S3 bucket with Block Public Access on, and a CloudFront distribution with Origin Access Control, HTTPS redirect, compression, the `duanamize.org` and `www` aliases (ACM certificate in us-east-1) and default root object `index.html`.
2. Attach `deploy/cloudfront-function.js` (runtime cloudfront-js-2.0) as a viewer-request function. It serves clean URLs and the redirects.
3. Create and attach the headers policy: `aws cloudfront create-response-headers-policy --cli-input-json file://deploy/response-headers-policy.json`.
4. Map 403 and 404 errors to `/404.html` with response code 404, and point DNS at the distribution.
5. Release with `BUCKET=duanamize-org-site DISTRIBUTION_ID=E123ABC ./deploy/deploy.sh`.

## Project layout

```
content/content.json            all page text (type-checked by npm run typecheck)
content/images.json             responsive image list
src/app/                        one folder per page (Next.js App Router), plus sitemap, robots and search-index.json
src/components/layout/          header, footer, scroll buttons, scroll-reveal motion
src/components/ui/              buttons, tags, tabs, carousel, icons, <Picture>
src/components/sections/        page sections and cards shared between pages
src/features/consent/           cookie banner, consent storage, analytics loader
src/features/contact/           enquiry form (Web3Forms) and contact routes
src/features/case-studies/      case-study filter and story tab panels
src/features/search/            site search: index builder, matcher, dialog
src/lib/content.ts              typed access to content.json
public/_headers, _redirects     Cloudflare security headers and redirects
public/images/                  logo, photos, hero video, share image
deploy/worker.js                Cloudflare Worker for old query-string URLs
deploy/ (other files)           CloudFront alternative
scripts/                        build helpers (prefetch fix, image generation)
tests/e2e/                      Playwright tests
wrangler.jsonc                  Cloudflare Workers config
```

## Conventions

- Text belongs in `content/content.json`, not in components.
- Colours come from the design tokens in `src/app/globals.css` (`@theme`). Do not add hex values in class names.
- Feature code lives in `src/features/<feature>/`; shared building blocks in `src/components/`. Import with the `@/` alias.
- Every interactive element must work with the keyboard and expose its state with ARIA. Add or update a Playwright test when behaviour changes.
- This Next.js version differs from older ones: read `node_modules/next/dist/docs/` before using a Next.js API (see `AGENTS.md`).
