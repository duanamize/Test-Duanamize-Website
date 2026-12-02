# Enhancement backlog (Phase F)

Benchmarked against what leading consulting and technology firm sites offer and what the atlassian.com reference does. Must-have items are built. Should-have and could-have items are listed for your decision; none of them has been added, because each needs content, an account or a paid service.

## Must have (implemented)

| Item | Purpose | Status | Dependency |
|---|---|---|---|
| Lead capture form with CRM hook | Turn visits into enquiries and push them to your CRM | Built: validation, honeypot spam protection, consent checkbox, success and error states, Web3Forms delivery, optional CRM webhook | Web3Forms key (existing one reused). CRM: a Zoho Flow or HubSpot workflow webhook URL when you choose a CRM |
| Clear service CTAs | One primary action per screen | Built: "Book a consultation" in header, heroes and every closing band; secondary "Send project details" | None |
| Case study pages | Proof for each service | Built: filterable index and five detail pages with six tabs each | None |
| GA4 analytics with conversion events | Measure enquiries and contact clicks | Built: loads only after consent; events generate_lead, email_click, phone_click, booking_click, whatsapp_click, chat_open, CTA clicks | Your GA4 measurement ID |
| Cookie consent | Lawful use of analytics and chat | Built: accept all, essential only, customise; reopen from footer; nothing third-party loads before consent | None |
| Fast contact paths | Let buyers reach you their way | Built: click-to-call, email, live chat (tawk.to, after consent), booking card, WhatsApp route (switched off until confirmed) | Booking link; confirmation that the number is on WhatsApp Business |

## Should have (for your decision)

| Item | Purpose | Effort | Dependency |
|---|---|---|---|
| AI assistant answering from site content | Answer common questions at any hour and capture leads | M | An AI API key and a small hosted endpoint (paid usage); content review of answers |
| Gated resource downloads | Exchange brochures and playbooks for contact details | S | The PDFs (service brochure, Lean Six Sigma playbook); the existing form can gate them |
| Newsletter signup | Stay in touch with prospects who are not ready yet | S | A mailing tool (Zoho Campaigns, Mailchimp or HubSpot) |
| Insights hub (blog) | Search visibility and thought leadership in Lean Six Sigma, AI and process excellence | M | 3 to 6 launch articles, then a steady cadence |
| Testimonial slots on service pages | Proof next to each offer | S | Testimonials you can publish with consent |
| Trust badges for certifications | Credibility for enterprise buyers | S | List of company-level certifications and partner badges with logo permission |

## Could have (for your decision)

| Item | Purpose | Effort | Dependency |
|---|---|---|---|
| ROI or process-readiness self-assessment | Qualify leads and start the conversation with data | M | Agreed scoring model and questions |
| Multilingual site | Reach non-English markets | L | Translations and a decision on languages |
| Personalised CTAs by service interest | Show the most relevant next step to returning visitors | S | Analytics running for a few weeks first |
| Interactive capability map | Show how services combine for an industry | M | Content per industry (see content gaps) |
