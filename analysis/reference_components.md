# Reference teardown A3: reusable components on atlassian.com

Screenshot references point to files in `analysis/raw/shots/` (full page at 1440px, first screen at 1440px, full page at 390px for each inspected URL). Behaviour notes come from the rendered DOM, computed styles and the mobile test.

| # | Component | Layout (desktop) | Behaviour | Responsive variant | Seen on (screenshot) |
|---|---|---|---|---|---|
| 1 | Announcement bar | Full-width dark strip, text left, link right, close icon | Dismissible | Text wraps, link drops below | www_atlassian_com_1440_fold.png |
| 2 | Header with mega menu | Logo, 5 to 6 menu triggers, search icon, sign-in, primary pill CTA; sticky | Menus open multi-column panels: item title plus one-line description, grouped under small uppercase labels, promo card on the right | Full-screen menu with search, chevron drill-down | atlassian_mobile_menu.png |
| 3 | Sub-navigation bar | Second sticky bar with in-page section links | Highlights the active section | Horizontal scroll | www_atlassian_com_enterprise_1440_fold.png |
| 4 | Centred hero | H1 (about 64px), one-line lead, primary pill plus text-arrow link, product media below | Static | Type steps down, CTAs stack | www_atlassian_com_1440_fold.png |
| 5 | Split hero with illustration | Text left (H1, paragraph), flat illustration right, tinted background | Static | Illustration moves under text | www_atlassian_com_industries_professional_services_1440_fold.png |
| 6 | Logo strip | One row of greyscale logos with faded edges | Appears to scroll as a marquee (logos cut at both edges in the capture) | Scrolls sideways | www_atlassian_com_1440.png |
| 7 | Stat band | Two or four huge numbers with uppercase captions and a source footnote | Static | Stacks vertically | www_atlassian_com_1440.png, www_atlassian_com_company_1440.png |
| 8 | Dark feature band | Near-black full width, text left, illustration right, outlined light pill CTA | Animated illustration with a pause control | Stacks | www_atlassian_com_1440.png |
| 9 | Pill tab switcher | Row of pill tabs, active one tinted with blue border; panel shows text plus image | Click to swap panel content | Tabs scroll horizontally | www_atlassian_com_1440.png |
| 10 | Capability explorer | Tab row over a two-column panel (copy left, screenshot right) | Tab click swaps panel | Single column | www_atlassian_com_industries_professional_services_1440.png |
| 11 | Card grid (4-up) | White cards, image top, small uppercase product label, title, two-line text, 20px radius | Hover shadow (box-shadow transitions measured at 0.125 to 0.25s) | 2-up then 1-up | industries_professional_services (templates) |
| 12 | Logo tile grid | 4 x 2 white tiles with partner logos | Static | 2-up | industries_professional_services (integrations) |
| 13 | Coloured feature band | Full-width brand colour, white 3 x 2 grid of icon, H3, paragraph | Static | 1-up | industries_professional_services (green band) |
| 14 | Testimonial carousel | Card with coloured logo panel left and quote, name, role, story link right; "1/3" counter with arrows | Arrow and dot navigation | Logo panel above quote | industries_professional_services |
| 15 | Customer story carousel | Wide coloured cards with logo and headline | Slide dots, arrows, pause control | Swipe | www_atlassian_com_1440.png |
| 16 | Recognition band | Analyst badges with short captions | Static | Stacks | industries_professional_services, enterprise |
| 17 | Trust strip | Short heading, compliance points, link to trust centre | Static | Stacks | industries_professional_services, trust |
| 18 | Resource cards | Three cards with type label, title, link | Hover state | 1-up | industries_professional_services, trust |
| 19 | History timeline | Horizontal year markers with short text | Static | Vertical list | www_atlassian_com_company_1440.png |
| 20 | Values split | Heading left, list or image right (461/659 grid) | Static | Stacks | www_atlassian_com_company_1440.png |
| 21 | Support-route cards | Three cards with icon, title, text, link | Hover | 1-up | www_atlassian_com_company_contact_1440.png |
| 22 | Office list | City headings with address blocks | Static | 1-up | www_atlassian_com_company_contact_1440.png |
| 23 | Filterable story grid | Search field, filter buttons, cards, "Load more" | Client-side filtering and paging | 1-up | www_atlassian_com_customers_1440.png |
| 24 | Newsletter signup | Email field plus "Subscribe" | Inline validation | Full width | www_atlassian_com_blog_1440.png |
| 25 | Closing CTA band | Centred H2 plus primary pill | Static | Same | most pages |
| 26 | Fat footer | Four link columns, legal row, language selector | Static | Accordion-free stacked columns | all pages |
| 27 | Cookie consent | Bottom banner with "Manage preferences" and "I understand" (OneTrust) | Blocks nothing, remembers choice | Full-width sheet | every page |
| 28 | 404 page | Message plus three recovery links inside normal chrome | Static | Same | www_atlassian_com_this_page_does_not_exist_404_1440.png |

Components most relevant to a consulting firm: 2, 4 or 5, 7, 9 or 10, 11, 13, 14, 16, 17, 19, 21, 22, 25, 26, 27, 28.
