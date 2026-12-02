# Mapping matrix (C1) and content adjustments (C2)

Reference: atlassian.com templates (see `analysis/`). Content: duanamize.org (see `content/content.json`). "Gap" means the new section needs content Duanamize has not published (details in `docs/content_gaps.md`). "Verify" means the content exists but is on hold until you confirm it in `docs/claims_register.md`.

## Proposed sitemap

| New URL | Replaces | Reference template |
|---|---|---|
| / | / | Home |
| /services | /#services | Product overview grid |
| /services/ai-machine-learning, /data-engineering, /blockchain-web3, /industry-4-0, /lean-six-sigma, /technology-consulting | /services?service=... (query strings, invisible to search engines) | Industry or solution landing page |
| /approach | /#process | "Why Atlassian" / system-of-work storytelling |
| /engagement-models | /#pricing | Enterprise page structure |
| /case-studies | /success-stories | Customers index (filterable) |
| /case-studies/<slug> (6) | /case-study-details?caseStudy=... | Customer story, with the tab pattern kept |
| /industries | (new; content from About and case studies) | Industries landing |
| /about | /about | About (/company) |
| /contact | /#contact | Contact (/company/contact) |
| /insights | (new, should-have) | Blog index |
| /privacy-policy, /terms-of-service | same | Legal |
| /404 | * | 404 |

Old URLs will redirect (301) to the new ones so existing links and any search ranking carry over.

## Matrix

### Global

| Reference page / section | Duanamize content mapped to it | Adjustment needed | Gap? |
|---|---|---|---|
| Announcement bar | None published | Optional; off by default | No |
| Sticky header with mega menu | Nav: Home, Services, Success Stories, Pricing, About, Contact; CTA "Get Quote" | Menus: Services (6 items with the one-line descriptions from the service cards), Industries, Case studies, Approach, About. CTA renamed "Book a consultation" (current site uses "Get Quote", "Free Consultation" and "Schedule Consultation" for the same action) | No |
| Mobile full-screen drill-down menu | Same nav | Same structure, 48px rows | No |
| Fat footer (4 columns + legal row) | Footer: company blurb, legal name, email, phone, Services list, Company links, "Stay Updated", Resources links, Privacy, Terms, copyright | Drop dead links (Documentation, API Reference, Service Status, Support Center). Columns: Services, Company, Contact, Legal | Gap: social URLs, registered office and CIN |
| Cookie consent (OneTrust) | None today, though tawk.to and analytics set cookies | Add lightweight consent banner; analytics and chat load only after consent | No |
| 404 page | "404 Oops! Page not found Return to Home" | Rewrite in plain English with links to Services, Case studies, Contact | No |

### Home (/)

| Reference section | Duanamize content mapped | Adjustment needed | Gap? |
|---|---|---|---|
| Centred hero, H1 + lead + 2 CTAs | H1 "Technology & Management Consulting That Delivers Results"; lead "Partner with Duanamize for AI, Blockchain, Industry 4.0, and Lean Six Sigma solutions. We build, operate, and transfer cutting-edge technology teams and products." | Shorten lead, keep meaning (sample below). Primary "Book a consultation", secondary text link "See case studies". Drop the rocket emoji badge | Gap: hero image (your photo or approved placeholder) |
| Logo strip | None | Hide until logos with permission exist | Gap |
| Stat band with source footnote | "75+ Global Projects / 95% Success Rate / 3X ROI Average" | Show only confirmed numbers, each with a one-line source note | Verify (claims 1-3) |
| Trust badges row | "Fortune 500 Trusted, Transparent Pricing, 24/7 Global Support, 99.9% Uptime SLA" | Replace with confirmed facts | Verify |
| Pill tab switcher | Six services with "Key Capabilities" and "Technologies" lists | One tab per service: capability bullets, tech tags, link to service page | No |
| Dark feature band | Differentiator from About: "We do not just build technology products - we use technology to solve complex business challenges" plus the four "Competitive Advantage" points | Move here as the brand's key idea; illustrated with an original diagram (Technology + Management) | No |
| Process strip | 4-phase approach: Discovery & Analysis (1-2 weeks), Solution Design (2-3 weeks), Development & Implementation (8-16 weeks), Optimization & Transfer (4-8 weeks) | Condensed 4-step horizontal strip linking to /approach | No |
| Customer story carousel | Six case-study summaries | Carousel with pause, no autoplay | Verify (claims 1-2) |
| Engagement models teaser | Floating Team, Dedicated Team (Build-Operate-Transfer), Technology Consulting | Three cards linking to /engagement-models | Verify (pricing, claim 7) |
| Closing CTA band | "Ready to Transform Your Business? Schedule a free consultation with our experts..." | Keep, shorten | No |

