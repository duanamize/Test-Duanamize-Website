# Reference teardown A4 and A5: interactions, motion and features on atlassian.com

## A4. Interactions and motion

Measured from computed transitions across 19 pages (counts are elements):

| Pattern | Evidence | Use in Duanamize build |
|---|---|---|
| Transform transitions, 0.25s ease-in-out (192) | Cards, arrows, carousel tracks | Yes, for card hover and arrow nudge |
| Box-shadow transitions, 0.125 to 0.25s (130+) | Card hover | Yes |
| "all 0.5s ease-in-out" (96) | Panel and tab content swaps | Yes, shortened to 0.3s |
| Opacity fade, 1s (19) | Scroll-in reveals and media | Yes, only with reduced-motion respected |
| Sticky header | `position: sticky` header on every page; separate sticky sub-nav on /enterprise | Yes |
| Carousels | Home has two carousels with "Go to slide N" dots, arrows and a pause control | Testimonial or case-study carousel only, with pause and keyboard support |
| Autoplay media | Hero and dark band animations with "Pause video" / "Pause" buttons | Not needed: no product UI to animate |
| Tabs | Pill tabs on home and capability tabs on industry pages | Yes, for service capabilities and case study sections |
| Mega menu | Hover and click panels on desktop, drill-down on mobile | Yes, a lighter version (Services, Industries, Insights) |
| Modal and overlay | Cookie banner (OneTrust); scrim colour rgba(0,0,0,0.54) present | Consent banner yes; avoid other modals |
| Accessibility media queries | `prefers-contrast: more`, `forced-colors: active` rules present | Yes |
| Page transitions | None observed: standard full page loads | Not needed |
| Loading behaviour | Images load as the page scrolls; first meaningful paint is the hero | Yes, lazy-load below the fold |

## A5. Features and workflow

| Feature | How it works on the reference (evidence) | Fit for Duanamize |
|---|---|---|
| Lead and contact forms | REA found the path values `/enterprise-form-submit` and `/endpoint/streamhub/wacformlead` and the GraphQL operation name `CreateContact` in the home bundle; the CSP allows form posts to Marketo (`*.marketo.com`, `pages.eml.atlassian.com`). Invisible reCAPTCHA Enterprise on every page | Yes: enquiry form with spam protection and a CRM hook |
| Work-email signup | Email field plus "Sign up" on product page; Google sign-in button | No: Duanamize sells consulting, not self-serve software |
| Search | Header search ("Search Keywords"); Algolia hosts allowed in CSP; page-level search on customers and whitepapers | Optional: only worth it once there is an insights library |
| Filters | Customer stories filter by Solution, App, Industry; "Load more" paging | Yes, filter case studies by industry and service |
| Live chat | Intercom widget loaded | Already has tawk.to; keep one chat tool |
| Booking or calendar | None observed on the 19 inspected pages | Yes, add: consultation booking is a core conversion step |
| Newsletter | Blog signup form ("Subscribe", "Sign up now") | Should-have |
| Gated downloads | /whitepapers library (59 URLs) and analyst report pages (/gartner, /forrester) | Should-have (service brochure, playbooks) |
| Pricing calculator | REA found `pricingCalculatorContent` and `pricingPageAdditionalContent` GraphQL operations | Could-have (ROI or readiness self-assessment) |
| Personalised recommendations | REA found `GrowthRecQuery` and `GrsRecommendations`; Statsig feature flags in CSP | No for launch |
| Analytics and tracking | Google Tag Manager, GA, Bing UET, LinkedIn Insight, Facebook pixel, Reddit, Twitter, 6sense, TechTarget, Marketo Munchkin, The Trade Desk, an OpenAI pixel and others (24 script hosts on the home page, 23 of them third party) | GA4 only at launch, behind consent |
| Cookie consent | OneTrust banner, "Manage preferences" and "I understand"; consent wrapper on its own subdomain | Yes, a lightweight open-source banner |
| Multilingual | Language selector in footer; locales sitemap; localised paths blocked from crawlers | Could-have |
| CMS signals | WordPress block presets (`--wp--preset--*`) on content pages; Contentful asset hosts (`*.ctfassets.net`); Orange Logic DAM for images | content.json for launch; headless CMS later if the insights hub grows |
| AI features | WebMCP declarations scanned by REA: none found on the home page | Could-have: site assistant answering from site content |
