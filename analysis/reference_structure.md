# Reference teardown A1: structure of atlassian.com

Captured 1 Dec 2026. The full public URL inventory comes from the site's own sitemap index (8 sub-sitemaps, 6,705 URLs), saved as `analysis/raw/atl_sitemap.tsv`. Crawling 6,705 pages one by one adds nothing for a 15 to 20 page consulting site, so the inventory was grouped into templates and 19 representative pages were rendered and inspected in Chrome (desktop 1440px and mobile 390px), plus REA static analysis of the home page bundle.

robots.txt was read first. Only `/blog/author/*`, `/blog/tag/*`, a few PDF assets, `*/purchase/*` and `*/variants/*` are disallowed for general crawlers. None of the inspected pages fall under those rules, no login or paywall was touched, and no localised paths were crawled.

## Sitemap by section (top-level path, URL count)

| Section | URLs | Template it represents |
|---|---:|---|
| /blog | 3,324 | Blog index, article, category |
| /software | 1,049 | Product overview, feature, pricing, guide |
| /company | 293 | About, careers, contact, news |
| /webinars | 234 | Event listing and registration |
| /work-management, /agile, /itsm, /devops, /git, /incident-management, /microservices, /continuous-delivery | ~770 | Long-form guide hub plus article (content marketing) |
| /legal, /trust, /licensing | ~245 | Policy and trust pages |
| /data, /team-playbook, /collections, /templates | ~300 | Resource libraries |
| /customers | 84 | Case study index and story |
| /whitepapers, /gartner, /forrester | ~77 | Gated analyst and whitepaper downloads |
| /enterprise, /platform, /migration, /roadmap | ~126 | Enterprise solution pages |
| /teams, /industries, /solutions, /government | ~53 | Audience and industry landing pages |
| /partners, /partnerships | 20 | Partner directory and programme |

## Page templates found

Each item below is taken from the rendered page's headings, buttons, forms and screenshots (raw data in `analysis/raw/pages/`, screenshots in `analysis/raw/shots/`).

1. Home: announcement bar, sticky mega-menu header, centred hero (H1 plus one line) with a primary pill CTA and a text-arrow CTA, product screenshot, greyscale customer logo strip, big-number stat band with a footnote on the source, dark feature band with a network illustration, tabbed "collection" switcher (pill tabs), customer story carousel with slide dots and arrows, fat footer.
2. Product page (/software/jira): hero, three-up value points, "Every team works better" feature section, "More than project management" three-up, "Trusted by teams big and small" proof band, latest news cards, closing CTA with work-email signup field.
3. Industry or solution landing page (/industries/professional-services, /solutions/devops, /teams/hr): hero with flat illustration, tabbed capability explorer with screenshot, four-up template cards, integration logo grid (4 x 2), full-width coloured band with a 3 x 2 icon feature grid, testimonial carousel (logo panel plus quote, 1 of N counter), analyst recognition band, "Secure & compliant" strip, resources cards, closing CTA band. This is the closest template to a consulting service page.
4. Customers index (/customers): hero, keyword search ("Search customer stories"), filter buttons (Solution, App, Industry, More Filters), story cards with person name, "Load more stories" button, logo wall.
5. About (/company): hero, four-up stat cards, horizontal history timeline (1998, 2001, ...), two-up feature cards (team, community), values split layout, dark culture band, two-up cards for pledge, foundation and careers.
6. Contact (/company/contact): hero ("Our teams are here to help"), three support-route cards (technical support, billing, product advice), office list with city headings.
7. Enterprise (/enterprise): own sticky sub-navigation header, hero with analyst badge, capability rows, "Trusted by over 80% of the Fortune 500" logo band, two-up platform panels, trust centre and roadmap links, services and partners band, closing CTA.
8. Trust (/trust): hero, four trust pillars (security, compliance, privacy, AI governance), resource cards, customer quotes, support routes, closing CTA.
9. Partners (/partners): hero, customer story, events and awards cards, partner programme section.
10. Guide article (/agile/scrum): topic menu of sibling guides at the top, long-form H2/H3 article, author byline.
11. Blog (/blog): topic and app category navigation, featured posts, "Latest by topic" lists, newsletter signup (email field, "Subscribe", "Sign up now"), "Load More".
12. Resource libraries (/whitepapers, /webinars): hero, keyword search and "Show all" filter on whitepapers, Featured and Most Popular groupings on webinars.
13. 404: header, "Sorry, the page you're looking for cannot be found", links to homepage, help and search, footer.

## Navigation

Header (sticky, about 72px tall, white): logo, five mega-menu triggers (Products, AI, Solutions, Why Atlassian, Resources) plus Enterprise, search icon, Sign in, primary pill CTA ("Get Jira free"). Each mega menu is a multi-column panel with a title and one-line description per item, grouped under small uppercase labels, and a promoted card on the right. The home page carries 121 header links. An announcement bar sits above the header on some pages and is dismissible.

Enterprise pages swap in a second sticky sub-navigation bar for in-page sections.

Mobile (tested at 390px): a "Toggle Menu" button opens a full-screen white menu with a search field at the top, an uppercase group label, and each top-level item as a row with a chevron that drills into a sub-list. Screenshot: `analysis/raw/shots/atlassian_mobile_menu.png`.

Footer: four link columns (Company, Products, Resources, Learn), then legal row (Copyright, Privacy policy, Your privacy choices, Terms, Trust Center, Impressum) and a language selector.

Breadcrumbs: not used on marketing pages; used on guide and documentation articles.

URL patterns: short, lowercase, hyphenated, nested by intent (`/industries/professional-services`, `/company/contact`, `/customers/<company>`). No query-string routing for content pages.