### Services index (/services) and six service pages

| Reference section (industry landing page) | Duanamize content mapped | Adjustment needed | Gap? |
|---|---|---|---|
| Split hero with illustration | Service title and one-liner, e.g. "AI & Machine Learning Solutions: Complete AI lifecycle management from data curation to model deployment and scaling" | Original illustration per service (open-licence or commissioned) | Gap: imagery |
| Value points | "Transform Your Business with Proven Solutions" paragraph and four benefit bullets | Keep; reword outcome percentages only after verification | Verify (claim 9) |
| Capability explorer (tabs) | "Technical Capabilities": four capability groups with tech tags (e.g. Data Engineering & Preparation: Apache Airflow, Pandas, PySpark, Databricks) | One tab per capability group | No |
| 3 x 2 coloured feature band | "Industry Applications": three industries with use cases | Coloured band with industry cards; results line held until verified | Verify |
| Template cards | "Best Practices" (4 items) | Four cards | No |
| Resources cards | "Common Pitfalls" (4 items) | Recast as "What to avoid" checklist | No |
| Testimonial carousel | None per service | Pull a confirmed case study for that service, or omit | Verify |
| Closing CTA band | "Ready to Accelerate Your AI Journey? ..." and "Starting at From $15K/month" | Keep CTA; price shown only if you confirm public pricing | Verify (claim 7) |

### Approach (/approach)

| Reference section | Duanamize content mapped | Adjustment needed | Gap? |
|---|---|---|---|
| Hero | "Proven Methodology for Success: Our battle-tested 4-phase approach..." | Plain-English rewrite, drop "battle-tested" | No |
| Timeline or step explorer | Four phases with duration, description, deliverables, key outcome | Vertical stepper on mobile, horizontal on desktop | No |
| Three-up feature columns | "Our Core Methodologies": Agile Development, DevOps Integration, Risk Management | Keep | No |
| Values split | About: "Proven Methodology: From Value Stream Mapping to DMAIC - driven by Lean Six Sigma and human-centered design" | Move here as the Lean Six Sigma backbone | No |

### Engagement models (/engagement-models)

| Reference section | Duanamize content mapped | Adjustment needed | Gap? |
|---|---|---|---|
| Plan comparison | Floating Team ($10K-$20K/month, 3-6 months), Dedicated Team / Build-Operate-Transfer (custom, 1-3 years), Technology Consulting ($5K-$15K/month): "What's Included", "Key Benefits", "Ideal For" | Comparison table plus cards; fix the $10K vs $5K-$15K conflict | Verify (claim 7) |
| Specialised pricing table | LSS $8K-$12K (3-6 months), AI/ML $15K-$25K (6-12), Blockchain $18K-$30K (4-8), Industry 4.0 $20K-$35K (6-18) | Table, numbers right-aligned | Verify |
| Guarantee callout | ROI guarantee text | Hold until you confirm (claim 5) | Verify |

### Case studies (/case-studies and six detail pages)

