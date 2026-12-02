# QA report: Duanamize website rebuild

Build tested: static export of `site/` (Next.js 16.4.6), served locally with compression, 1 Dec 2026. Every figure below comes from the test runs saved in `qa/runs/` and `qa/lighthouse/`.

## Summary

- 21 URLs tested (20 sitemap pages plus the 404 page) in Chromium (Chrome and Edge engine), Firefox and WebKit (Safari engine).
- Responsive sweep at 320, 375, 414, 640, 768, 1024, 1280, 1440, 1920 and 2560 px on every page in all three engines: 0 horizontal overflow, 0 touch targets under 24 px (all primary controls are 44 to 48 px).
- Device emulation on 10 profiles (iPhone SE, iPhone 15 Pro Max portrait and landscape, Galaxy S24 portrait and landscape, iPad gen 11 portrait and landscape, iPad Pro 11, 13-inch laptop, 27-inch monitor): 0 layout breaks, 0 broken images, fonts loaded on all.
- Accessibility (axe-core, WCAG 2.0/2.1/2.2 A and AA plus best practice): 0 violations on all pages in all three engines. Lighthouse accessibility 100 on every page.
- Functional tests: 18/18 Chromium, 18/18 Firefox, 18/18 WebKit.
- Lighthouse (40 runs): Performance 93 to 100 on mobile and 100 to 100 on desktop; Accessibility, Best Practices and SEO 100 on every run.
- Console: 0 errors and 0 warnings on all live pages. The 404 page logs the expected "404 Not Found" for itself.
- Internal links: all 20 resolve with HTTP 200; all in-page anchors exist.
- Content Security Policy from `deploy/response-headers-policy.json` applied in-browser with chat consent on: 0 violations.

## Lighthouse: before (current duanamize.org) and after (rebuild)

| Run | Site | Performance | Accessibility | Best practices | SEO | LCP | Page weight |
|---|---|---:|---:|---:|---:|---:|---:|
| Mobile | duanamize.org home today | 68 | 90 | 96 | 100 | 4.6 s | 764 KB |
| Mobile | Rebuild home | 100 | 100 | 100 | 100 | 0.9 s | 359 KB |
| Mobile | Rebuild, lowest page | 93 | 100 | 100 | 100 | | |
| Desktop | duanamize.org home today | 85 | 90 | 96 | 100 | 1.7 s | 768 KB |
| Desktop | Rebuild home | 100 | 100 | 100 | 100 | 0.6 s | 378 KB |
| Desktop | Rebuild, lowest page | 100 | 100 | 100 | 100 | | |

The before figures are the 1 Dec 2026 baseline in `qa/baseline/`. Lab scores from a cloud machine; field scores on the live CDN will differ.

### Every page

