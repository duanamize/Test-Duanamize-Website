---
title: "Duanamize website rebuild: build summary"
author: "Business Excellence Team"
date: "1 December 2026"
---

# What was built

A new duanamize.org: 13 routes and 23 static pages, built with Next.js and Tailwind and ready for AWS S3 and CloudFront. Every word of copy is in one file (`content/content.json`), so text can be changed without touching code.

Pages: Home; Services and five service pages (AI & Machine Learning, Data Engineering & Analytics, Industry 4.0, Lean Six Sigma, Technology Consulting); Approach; Engagement Models; Success Stories and five case studies; Industries; About; Contact; Privacy Policy; Terms of Service; 404.

# What was adapted from the reference (atlassian.com)

Patterns only, no Atlassian text, images, fonts or code:

- Sticky header with a services mega menu, and a full-screen drill-down menu on phones
- Hero with one primary pill button and a text link; big-number stat band
- Pill tab switcher for services; capability tabs on service pages
- Full-width coloured band for industry applications; dark band for the key idea
- Case-study carousel and a filterable case-study library
- Six-tab case-study layout, closing call-to-action band on every page, four-column footer
- 20 px card radius, pill buttons, 1200 px grid, 8/16/24/32 spacing

Brand: colours taken from the Duanamize logo (navy, blue, green), with the button blue darkened to pass accessibility contrast. Fonts are Montserrat (already used on the old site) and Inter, both free to use.

# What was added beyond the old site

- Clean, indexable URLs for every service and case study, with 301 redirects from all old addresses
- Unique titles, descriptions, share images and structured data on every page; sitemap.xml and robots.txt
- Cookie consent; analytics and chat load only after consent
- Lead form with validation, spam protection, consent and an optional CRM webhook; GA4 conversion events
- Industries page and Approach page built from existing content
- Security headers and Content Security Policy for CloudFront
- Accessibility to WCAG 2.2 AA (0 violations in automated testing)

# Content decisions applied

- All 187 published figures kept, as marked in your claims register.
- Blockchain removed: the Blockchain & Web3 service, its pricing row and form option, the FinTech Trading Platform case study (a cryptocurrency exchange built on blockchain throughout), the blockchain-credential parts of the EdTech case study, and one line in the Terms. Each edit is listed in `docs/content_changes.md`.
- Approved tone rewrites applied to five lines; everything else is as published.

# Quality results

| Check | Old site | New site |
|---|---|---|
| Lighthouse Performance, mobile | 68 | 93 to 100 on every page |
| Lighthouse Accessibility | 90 | 100 on every page |
| Lighthouse Best Practices | 96 | 100 on every page |
| Lighthouse SEO | 100 | 100 on every page |
| Home page weight, mobile | 764 KB | 359 KB |
| Accessibility violations (axe) | not measured | 0 |
| Layout breaks, 320 to 2560 px | not measured | 0 |
| Functional tests (3 browser engines) | n/a | 54 of 54 passed |

Details: `qa/qa_report.md`. Screenshots of every page at five sizes: `qa/screenshots/`.

# Still needed from you

1. AWS access (or someone to run the steps in the README) and DNS for duanamize.org.
2. GA4 measurement ID, booking link, and confirmation that +91 99447 19972 is on WhatsApp Business.
3. Registered office and CIN, social links, the logo as a vector file, and leadership photos.
4. Confirmation that you hold the rights to the current site photos.
5. Your decision on the privacy policy update (DPDP Act 2023, cookies, GA4, chat) and the Terms jurisdiction.
6. Decisions on the should-have and could-have enhancements in `docs/enhancement_backlog.md`.

The full list with where each item goes is in `docs/content_gaps_open.md`.
