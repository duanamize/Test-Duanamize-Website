# Duanamize site: audit findings and refactor plan

Approved 21 Dec 2026. Phases 2 and 3 were completed on branch `refactor/phase-2` on 21 Dec 2026; see Outcome at the end. The findings below describe the code before that work.

## Baseline (measured 21 Dec 2026)

- Stack: Next.js 16.4.6 static export, React 19.3, Tailwind 4.3, TypeScript strict. 41 routes, about 3,400 lines of source.
- Build: passes. Type-check: 0 errors. Tests: none in JS. Python Playwright QA scripts exist in `site/scripts/qa`, and nothing runs them automatically.
- Lint: 2 errors (setState inside an effect in `Header.tsx:45` and `ConsentManager.tsx:41`) and 6 warnings (unused `Building2` and `handler`, 4 `<img>` warnings).
- `npm audit`: 0 vulnerabilities. Outdated: next 16.5.3, react 19.3.1, lucide-react, tailwind 4.3.5 (minor bumps only).
- Output: `out/` is 16 MB. Images are 6.5 MB; JS chunks total 808 KB raw, the largest 224 KB.
- Lighthouse, from `qa/qa_report.md` on 1 Dec: mobile 93-100 and desktop 100 for Performance. Accessibility, Best Practices and SEO are 100 everywhere.
- Hero pages have about 2.9 s mobile LCP. That report is stale: there are now 20 case studies instead of 6. A fresh run is the first step of Phase 2.

## Architecture from the graph

- 479 nodes, 16 communities, no import cycles.
- The most-connected nodes are shared primitives (`PageHero`, `CtaBand`, `ButtonLink`), which is healthy.
- Weak spots: "Page Routes & Content" has cohesion 0.06, and `case-studies/[slug]/page.tsx` is 342 lines with inline style maps and hard-coded hex colours.
- `lib/content.ts` is the single data bridge. It uses an `as unknown as CaseStudy[]` cast, so `content.json` is never validated.
- Proposed structure: keep the App Router layout. Move components into `components/layout`, `components/ui`, `components/sections` and `features/{contact,consent,case-studies}`. No new framework or state library.

## Findings: Critical

- Security headers depend on the host. `wrangler.jsonc` deploys to Cloudflare Workers, but CSP, HSTS and the other headers exist only in `deploy/response-headers-policy.json`, which is for CloudFront. The Cloudflare deploy serves no security headers and no 301 redirects.
- Fix: add `public/_headers` and `_redirects` generated from one source, or drop one host. See Decisions 1.

## Findings: High

- `NEXT_PUBLIC_CRM_WEBHOOK_URL` puts the CRM webhook URL in the public bundle, so anyone could post spam to the CRM. It is also missing from CSP `connect-src`, so it would be blocked anyway. Fix: send it through Web3Forms' own webhook or a small serverless function. (Decided instead: remove it; see Decisions 4.)
- The consent "Customise" panel opens with Analytics already ticked. A pre-ticked box is not valid GDPR or DPDP consent. Fix: default to off.
- The 2 lint errors fail the lint gate. Fix: derive the state, or reset it in the event handler instead of the effect.
- There are no automated tests and no CI, so nothing enforces build, lint and type-check on push. Fix: a GitHub Actions workflow, plus Playwright tests for the form, consent and navigation.

## Findings: Medium

- CSP allows `'unsafe-inline'` scripts. The theme script and JSON-LD need either hashes or moving to a static file. Next's inline RSC payload limits how far this can go, so the honest target is a hash-based policy where possible.
- CSP has leftovers: `fonts.googleapis.com` and `jsdelivr`, although fonts are self-hosted.
- 49 hard-coded hex colours in TSX bypass the `@theme` tokens. Move them to tokens.
- The real Web3Forms key is committed in `.env.example`. It is public by design, so this is low risk, but put a placeholder in the example.
- `content.json` has no schema validation. Add a build-time check so a bad edit fails the build instead of rendering an empty page.
- `sitemap.ts` sets `lastModified` to the build time on every page. Use real dates or omit the field.
- 3 pages score 93-95 on mobile because of hero LCP. Add `fetchpriority="high"` plus a preload, and check the hero image sizes.

