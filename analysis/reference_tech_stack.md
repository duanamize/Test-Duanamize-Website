# Reference teardown A6: tech stack, performance and SEO

Evidence: response headers, network requests and globals from 19 rendered pages; REA `analyze-web-bundle` on the home page (37 scripts analysed, evidence saved in `analysis/raw/rea_atlassian_home_full.json`); Lighthouse 13.6 lab runs on 1 Dec 2026 (`qa/baseline/`).

## atlassian.com

| Layer | Finding | Evidence |
|---|---|---|
| Front end | Custom marketing front end called "wac-web", served as hashed bundles (`assets/index.<hash>.js`) from `wac-web.prod-east.frontend.public.atl-paas.net`; root element `#wac-root`; public source maps | Network log, DOM, REA source-map notices |
| Content | WordPress block presets (`--wp--preset--*`) on blog and content pages; Contentful asset hosts; Orange Logic DAM for images; GraphQL content queries (`pricingCalculatorContent`, `allProductTemplates`) | CSS variables, CSP, REA |
| Hosting and CDN | `server: AtlassianEdge` behind Amazon CloudFront (`via: ... cloudfront.net`), HTTP/3 advertised, AWS us-east-1 edge timings | Response headers |
| CSS approach | Design tokens as CSS custom properties (`--wac-color-heading`, `--bxp-charlie-*-font-family`); fluid type with `clamp()` | CSS variables |
| Security headers | Long Content-Security-Policy with report-uri, `strict-transport-security: max-age=63072000; preload`, `x-frame-options: DENY`, `x-content-type-options: nosniff`, `frame-ancestors 'none'` | Response headers |
| Third parties | About 24 script hosts on the home page: Google Tag Manager, Google Analytics, DoubleClick, Bing, LinkedIn, Facebook, Reddit, Twitter, 6sense, Marketo, TechTarget, The Trade Desk, OneTrust, Intercom, reCAPTCHA, an OpenAI pixel and others | Network log |
| Feature flags and monitoring | Statsig and Sentry hosts allowed in the CSP | CSP |
| SEO | Unique title, meta description and canonical on every page; Open Graph and `twitter:card=summary_large_image`; JSON-LD `@graph` with Organization, WebSite and WebPage on 16 of 19 pages; sitemap index with 8 sub-sitemaps; robots.txt with sitemap pointer | Page data, robots.txt |

### Lighthouse (lab, from a US cloud runner)

| Run | Performance | Accessibility | Best practices | SEO | LCP | Total blocking time | Page weight |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 28 | 88 | 69 | 100 | 30.5 s | 15,580 ms | 11.9 MB |
| Desktop | 33 | 94 | 69 | 100 | 4.4 s | 3,120 ms | 14.3 MB |

Lab numbers from a cloud runner are harsher than field data, but the cause is clear from the network log: very heavy third-party tracking and large media. The lesson for Duanamize is to copy the layout system, not the script load.

## duanamize.org today (baseline for the rebuild)

| Layer | Finding |
|---|---|
| Front end | Vite + React single-page app with client-side routes: `/`, `/about`, `/success-stories`, `/services?service=<slug>`, `/case-study-details?caseStudy=<slug>`, `/privacy-policy`, `/terms-of-service`, `*` (404) |
| Styling | Tailwind with shadcn-style HSL tokens (`--primary: 221 83% 53%`, `--radius: .5rem`); Montserrat and Fraunces are loaded from Google Fonts but body text renders in the system UI font |
| Hosting | Apache; no HSTS, CSP, X-Frame-Options or X-Content-Type-Options headers returned on the home page |
| Forms | Web3Forms (`api.web3forms.com/submit`) with a honeypot field |
| Chat and analytics | tawk.to widget; self-hosted `google_analytics_auto.js` |
| SEO | Every page shares one title and one meta description; `og:image` is a relative path; `sitemap.xml` returns the app shell, not a sitemap; service and case study pages use query strings, so search engines see one URL each |

### Lighthouse baseline

| Run | Performance | Accessibility | Best practices | SEO | LCP | Total blocking time | Page weight |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 68 | 90 | 96 | 100 | 4.6 s | 330 ms | 764 KB |
| Desktop | 85 | 90 | 96 | 100 | 1.7 s | 0 ms | 768 KB |

The rebuild target in Phase E is 90+ on all four categories, mobile and desktop.