| Reference section | Duanamize content mapped | Adjustment needed | Gap? |
|---|---|---|---|
| Customers index: search, filters, cards, load more | Six cards with industry, ROI, duration, challenge, solution, key results, technologies | Filters by industry and service; no "load more" needed at six items | Verify (claims 1-2) |
| Story page | Six tabs: Overview, Challenge, Solution, Process, Results, Insights; quick facts; client profile | Keep tabs (they suit long content); add "Related service" links; "Download PDF" and "Share" removed until a PDF exists | Verify |
| Testimonial block | Named quotes (six people) | Only with written consent | Verify (claim 2) |

### Industries (/industries)

| Reference section | Duanamize content mapped | Adjustment needed | Gap? |
|---|---|---|---|
| Industry landing cards | About: "Healthcare, FinTech, Supply Chain, Logistics, Automotive and EdTech"; case studies add Gaming & Entertainment | One index page with an industry card each, linking to related services and case studies. Full industry pages later | Gap: industry copy |

### About (/about)

| Reference section (/company) | Duanamize content mapped | Adjustment needed | Gap? |
|---|---|---|---|
| Hero | "About Duanamize: Transforming businesses through holistic solutions that combine technology with strategic management excellence" | Keep | No |
| Story / feature cards | "Leaders in Digital Transformation" paragraph; Global Reach, Holistic Solutions, Innovation First, Proven Results | Four cards | No |
| Stat cards | Leadership stats | Only confirmed numbers | Verify (claim 8) |
| History timeline | None | Timeline from your milestones | Gap |
| Values split | "What Makes Us Different: Beyond Technology" + Competitive Advantage list | Split layout | No |
| Team cards | Dr. Selvan C (Managing Director) and Kalpanadevi Sridharan (Director): bios, stats, accomplishments, expertise | Cards with photo, short bio, "Read more" expand for full bio | Gap: photos. Verify: figures |

### Contact (/contact)

| Reference section | Duanamize content mapped | Adjustment needed | Gap? |
|---|---|---|---|
| Hero | "Get In Touch: Ready to Transform Your Business?" | Plain rewrite | No |
| Support-route cards | Live Chat, Book Meeting, Send Email (clientpartner@duanamize.org), Call (+91 99447 19972) | Four route cards; booking card needs a real link | Gap: booking link |
| Lead form | Fields: Full Name*, Email*, Company Name, Phone, Project Type* (8 checkboxes), Project Description*, Budget Range, Timeline; Web3Forms with honeypot | Keep fields; add consent checkbox, inline validation, success and error states; CRM hook in Phase F after approval | No |
| Office list | India: Sembakkam, Chennai 600073, IST (UTC+5:30) | Keep | Gap: registered office if different |
| Response promise | "Response within 2 hours... proposal within 24 hours", "99% Response Rate" | Keep only if you confirm | Verify (claim 6) |

## C2. Sample rewrites for tone approval

Rules applied: same facts and meaning, shorter sentences, plain English, no hype words ("battle-tested", "revolution", "cutting-edge"), no em dashes, one idea per sentence.

| Where | Current | Proposed |
|---|---|---|
| Home lead | Partner with Duanamize for AI, Blockchain, Industry 4.0, and Lean Six Sigma solutions. We build, operate, and transfer cutting-edge technology teams and products. | We help companies apply AI, data, Industry 4.0 and Lean Six Sigma to real business problems. We build the team and the product, run it with you, then hand it over. |
| Home services intro | From AI and blockchain to process optimization, we deliver comprehensive technology solutions that scale with your business and drive measurable results. | Six practices, one aim: technology that fixes a business problem you can measure. |
| Approach intro | Our battle-tested 4-phase approach ensures successful project delivery with clear timelines, measurable outcomes, and transparent communication at every step. | Every engagement follows four phases, each with a set timeframe, named deliverables and a clear outcome. |
| About differentiator | We do not just build technology products - we use technology to solve complex business challenges. | We start from the business problem, then choose the technology. Often that means combining several. |
| Closing CTA | Our expert consultants will analyze your requirements and design a custom solution that integrates seamlessly with your existing processes. | Tell us what you are trying to fix. We will come back with a plan that fits how you already work. |

The headline "Technology & Management Consulting That Delivers Results" stays as is unless you want options.