| Page | Mobile P / A / BP / SEO | Mobile LCP | Desktop P / A / BP / SEO | Weight (mobile) |
|---|---|---:|---|---:|
| /about/ | 95 / 100 / 100 / 100 | 2.9 s | 100 / 100 / 100 / 100 | 350 KB |
| /approach/ | 98 / 100 / 100 / 100 | 0.8 s | 100 / 100 / 100 / 100 | 293 KB |
| /case-studies/ | 95 / 100 / 100 / 100 | 2.9 s | 100 / 100 / 100 / 100 | 332 KB |
| /case-studies/edtech-learning-transformation/ | 99 / 100 / 100 / 100 | 0.9 s | 100 / 100 / 100 / 100 | 322 KB |
| /case-studies/gaming-platform-optimization/ | 96 / 100 / 100 / 100 | 0.9 s | 100 / 100 / 100 / 100 | 323 KB |
| /case-studies/healthcare-ai-transformation/ | 95 / 100 / 100 / 100 | 2.9 s | 100 / 100 / 100 / 100 | 345 KB |
| /case-studies/smart-manufacturing-revolution/ | 100 / 100 / 100 / 100 | 0.9 s | 100 / 100 / 100 / 100 | 322 KB |
| /case-studies/supply-chain-intelligence-platform/ | 99 / 100 / 100 / 100 | 0.9 s | 100 / 100 / 100 / 100 | 322 KB |
| /contact/ | 100 / 100 / 100 / 100 | 0.8 s | 100 / 100 / 100 / 100 | 297 KB |
| /engagement-models/ | 99 / 100 / 100 / 100 | 0.8 s | 100 / 100 / 100 / 100 | 294 KB |
| / | 100 / 100 / 100 / 100 | 0.9 s | 100 / 100 / 100 / 100 | 359 KB |
| /industries/ | 100 / 100 / 100 / 100 | 0.8 s | 100 / 100 / 100 / 100 | 304 KB |
| /privacy-policy/ | 100 / 100 / 100 / 100 | 0.8 s | 100 / 100 / 100 / 100 | 292 KB |
| /services/ai-machine-learning/ | 95 / 100 / 100 / 100 | 3.0 s | 100 / 100 / 100 / 100 | 374 KB |
| /services/data-engineering/ | 95 / 100 / 100 / 100 | 2.8 s | 100 / 100 / 100 / 100 | 356 KB |
| /services/ | 100 / 100 / 100 / 100 | 0.8 s | 100 / 100 / 100 / 100 | 310 KB |
| /services/industry-4-0/ | 93 / 100 / 100 / 100 | 2.9 s | 100 / 100 / 100 / 100 | 364 KB |
| /services/lean-six-sigma/ | 94 / 100 / 100 / 100 | 2.8 s | 100 / 100 / 100 / 100 | 345 KB |
| /services/technology-consulting/ | 95 / 100 / 100 / 100 | 2.8 s | 100 / 100 / 100 / 100 | 363 KB |
| /terms-of-service/ | 99 / 100 / 100 / 100 | 0.8 s | 100 / 100 / 100 / 100 | 293 KB |

Pages with a large hero photo score 93 to 95 on mobile (LCP about 2.8 to 3.0 s on simulated slow 4G). All are above the 90 target.

## Issue log

