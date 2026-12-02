# Implementation plan (C4 and C5)

## C4. Tech stack

Next.js (App Router) with static export, Tailwind CSS driven by `design_tokens_final.json`, TypeScript, and all page text read from `content.json` at build time. Deployed as static files to S3 behind CloudFront.

1. Static export gives plain HTML with no server to patch, which is the fastest and cheapest path to 90+ Lighthouse on S3 and CloudFront.
2. Next.js gives clean per-page URLs, metadata, sitemap and redirects that the current single-page app cannot, which fixes the shared-title and query-string SEO problems.
3. Tailwind with tokens keeps the design system in one file, and content.json lets you edit text without touching code.

Supporting choices: Lucide icons (ISC licence); Montserrat and Inter self-hosted (OFL); Web3Forms kept for the form at launch (already in use, free tier, no server needed); CloudFront Function for security headers and the 301 redirects; Playwright plus Lighthouse CI for QA.

## C5. Build plan

### Pages (13 routes, 23 generated pages)

Home; Services index; 6 service pages; Approach; Engagement models; Case studies index; 6 case-study pages (held behind a flag until verified); Industries; About; Contact; Privacy Policy; Terms of Service; 404. Insights hub only if you approve it and supply articles.

### Components (from the reference inventory, `analysis/reference_components.md`)

Header with mega menu and mobile drill-down; footer; cookie consent; hero (centred and split); stat band with source notes; pill tab switcher; capability explorer; card grid; coloured feature band; process stepper; comparison table; testimonial and case-study carousel (manual only, pause, keyboard); filterable card grid; team card with expandable bio; contact route cards; lead form with validation, honeypot and consent; office block; closing CTA band; breadcrumb (service and case-study pages); `[CONTENT NEEDED]` placeholder block (visible in preview builds only).

### Features at launch

Lead form to Web3Forms (existing key moved to an environment variable); tawk.to chat after consent; GA4 with conversion events after consent (needs your GA4 property); click-to-call and mailto routes; 301 redirects from all old URLs; sitemap.xml, robots.txt, canonical URLs, Open Graph, schema.org Organization, Service and BreadcrumbList.

### Build order

1. Project scaffold, tokens, fonts, layout shell, header, footer, consent.
2. Content loader and typed content.json schema; `[CONTENT NEEDED]` handling.
3. Shared components, each with a test page at all breakpoints.
4. Home.
5. Services index and the six service pages.
6. Approach, Engagement models, Industries.
7. About and Contact (form wired and tested end to end).
8. Case studies (behind a verification flag).
9. Legal pages, 404, redirects, SEO files.
10. Phase E QA at all listed widths and devices, Lighthouse, accessibility, fixes until critical and high issues are closed.
11. Phase F must-have items, then deployment package and README.

### What I need from you before building

1. Approval of this mapping, sitemap and tone samples (`docs/mapping.md`).
2. Decisions on the claims in `docs/content_gaps.md` Part 1 (or tell me to launch with only unquestioned content and leave the rest out).
3. Whether public pricing stays.
4. The logo vector file, or approval to trace one.
5. Anything from Part 2 you already have (photos, booking link, social URLs, registered office).

Items 2 to 5 can follow later; with your approval of item 1, I can build everything else and leave clearly flagged gaps.

### Notes on the brief

- Section 10 asks for up to 8 sub-agents across models. Phases A to C ran in one session on Opus 5.5 because each step fed the next and all of them shared one browser setup; parallel agents would have re-crawled the same pages. The log is in `docs/model_log.md`. For the build, component work can run in parallel agents as the brief suggests.
- This workspace lasts for this conversation only. Before the build starts, the project should live in a GitHub repository so nothing is lost. That needs a repo you create or approve.
- AWS deployment needs your AWS account; I will prepare the deployment steps and configuration and you (or I, with access you grant) run them. Nothing will be published live without your go-ahead.
