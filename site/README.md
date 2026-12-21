# duanamize.org website

Static marketing site for Duanamize Global Services Private Limited. Next.js 16 (App Router) with static export, Tailwind CSS 4, TypeScript. All page text lives in `content/content.json`.

## Requirements

- Node.js 20.9 or newer, npm 10 or newer
- For deployment: an AWS account with S3 and CloudFront, and the AWS CLI configured

## Set up and run locally

From the repository root in PowerShell, enter the `site` directory first. The `package.json` and `.env.example` files are inside that directory.

```powershell
Set-Location .\site
npm install
Copy-Item .env.example .env.local
# Add your Web3Forms key to .env.local (see below).
npm run dev
```

Open http://localhost:3000. Do not enter the README headings or requirement descriptions as PowerShell commands.

## Environment settings (`.env.local`)

| Setting                       | Required | What it does                                                                                                                                                                                                      |
| ----------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_KEY`   | Yes      | Web3Forms access key. Enquiries from the contact form are emailed to the mailbox registered with this key. It is a public client key by design.                                                                   |
| `NEXT_PUBLIC_GA4_ID`          | No       | Google Analytics 4 measurement ID (`G-...`). Loads only after the visitor accepts analytics cookies. Sends `generate_lead`, `email_click`, `phone_click`, `booking_click`, `whatsapp_click` and CTA click events. |
| `NEXT_PUBLIC_CRM_WEBHOOK_URL` | No       | Webhook (for example Zoho Flow or a HubSpot workflow) that also receives every enquiry as JSON. Failures never block the visitor.                                                                                 |
| `NEXT_PUBLIC_SHOW_GAPS`       | No       | `true` shows `[CONTENT NEEDED]` markers. Use for preview builds only.                                                                                                                                             |

## Editing content

1. Open `content/content.json`.
2. Change the text you want. Keep the keys (the words before the colons) as they are.
3. Rebuild (`npm run build`) and deploy.

Where things live:

| Section of the site                                          | Key in content.json                                                                              |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Company details, phone, email, booking link, WhatsApp switch | `site`                                                                                           |
| Home page                                                    | `home`                                                                                           |
| The three service pages                                      | `services` (one entry per service; `slug` is the URL)                                            |
| Services hub heading and programmes table                    | `servicesHub`                                                                                    |
| Approach page                                                | `approach`                                                                                       |
| Engagement models and pricing                                | `engagement`                                                                                     |
| Success stories and case-study pages                         | `caseStudies` (`published: false` keeps a draft off the site; `roi` stays `null` until approved) |
| Industries page                                              | `industries`                                                                                     |
| About page and leadership                                    | `about`                                                                                          |
| Contact page and form wording                                | `contact`                                                                                        |
| Privacy policy and terms                                     | `legal`                                                                                          |

Common edits:

- Booking link: set `site.booking.url` to your Zoho Bookings, Calendly or Microsoft Bookings URL. The "Book Meeting" card then opens it.
- WhatsApp: set `site.whatsapp.enabled` to `true` once +91 99447 19972 is confirmed as a WhatsApp Business number.
- Registered office and CIN: replace `site.registeredOffice`.
- Social links: add entries to `site.social`.
- Images: put new images in `public/images/` and run `python3 scripts/make_images.py` (see below), or replace the existing file with one of the same name and size.

## Images

Responsive WebP versions (480 to 1920 px) and a JPEG fallback are generated for every photo. The list is in `content/images.json`. To add a photo, create `public/images/<name>-<width>.webp` for each width and `public/images/<name>.jpg`, then add an entry to `content/images.json`.

## Build

```bash
npm run build      # writes the static site to ./out
npx serve out      # preview the production build locally
```

## Deploy to AWS (S3 + CloudFront)

One-time setup:

1. Create a private S3 bucket (for example `duanamize-org-site`), with Block Public Access on.
2. Create a CloudFront distribution:
   - Origin: the S3 bucket with Origin Access Control (OAC). Apply the bucket policy CloudFront offers.
   - Viewer protocol policy: Redirect HTTP to HTTPS. Compression: on.
   - Alternate domain names: `duanamize.org` and `www.duanamize.org`, with an ACM certificate in us-east-1.
   - Default root object: `index.html`.
3. Create a CloudFront Function (runtime cloudfront-js-2.0) from `deploy/cloudfront-function.js` and attach it to the default behaviour as a viewer-request function. It serves clean URLs and 301-redirects every old URL (`/success-stories`, `/services?service=...`, `/case-study-details?caseStudy=...`) to the new pages.
4. Create the response headers policy:
   `aws cloudfront create-response-headers-policy --cli-input-json file://deploy/response-headers-policy.json`
   and attach it to the default behaviour. It sets HSTS, a Content Security Policy, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy.
5. Custom error responses: map 403 and 404 to `/404.html` with response code 404.
6. Point DNS (Route 53 or your registrar) for `duanamize.org` and `www` to the distribution.
7. In Web3Forms, allow the domain `duanamize.org` for the access key.

Every release:

```bash
BUCKET=duanamize-org-site DISTRIBUTION_ID=E123ABC ./deploy/deploy.sh
```

The script builds, uploads with long caching for hashed assets and short caching for HTML, and invalidates CloudFront.

AWS Amplify Hosting also works: connect the repository, set the build command to `npm run build`, the output directory to `out`, add the environment settings, and recreate the redirects from `deploy/cloudfront-function.js` as Amplify rewrites and redirects.

After going live, submit `https://duanamize.org/sitemap.xml` in Google Search Console.

## Project layout

```
content/content.json     all page text
content/images.json      responsive image list
src/app/                 one folder per page (Next.js App Router)
src/components/          shared components (header, footer, tabs, carousel, form, consent)
src/lib/                 content loader, consent and analytics helpers
public/images/           logo, photos, share image
deploy/                  CloudFront function, security headers, deploy script
```
