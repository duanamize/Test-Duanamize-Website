---
title: "Duanamize website rebuild: Phases A to C review pack"
subtitle: "Reference: atlassian.com (design patterns). Content: duanamize.org (single source of truth)"
author: "Business Excellence Team"
date: "1 December 2026"
---

# Executive summary

Problems found:

- duanamize.org is a single-page app. Every page shares one title and description, the sitemap is empty, and the six service pages and six case studies sit behind query strings and buttons, so search engines cannot index them.
- The site publishes figures that contradict each other (for example 3X average ROI on the home page and 420% on Success Stories) and six named client testimonials whose consent status is unknown. In total 187 published figures and commitments are listed for your confirmation.
- Nine links or buttons go nowhere (Careers, Blog, Documentation, API Reference, Support Center, Service Status, brochure and case-study PDFs, Share). "Book Meeting" has no booking target.
- No security headers are set, and the analytics and chat tools load without a consent banner. Mobile Lighthouse performance is 68.
- The logo exists only as a 143 x 128 PNG.

Solutions proposed (not yet built):

- A 13-route site (23 pages) using the reference's layout system, filled only with Duanamize content, with clean URLs and 301 redirects from the old ones.
- A design system built from the logo colours (navy #135488, blue #248ECB, green #BCE2B1), the reference's spacing, radius and component patterns, and open-licence fonts (Montserrat, Inter). Button blue is darkened to #1A6FA8 so it passes WCAG AA.
- Next.js static export with Tailwind, deployed to S3 and CloudFront, text editable in content.json.
- Unverified claims held back until you mark them in the claims register.

# How to read this pack

1. Mapping matrix: which reference section each piece of Duanamize content goes into, and what changes.
2. Content gaps: decisions needed from you, and content the new design needs.
3. Implementation plan: stack, pages, components, build order, and what is needed to start.
4. Appendix: the reference teardown (structure, components, interactions and features, tech stack, positioning).

The claims register (187 items) is supplied as a separate spreadsheet with a status column for you to fill in.

Legend used in the matrix: "Gap" = content does not exist yet; "Verify" = content exists but is on hold until you confirm it.

# Benchmark comparison (Lighthouse lab runs, 1 Dec 2026)

| Site and run | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| atlassian.com mobile | 28 | 88 | 69 | 100 |
| atlassian.com desktop | 33 | 94 | 69 | 100 |
| duanamize.org mobile | 68 | 90 | 96 | 100 |
| duanamize.org desktop | 85 | 90 | 96 | 100 |
| Rebuild target (both) | 90+ | 90+ | 90+ | 90+ |

Lighthouse thresholds: 90 to 100 is rated good, 50 to 89 needs improvement, below 50 is poor (Google, "Lighthouse performance scoring", developer.chrome.com/docs/lighthouse/performance/performance-scoring). The reference's low performance comes from about 24 script hosts and 12 to 14 MB pages, so the rebuild borrows its layout, not its tracking load.

# Action plan and status

| Action | Status |
|---|---|
| Setup check: REA 7.0.0 healthy, both sites reachable, project folders created | Done |
| Phase A: reference teardown (6,705 URLs inventoried, 19 template pages rendered, REA bundle analysis, Lighthouse) | Done |
| Phase B: Duanamize content extracted (18 pages incl. hidden service and case-study pages, all tabs) into content.json | Done |
| Phase C: mapping, final tokens, stack, plan | Done, awaiting your approval |
| Phase D to F: build, QA, enhancements, deployment package | Not started; waiting for approval |

# Risk matrix (from findings only)

| Risk | Likelihood | Impact | Evidence | Mitigation |
|---|---|---|---|---|
| Publishing unverifiable results and testimonials | High if carried over as is | High (credibility, legal) | Claims register items; six named quotes | Hold until confirmed; launch with proven content only |
| Logo unreadable at header size | High | Medium | Only a 143 x 128 PNG exists | Vector file or approved trace |
| SEO loss during migration | Medium | Medium | Old query-string URLs | 301 redirects, sitemap, Search Console resubmission |
| Cookie and privacy non-compliance | Medium | Medium | Chat and analytics load without consent; policy predates DPDP Act 2023 | Consent banner at launch; policy update on your instruction |
| Work lost when this session ends | High | High | Workspace is per conversation | Move project to a GitHub repo before the build |
