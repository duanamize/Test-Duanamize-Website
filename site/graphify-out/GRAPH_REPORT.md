# Graph Report - site  (2026-12-17)

## Corpus Check
- Corpus is ~42,610 words - fits in a single context window. You may not need a graph.

## Summary
- 379 nodes · 786 edges · 17 communities (14 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.78)
- Token cost: 237,150 input · 0 output

## Community Hubs (Navigation)
- Case Study Pages
- Site Pages & Config
- Home & Services Pages
- Root Layout & Consent
- Content Build Scripts
- Package Dependencies
- Functional QA Tests
- TypeScript Config
- Architecture & Deployment Docs
- Service Illustrations
- Brand Icons & Photos
- Social Card Branding
- Env Vars & Integrations
- Hero & About Imagery
- CloudFront Redirect Function
- Deploy Script
- Lighthouse Script

## God Nodes (most connected - your core abstractions)
1. `next` - 27 edges
2. `PageHero()` - 21 edges
3. `lucide-react` - 20 edges
4. `CtaBand()` - 20 edges
5. `new()` - 19 edges
6. `content` - 17 edges
7. `react` - 16 edges
8. `compilerOptions` - 16 edges
9. `ButtonLink()` - 15 edges
10. `CaseStudyPage()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `OpenGraph image alt text: Technology & Management Consulting That Delivers Results` --references--> `Duanamize Global Services Private Limited`  [INFERRED]
  src/app/opengraph-image.alt.txt → README.md
- `Success Stories Image (Modern Office at Dusk with City Skyline)` --conceptually_related_to--> `Duanamize Global Services`  [INFERRED]
  public/images/success-stories.jpg → src/app/opengraph-image.png
- `Team Member Headshot (Selvan, Professional Portrait)` --conceptually_related_to--> `Duanamize Global Services`  [INFERRED]
  public/images/team/selvan.png → src/app/opengraph-image.png
- `Hero Image: Professionals in Glass Corridor with Digital Data Overlay` --semantically_similar_to--> `About Image: Modern Open-Plan Office with City Skyline`  [INFERRED] [semantically similar]
  public/images/hero.jpg → public/images/about.jpg
- `AI/ML Service Image: Data Center with Glowing Neural Sphere` --semantically_similar_to--> `Industry 4.0 Service Image: Robotic Arms in Smart Factory`  [INFERRED] [semantically similar]
  public/images/services/ai-ml.jpg → public/images/services/industry-4-0.jpg

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Lead capture flow (contact form, Web3Forms, CRM webhook, GA4 generate_lead)** — readme_contact_form, readme_web3forms_key, readme_crm_webhook_url, readme_ga4_id [INFERRED 0.85]
- **CloudFront release pipeline** — readme_aws_s3_cloudfront_deploy, readme_cloudfront_function, readme_response_headers_policy, readme_deploy_script [EXTRACTED 1.00]
- **Service hero images sharing glowing futuristic tech style** — public_images_services_ai_ml_image, public_images_services_data_engineering_image, public_images_services_industry_4_0_image, public_images_services_lean_six_sigma_image, public_images_services_technology_consulting_image [INFERRED 0.75]

## Communities (17 total, 3 thin omitted)

### Community 0 - "Case Study Pages"
Cohesion: 0.06
Nodes (39): CaseStudiesPage(), metadata, CaseStudyPage(), CHALLENGE_STYLE, clip(), dynamicParams, ENGAGEMENT_STYLE, FRAMEWORK (+31 more)

### Community 1 - "Site Pages & Config"
Cohesion: 0.09
Nodes (41): nextConfig, lucide-react, next, AboutPage(), metadata, pillarIcons, ApproachPage(), metadata (+33 more)

### Community 2 - "Home & Services Pages"
Cohesion: 0.07
Nodes (34): metadata, NotFound(), featured, Home(), metadata, metadata, ServicesPage(), ServicePage() (+26 more)

### Community 3 - "Root Layout & Consent"
Cohesion: 0.07
Nodes (31): react, inter, metadata, montserrat, orgLd, RootLayout(), viewport, apply() (+23 more)

### Community 4 - "Content Build Scripts"
Cohesion: 0.09
Nodes (15): content/images.json responsive image list, Responsive WebP images (480-1920px) + JPEG fallback, blocks(), legal(), parse_case(), scrub(), strip_bullet(), take_until() (+7 more)

### Community 5 - "Package Dependencies"
Cohesion: 0.08
Nodes (32): eslintConfig, dependencies, lucide-react@^1.85.0, next@16.4.6, react@19.3.0, react-dom@19.3.0, devDependencies, eslint@^9 (+24 more)

### Community 6 - "Functional QA Tests"
Cohesion: 0.16
Nodes (20): anchors(), carousel(), case_tabs(), consent_banner(), fill(), filters(), form_failure(), form_success() (+12 more)

### Community 7 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "Architecture & Deployment Docs"
Cohesion: 0.12
Nodes (18): generate-agent-files.js (next dev), node_modules/next/dist/docs/, Next.js Agent Rules (breaking-changes notice), AWS Amplify Hosting (alternative), AWS S3 + CloudFront deployment, caseStudies (published flag, roi null until approved), deploy/cloudfront-function.js (clean URLs + 301 redirects), content/content.json (all page text) (+10 more)

### Community 9 - "Service Illustrations"
Cohesion: 0.20
Nodes (10): AI/ML Service Image: Data Center with Glowing Neural Sphere, Neon Server Room with Neural Network Core, Cloud Data Infrastructure, Data Engineering Service Image: Servers and Cloud on Circuit Board, Industry 4.0 Service Image: Robotic Arms in Smart Factory, Industrial Robotics and Factory Automation, Lean Six Sigma Service Image: Green Analytics Icon Background, Process Metrics Charts and Icons (+2 more)

### Community 10 - "Brand Icons & Photos"
Cohesion: 0.28
Nodes (9): Success Stories Image (Modern Office at Dusk with City Skyline), Team Member Headshot (Selvan, Professional Portrait), Duanamize Global Services Logo (Lightning Bolt over Globe), Apple Touch Icon (Duanamize Global Services Logo), Favicon (Duanamize Global Services Logo), Duanamize Global Services, duanamize.org, Open Graph Social Card (Duanamize Global Services) (+1 more)

### Community 11 - "Social Card Branding"
Cohesion: 0.50
Nodes (5): Duanamize Global Services, Duanamize Logo: Lightning Bolt over Globe Circular Badge, duanamize.org, Open Graph Social Card, Technology & Management Consulting That Delivers Results

### Community 12 - "Env Vars & Integrations"
Cohesion: 0.40
Nodes (5): Analytics cookie consent, Contact form enquiries, NEXT_PUBLIC_CRM_WEBHOOK_URL, NEXT_PUBLIC_GA4_ID (consent-gated GA4), NEXT_PUBLIC_WEB3FORMS_KEY

### Community 13 - "Hero & About Imagery"
Cohesion: 0.50
Nodes (4): About Image: Modern Open-Plan Office with City Skyline, Healthcare Case Study Image: Medical Tech Kiosk with Dashboards, Digital Transformation Visual Motif (hexagon data overlay), Hero Image: Professionals in Glass Corridor with Digital Data Overlay

## Knowledge Gaps
- **25 isolated node(s):** `node_modules/next/dist/docs/`, `generate-agent-files.js (next dev)`, `content/images.json responsive image list`, `NEXT_PUBLIC_WEB3FORMS_KEY`, `NEXT_PUBLIC_CRM_WEBHOOK_URL` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 139 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Site Pages & Config` to `Case Study Pages`, `Home & Services Pages`, `Root Layout & Consent`, `Package Dependencies`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **What connects `node_modules/next/dist/docs/`, `generate-agent-files.js (next dev)`, `content/images.json responsive image list` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Case Study Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.06168831168831169 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Site Pages & Config` to `Case Study Pages`, `Home & Services Pages`, `Root Layout & Consent`, `Package Dependencies`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `Site Pages & Config` be split into smaller, more focused modules?**
  _Cohesion score 0.08701298701298701 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Root Layout & Consent` to `Case Study Pages`, `Site Pages & Config`, `Home & Services Pages`, `Package Dependencies`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Home & Services Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.07400555041628122 - nodes in this community are weakly interconnected._