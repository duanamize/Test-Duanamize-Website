# Open items after the build (1 Dec 2026)

Your claims register decisions: all published figures kept; blockchain content removed. The full list of changes made to the source text is in `content_changes.md`.

These items are still open. The site works without them; each one is hidden in the live build until supplied (preview builds can show the markers with `NEXT_PUBLIC_SHOW_GAPS=true`).

| Item | Where it shows | What to send | How to add it |
|---|---|---|---|
| Calendar booking link | Contact page "Schedule a Consultation" card (currently scrolls to the form) | Zoho Bookings, Calendly or Microsoft Bookings URL | `site.booking.url` in content.json |
| WhatsApp confirmation | Contact page (route built, switched off) | Confirm +91 99447 19972 is on WhatsApp Business | `site.whatsapp.enabled: true` |
| GA4 measurement ID | Analytics (built, inactive) | `G-...` ID from Google Analytics | `NEXT_PUBLIC_GA4_ID` |
| Registered office address and CIN | Footer | Address and CIN | `site.registeredOffice` |
| Social profile URLs | Footer | LinkedIn and any others | `site.social` |
| Logo vector file | Header, footer, share image | SVG, AI or EPS (only a 143 x 128 PNG exists today) | Replace `public/images/logo.png` |
| Photo of Kalpanadevi Sridharan | About page (initials shown now) | Headshot, at least 400 px square | `public/images/team/`, then `about.leaders[1].photo` |
| Higher-resolution photo of Dr. Selvan C | About page (current file is 108 x 134 px) | Headshot, at least 400 px square | Replace `public/images/team/selvan.png` |
| Company history milestones | About page timeline | Founding year and key milestones | `about.timelineGap` (timeline component to be added) |
| Industry page copy | Industries page | 2-3 problems you solve per industry and typical engagements | `industries.items` |
| Image licences | All photos | Confirm you hold rights to the current site images (they appear AI-generated; three carried a "Grok" mark, which was cropped out) | No change if confirmed |
| Privacy policy update | Privacy page | Your instruction to add the DPDP Act 2023, the cookie banner, GA4 and tawk.to, and form consent | `legal.privacy` |
| Terms jurisdiction | Terms page | Confirm Bangalore courts (office is in Chennai) | `legal.terms` |