| # | Issue | Severity | Found by | Fix applied | Retest |
|---:|---|---|---|---|---|
| 1 | Approach page: "Our Core Methodologies" heading overwrote the title of phase 4 and the methodologies list was empty | High | TypeScript check during build | Parser now detects the methodologies heading before phase headings | Pass: 4 phase titles and 3 methodologies render |
| 2 | Case-study card summaries (challenge, solution) were overwritten by the detail-page objects with the same key | High | Content spot check | Renamed to summaryChallenge and summarySolution | Pass: cards show summaries; blockchain text also removed from EdTech card |
| 3 | Legal pages lost parent headings such as "Payment Terms" and "Information We Collect" | Medium | Content spot check | Heading levels kept; empty parent headings retained | Pass: full heading tree on both legal pages |
| 4 | EdTech solution sentence read awkwardly after removing blockchain credentials | Low | Change log review | Rewrote as "personalized learning paths and adaptive content delivery" | Pass |
| 5 | Logo link accessible name did not contain its visible text (axe label-content-name-mismatch, serious) on 21 pages | High | axe-core sweep | Removed aria-label; visible text is the name, with screen-reader text on phones where the wordmark is hidden | Pass: 0 axe violations |
| 6 | Heading level skipped from h1 to h3 on /services/ and the five case-study pages | Medium | axe-core and heading audit | Service cards use h2 on the index; case-study tab area gets a section h2 | Pass |
| 7 | No Open Graph image on 15 pages (page metadata replaced the site default) | Medium | SEO audit | Share image added to every page; service pages use their own hero | Pass: og:image on all 20 pages |
| 8 | Titles over 65 characters and descriptions over 160 on 9 pages | Low | SEO audit | Shorter titles; descriptions clipped at a word boundary | Pass |
| 9 | Carousel live counter announced intermediate values while scrolling (e.g. "3 / 5" on the way to "5 / 5") | Medium | Functional test | Scroll events ignored during button-driven scrolls | Pass in Chromium, Firefox, WebKit |
| 10 | Deep links (/contact/#enquiry, engagement model anchors) landed 200 px down because scroll margin and scroll padding stacked | Low | Functional test | Removed the extra scroll margin; header offset handled once | Pass: target sits just below the sticky header |
| 11 | Home and 404 share the same meta description | Info | SEO audit | Accepted: 404 page is noindex | n/a |

All critical and high issues are closed. No open defects.

## Functional tests

| Test | Chromium | Firefox | WebKit |
|---|---|---|---|
| Cookie consent: shows on first visit, saves choices, reopens from footer | pass | pass | pass |
| No third-party requests before consent | pass | pass | pass |
| Desktop mega menu opens, navigates, closes with Escape | pass | pass | pass |
| Skip link is first tab stop, visible on focus, jumps to main | pass | pass | pass |
| Mobile menu: open, drill into Services, navigate, Escape returns focus | pass | pass | pass |
| Pill tabs: arrow/Home/End keys switch panels (ARIA tabs) | pass | pass | pass |
| Case study: all six tabs open | pass | pass | pass |
| Carousel: next/previous wrap and counter updates | pass | pass | pass |
| Case study filters: industry, service, empty state, clear | pass | pass | pass |
| Form: validation errors shown, first field focused, nothing sent | pass | pass | pass |
| Form: valid submission posts correct payload and shows success | pass | pass | pass |
| Form: server error shows fallback email and phone | pass | pass | pass |
| Form: honeypot silently drops bot submissions | pass | pass | pass |
| Deep links scroll target below sticky header | pass | pass | pass |
| 404 page returns 404 and offers recovery links | pass | pass | pass |
| 200% zoom (640px viewport): no horizontal scrolling | pass | pass | pass |
| Reduced-motion preference disables transitions | pass | pass | pass |
| Phone landscape (844x390): layout fits, menu available | pass | pass | pass |

The contact form was tested against a mocked Web3Forms endpoint, so no real enquiries were sent.

## Device emulation

| Device | Engine | Viewport (CSS px) | Navigation | Issues |
|---|---|---|---|---|
| iPhone SE | webkit | 375 x 667 | mobile menu | None |
| iPhone 15 Pro Max | webkit | 430 x 739 | mobile menu | None |
| iPhone 15 Pro Max landscape | webkit | 814 x 380 | mobile menu | None |
| Galaxy S24 | chromium | 360 x 780 | mobile menu | None |
| Galaxy S24 landscape | chromium | 780 x 360 | mobile menu | None |
| iPad (gen 11) | webkit | 656 x 944 | mobile menu | None |
| iPad (gen 11) landscape | webkit | 944 x 656 | mobile menu | None |
| iPad Pro 11 | webkit | 834 x 1194 | mobile menu | None |
| 13-inch laptop 1280x800 | chromium | 1280 x 800 | desktop menu | None |
| 27-inch monitor 2560x1440 | chromium | 2560 x 1440 | desktop menu | None |

The only elements reported as "clipped" were visually hidden screen-reader text (skip link and hidden section headings), which is intended.

## Coverage against the brief (Phase E)

| Item | What was checked | Status |
|---|---|---|
| E1 Functional | Links, buttons, nav, form validation, error and success states, honeypot, 404, deep links | Done |
| E2 Visual and responsive | 10 widths x 21 pages x 3 engines; 10 device profiles incl. landscape; 200% zoom; reduced motion; safe-area insets in CSS | Done |
| E3 Cross browser | Chromium (Chrome, Edge), Firefox 155, WebKit 26.6 (Safari engine) | Done in engines; physical Safari and Edge on real devices not available here |
| E4 Performance | Lighthouse 90+ all pages; WebP images with srcset; lazy loading below the fold; self-hosted fonts; no third-party scripts before consent | Done |
| E5 Accessibility | axe-core 0 violations; keyboard tabs, menus, skip link, focus return; visible focus rings; labelled form fields with inline errors | Done |
| E6 SEO | Unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, schema.org Organization, Service, BreadcrumbList, Article, AboutPage; sitemap.xml; robots.txt | Done |
| E7 Security | CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy via CloudFront; honeypot spam protection; no secrets in source (form key in env file) | Done; headers take effect once deployed |
| E8 Console | 0 errors and 0 warnings on live pages in all three engines | Done |

## Limits of this testing

- Browsers and devices were emulated with Playwright engines on Linux, not physical phones or tablets. A quick check on one real iPhone and one Android phone after deployment is still worthwhile.
- The live form, chat and analytics were not exercised against the real services. The first real enquiry after launch confirms the Web3Forms mailbox; GA4 needs your measurement ID.
- Security headers are defined in the CloudFront policy and only apply once the site runs behind CloudFront.