## Findings: Low

- Unused imports. A stray `gif 1.gif` and a `package-lock.json` sit in the repository root.
- `package.json` has no `typecheck`, `format` or `test` script, and the project has no Prettier.
- README describes CloudFront only. Update it after Decisions 1.

## Phase 2 order (one concern per commit; build, lint and type-check after each)

1. Fresh baseline: Lighthouse mobile and desktop on 6 key pages, plus bundle and page weight.
2. Security: host headers and redirects, consent default, CRM webhook, CSP tightening.
3. Lint errors and dead code.
4. Performance: hero LCP and image sizes.
5. Accessibility re-check with axe. SEO: sitemap dates and JSON-LD review.
6. Restructure folders, split the case-study page, validate content.
7. Design tokens: replace the hex colours.
8. Prettier, scripts, CI, Playwright tests. These ran before step 6, so the restructure had tests behind it.
9. Approved feature upgrades, each run through `/feature-dev`.

## Feature upgrades (value / effort)

- Contact-form hardening: Turnstile spam protection and a server-side webhook. High value, small effort.
- Site search over services and case studies at build time. Medium value, medium effort.
- Insights/blog hub, already in the backlog. High value, large effort, and it needs content.
- Dark mode. Low value for a B2B consulting site, medium effort. Not recommended.
- PWA/offline and i18n. Low value now. Not recommended.

## Decisions (21 Dec 2026)

1. Production host: Cloudflare Workers. Security headers and redirects move to `public/_headers` and `public/_redirects`. The CloudFront files stay as a documented alternative.
2. Approved feature upgrades: contact-form hardening and site search.
3. Dependency versions stay as they are; no bumps.
4. The client-side CRM webhook is removed, not moved.
5. The contact form stays on the Web3Forms free plan, which accepts browser submissions only. Turnstile (managed widget; if it fails to load, block the send and show the email and phone fallback) waits until the upgrade to Web3Forms Pro, which can verify it server-side.
6. Site search covers every page except the legal pages: a header button and Ctrl/Cmd+K open a native dialog, the index is built into `/search-index.json` at build time, and the matcher is our own (no library).

## Outcome (21 Dec 2026)

Lighthouse, 7 pages, mobile and desktop, local static server. Scores are Performance/Accessibility/Best Practices/SEO.

| Measure                      | Before                   | After                                                |
| ---------------------------- | ------------------------ | ---------------------------------------------------- |
| Performance                  | 99-100                   | 99-100 (one 94 on home mobile; re-runs 99, 100, 100) |
| Accessibility                | 99-100                   | 100                                                  |
| Best Practices               | 96 (prefetch 404 errors) | 100                                                  |
| SEO                          | 100                      | 100                                                  |
| LCP, mobile                  | 0.75-1.72 s              | 0.75-1.43 s                                          |
| CLS                          | 0.000                    | 0.000                                                |
| Page weight                  | 4.1-4.2 MB (hero GIF)    | 0.38-0.58 MB                                         |
| Lint                         | 2 errors, 6 warnings     | 0, 0                                                 |
| Type errors                  | 0                        | 0                                                    |
| npm audit                    | 0                        | 0                                                    |
| Tests                        | none                     | 20 unit, 29 end-to-end, in CI                        |
| `out/` size                  | 16 MB                    | 14 MB                                                |
| Graph (nodes, import cycles) | 479, 0                   | 609, 0; case-study page degree 34 to 28              |

Not done, on purpose or for later:

- `'unsafe-inline'` stays in `script-src`: the static export inlines its RSC payload scripts.
- `content.json` is type-checked at build time, not validated at run time.
- The root `content/content.json` and `scripts/build_site_content.py` regenerate `site/content/content.json` and would overwrite hand edits there.
- The Web3Forms key is still committed in `site/.env.production` (public by design).
- GA consent is not covered by an end-to-end test, because the build has no GA ID.
