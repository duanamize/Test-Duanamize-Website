# Graph Report - Duanamize_Source_code  (2026-12-21)

## Corpus Check
- 115 files · ~358,593 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 6, .example 1, .ico 1)

## Summary
- 609 nodes · 1164 edges · 37 communities (32 shown, 5 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.84)
- Token cost: 266,141 input · 0 output

## Graph Freshness
- Built from commit: `c0f61b6a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Page Routes & Content
- Enhancement Backlog (Phase F)
- layout.tsx
- Reference teardown A4/A5: interactions, motion and features
- Content Build Pipeline
- Claims register (187 published figures and commitments)
- package.json
- with
- Functional QA Tests
- README Deploy & Config
- TypeScript Config
- ContactForm
- Legal Pages
- CloudFront Redirect Function
- Deploy Script
- Lighthouse Script
- build-index.ts
- worker.test.mjs
- Reference teardown A3: reusable components on atlassian.com
- Open items after the build (1 Dec 2026)
- fixtures.ts
- Mapping Matrix (C1) and Content Adjustments (C2)
- Duanamize site: audit findings and refactor plan
- scripts
- Implementation Plan (C4 and C5)
- AWS S3 + CloudFront deployment
- Reference teardown A1: structure of atlassian.com
- Content gaps and decisions needed (B3)
- Tech Stack: Next.js Static Export + Tailwind + content.json
- QA Report: Duanamize Website Rebuild
- ProcessStepper
- Revision 2 Changes
- eslint
- dependencies
- next.config.ts
- .prettierrc.json

## God Nodes (most connected - your core abstractions)
1. `next` - 28 edges
2. `lucide-react` - 21 edges
3. `PageHero()` - 21 edges
4. `CtaBand()` - 20 edges
5. `new()` - 19 edges
6. `content` - 18 edges
7. `react` - 17 edges
8. `compilerOptions` - 17 edges
9. `CaseStudyPage()` - 15 edges
10. `ButtonLink()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Lighthouse Benchmark Comparison` --semantically_similar_to--> `Lighthouse Before/After Results`  [INFERRED] [semantically similar]
  docs/review_summary.md → qa/qa_report.md
- `Revision 2 Changes` --conceptually_related_to--> `QA Report: Duanamize Website Rebuild`  [INFERRED]
  docs/revision_2.md → qa/qa_report.md
- `Functional Tests (18 per engine)` --references--> `Cookie Consent`  [INFERRED]
  qa/qa_report.md → docs/enhancement_backlog.md
- `Open Graph Image Alt Text` --conceptually_related_to--> `Mapping Matrix (C1) and Content Adjustments (C2)`  [INFERRED]
  site/src/app/opengraph-image.alt.txt → docs/mapping.md
- `Next.js Agent Rules (breaking-change notice)` --conceptually_related_to--> `Tech Stack: Next.js Static Export + Tailwind + content.json`  [INFERRED]
  site/AGENTS.md → docs/implementation_plan.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phases A-C deliverables in the review pack** — docs_review_summary_review_pack, docs_mapping_mapping_matrix, docs_implementation_plan_implementation_plan, docs_review_summary_claims_register [EXTRACTED 1.00]
- **AWS S3 + CloudFront deploy stack** — site_readme_aws_s3_cloudfront, site_readme_cloudfront_function, site_readme_response_headers_policy, site_readme_deploy_sh [EXTRACTED 1.00]
- **Proof components supporting conversion journey** — analysis_reference_positioning_conversion_journey, analysis_reference_components_stat_band, analysis_reference_components_trust_strip, analysis_reference_components_testimonial_carousel, analysis_reference_components_logo_strip, analysis_reference_components_closing_cta_band [INFERRED 0.75]
- **Contact enquiry and lead tracking flow** — site_readme_web3forms_key, site_readme_crm_webhook_url, site_readme_ga4_id, site_readme_src_components [INFERRED 0.75]
- **Consent-gated third-party loading (GA4, chat) verified in QA** — docs_enhancement_backlog_cookie_consent, docs_enhancement_backlog_ga4_conversion_events, docs_enhancement_backlog_fast_contact_paths, qa_qa_report_functional_tests [INFERRED 0.85]
- **Rebuild performance and SEO targets from baseline vs reference** — analysis_reference_tech_stack_duanamize_baseline, analysis_reference_tech_stack_lighthouse_baseline, analysis_reference_tech_stack_lighthouse_atlassian, analysis_reference_tech_stack_phase_e_target, analysis_reference_tech_stack_seo_gaps [INFERRED 0.85]
- **Published claims review flow (register, gaps decision, content changes, open items)** — docs_claims_register, docs_content_gaps_unverifiable_claims, docs_content_changes, docs_content_gaps_open [INFERRED 0.85]

## Communities (37 total, 5 thin omitted)

### Community 0 - "Page Routes & Content"
Cohesion: 0.05
Nodes (82): lucide-react, next, AboutPage(), metadata, pillarIcons, ApproachPage(), metadata, CaseStudiesPage() (+74 more)

### Community 1 - "Enhancement Backlog (Phase F)"
Cohesion: 0.20
Nodes (11): AI Assistant Answering from Site Content (should-have), Cookie Consent, Enhancement Backlog (Phase F), Fast Contact Paths (call, email, tawk.to chat, booking, WhatsApp), GA4 Analytics with Conversion Events, Insights Hub (blog, should-have), ROI / Process-Readiness Self-Assessment (could-have), atlassian.com Reference Templates (+3 more)

### Community 2 - "layout.tsx"
Cohesion: 0.06
Nodes (47): react, inter, metadata, montserrat, orgLd, RootLayout(), viewport, Footer() (+39 more)

### Community 3 - "Reference teardown A4/A5: interactions, motion and features"
Cohesion: 0.10
Nodes (19): Card grid (4-up) with hover shadow, Cookie consent banner (OneTrust), Filterable story grid, Reference teardown A4/A5: interactions, motion and features, Case study filters by industry and service, Lead and contact forms with spam protection and CRM hook, REA static analysis of Atlassian home bundle, tawk.to live chat (keep one chat tool) (+11 more)

### Community 4 - "Content Build Pipeline"
Cohesion: 0.09
Nodes (14): content/images.json (responsive image list), blocks(), legal(), parse_case(), scrub(), strip_bullet(), take_until(), main() (+6 more)

### Community 5 - "Claims register (187 published figures and commitments)"
Cohesion: 0.21
Nodes (14): Duanamize page inventory (B1), About page (leadership: Dr. Selvan C, Kalpanadevi Sridharan), Six case study detail pages with 6 tabs, Home page (hero, stats, services, pricing, ROI guarantee, contact form), Six service detail pages (query-string routed), Claims register (187 published figures and commitments), Case study ROI figures (280%-600%), Leadership figures (26 years, 4 patents, INR 6.5 Cr savings) (+6 more)

### Community 6 - "package.json"
Cohesion: 0.13
Nodes (20): prettier, serve, tailwindcss, @tailwindcss/turbopack, @types/node, @types/react, @types/react-dom, typescript (+12 more)

### Community 7 - "with"
Cohesion: 0.07
Nodes (28): defaults, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, run (+20 more)

### Community 8 - "Functional QA Tests"
Cohesion: 0.16
Nodes (20): anchors(), carousel(), case_tabs(), consent_banner(), fill(), filters(), form_failure(), form_success() (+12 more)

### Community 9 - "README Deploy & Config"
Cohesion: 0.18
Nodes (10): duanamize.org website README, site.booking.url (Zoho Bookings / Calendly / Microsoft Bookings), caseStudies content (published flag, roi null until approved), content/content.json (all page text), Duanamize Global Services Private Limited, NEXT_PUBLIC_GA4_ID (Google Analytics 4), NEXT_PUBLIC_SHOW_GAPS ([CONTENT NEEDED] markers), sitemap.xml / Google Search Console submission (+2 more)

### Community 10 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 11 - "ContactForm"
Cohesion: 0.22
Nodes (7): ContactPage(), ContactForm(), onSubmit(), validate(), ContactRoutes(), icons, Route

### Community 12 - "Legal Pages"
Cohesion: 0.31
Nodes (7): metadata, Page(), metadata, Page(), Breadcrumbs(), LegalPage(), Section

### Community 13 - "CloudFront Redirect Function"
Cohesion: 0.83
Nodes (3): handler(), own(), redirect()

### Community 16 - "build-index.ts"
Cohesion: 0.12
Nodes (21): dynamic, GET(), buildSearchIndex(), page(), join(), prepare(), Prepared, search() (+13 more)

### Community 17 - "worker.test.mjs"
Cohesion: 0.10
Nodes (12): content, livePages, rules, CASE_MAP, SERVICE_MAP, env, get(), location() (+4 more)

### Community 18 - "Reference teardown A3: reusable components on atlassian.com"
Cohesion: 0.18
Nodes (13): Reference teardown A3: reusable components on atlassian.com, Closing CTA band, History timeline, Logo strip (greyscale marquee), Pill tab switcher / capability explorer, Stat band with source footnote, Testimonial carousel, Trust strip (compliance points) (+5 more)

### Community 19 - "Open items after the build (1 Dec 2026)"
Cohesion: 0.16
Nodes (11): Consultation booking (calendar), Content changes from duanamize.org to the new site, Content build script, EdTech Learning Transformation case study edits, FinTech Trading Platform case study (removed), Approved tone rewrites (from docs/mapping.md C2), Open items after the build (1 Dec 2026), site.booking.url calendar booking link (+3 more)

### Community 20 - "fixtures.ts"
Cohesion: 0.27
Nodes (4): @playwright/test, @playwright/test@1.66.1, skipConsent(), test

### Community 21 - "Mapping Matrix (C1) and Content Adjustments (C2)"
Cohesion: 0.20
Nodes (10): Engagement Models (Floating Team, Dedicated Team BOT, Technology Consulting), 4-Phase Approach (Discovery, Design, Implementation, Optimization & Transfer), Gap / Verify Legend, Mapping Matrix (C1) and Content Adjustments (C2), Proposed Sitemap, Claims Register (187 items), Phases A to C Review Pack, Risk Matrix (+2 more)

### Community 22 - "Duanamize site: audit findings and refactor plan"
Cohesion: 0.18
Nodes (10): Architecture from the graph, Baseline (measured 21 Dec 2026), Decisions (21 Dec 2026), Duanamize site: audit findings and refactor plan, Feature upgrades (value / effort), Findings: Critical, Findings: High, Findings: Low (+2 more)

### Community 23 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, format, format:check, lint, postbuild, start (+3 more)

### Community 24 - "Implementation Plan (C4 and C5)"
Cohesion: 0.22
Nodes (8): Build Order (11 steps), Component Inventory (header mega menu, pill tabs, carousel, lead form, etc.), [CONTENT NEEDED] Placeholder Block, Implementation Plan (C4 and C5), Model Log, Phase E Coverage (E1-E8), Security Headers and CSP via CloudFront, deploy/response-headers-policy.json (security headers)

### Community 25 - "AWS S3 + CloudFront deployment"
Cohesion: 0.31
Nodes (8): AWS Amplify Hosting (alternative), AWS S3 + CloudFront deployment, deploy/cloudfront-function.js (clean URLs + 301 redirects), NEXT_PUBLIC_CRM_WEBHOOK_URL (CRM webhook), deploy/deploy.sh (release script), src/app (one folder per page, App Router), src/components (header, footer, tabs, carousel, form, consent), NEXT_PUBLIC_WEB3FORMS_KEY (Web3Forms contact form)

### Community 26 - "Reference teardown A1: structure of atlassian.com"
Cohesion: 0.29
Nodes (6): Header with mega menu (sticky), Reference teardown A1: structure of atlassian.com, Atlassian sitemap inventory (6,705 URLs, atl_sitemap.tsv), Atlassian navigation (header, mobile drill-down, fat footer), robots.txt compliance for crawl, Duanamize SEO gaps (shared title, query-string routes, empty sitemap)

### Community 27 - "Content gaps and decisions needed (B3)"
Cohesion: 0.29
Nodes (6): Content gaps and decisions needed (B3), Broken or empty links on current site, Legal and compliance points (DPDP Act 2023, Bangalore jurisdiction), Logo (logo_128.png only; brand colours navy #135488, blue #248ECB, green #BCE2B1), Privacy policy update (DPDP, cookie banner, GA4, tawk.to), NEXT_PUBLIC_SHOW_GAPS preview flag

### Community 28 - "Tech Stack: Next.js Static Export + Tailwind + content.json"
Cohesion: 0.38
Nodes (6): Lead Capture Form with CRM Hook, design_tokens_final.json, Web3Forms, Design System from Logo Colours, Functional Tests (18 per engine), Next.js Agent Rules (breaking-change notice)

### Community 29 - "QA Report: Duanamize Website Rebuild"
Cohesion: 0.29
Nodes (7): Lighthouse Benchmark Comparison, axe-core WCAG Accessibility Sweep, Device Emulation (10 profiles, Playwright), QA Issue Log (11 issues), Lighthouse Before/After Results, QA Report: Duanamize Website Rebuild, Limits of Testing

### Community 30 - "ProcessStepper"
Cohesion: 0.38
Nodes (5): Phase, ProcessStepper(), onKey(), select(), subscribeRM()

### Community 31 - "Revision 2 Changes"
Cohesion: 0.33
Nodes (6): Book a Consultation CTA, Content-Specific Icons Replacing Tick Marks, Insights Tab Quote Panel, Large-Screen and Tablet Layout Scaling, Before/After Results Metric Cards, Revision 2 Changes

### Community 32 - "eslint"
Cohesion: 0.33
Nodes (5): eslint, eslint-config-next, eslintConfig, eslint@^9, eslint-config-next@16.4.6

### Community 33 - "dependencies"
Cohesion: 0.33
Nodes (6): react-dom, dependencies, lucide-react@^1.85.0, next@16.4.6, react@19.3.0, react-dom@19.3.0

## Ambiguous Edges - Review These
- `content.ts` → `content.json site content source`  [AMBIGUOUS]
  docs/content_gaps_open.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `Content-Specific Icons Replacing Tick Marks`, `Large-Screen and Tablet Layout Scaling`, `Before/After Results Metric Cards`, `AI Assistant Answering from Site Content (should-have)`, `Fast Contact Paths (call, email, tawk.to chat, booking, WhatsApp)` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 213 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `content.json site content source` connect `Open items after the build (1 Dec 2026)` to `Page Routes & Content`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **What connects `Content-Specific Icons Replacing Tick Marks`, `Large-Screen and Tablet Layout Scaling`, `Before/After Results Metric Cards` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Page Routes & Content` be split into smaller, more focused modules?**
  _Cohesion score 0.05403447776329132 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Page Routes & Content` to `dependencies`, `next.config.ts`, `layout.tsx`, `package.json`, `Legal Pages`, `build-index.ts`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.057859703020993344 - nodes in this community are weakly interconnected._
- **Why does `Open items after the build (1 Dec 2026)` connect `Open items after the build (1 Dec 2026)` to `Content gaps and decisions needed (B3)`, `Reference teardown A4/A5: interactions, motion and features`, `Claims register (187 published figures and commitments)`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `content.ts` and `content.json site content source`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._