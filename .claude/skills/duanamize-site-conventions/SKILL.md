---
name: duanamize-site-conventions
description: How to change the duanamize.org website (site/, a Next.js 16 static export on Cloudflare Workers) without breaking content, SEO, accessibility, security headers or CI. Use this whenever you edit anything under site/: page text or content.json, a new page or section, styling or colours, components, the contact form, search, consent/analytics, redirects, headers, wrangler or deploy files, or tests. Use it even for "small" copy or style tweaks, because the content, search index and token rules apply to them too.
---

# Changing the Duanamize site safely

The site is a static marketing site. Nothing runs on a server except a tiny Cloudflare Worker for old URLs, so most mistakes show up only in production: a missing header, a broken redirect, a page left out of search or the sitemap. These steps exist to catch them before then. Work from `site/`.

## 1. Before you write code

- Read `CLAUDE.md` (repo root). For any Next.js API, check `site/node_modules/next/dist/docs/` first. This version differs from older Next.js.
- Static export rules: no `redirects()`, `headers()`, server actions or request-based route handlers. Generate data files with a route handler marked `export const dynamic = "force-static"`.

## 2. Content edits

- All visible text lives in `content/content.json`. Components read it through `@/lib/content`, so wording belongs in the JSON, not in TSX.
- The JSON is type-checked against `src/lib/content.ts` (`npm run typecheck`). If you add a field, add it to the type too.
- Case studies: `published: false` keeps a story off the site, out of search and out of the sitemap.

## 3. Adding or renaming a page

A page has to be visible in several places. Check every one:

1. `src/app/<route>/page.tsx` with `metadata` (title, description, `alternates.canonical`, `openGraph: { images: OG, url }`), using trailing-slash URLs.
2. `src/app/sitemap.ts`: add the path, unless it is a legal page.
3. `src/features/search/build-index.ts`: add an entry (pages use the menu name as the title). The e2e test "every index entry ... points at a real page" checks each URL and `#anchor`.
4. Navigation (`src/components/layout/Header.tsx` and `Footer.tsx`) if it belongs in the menu.
5. Renaming or removing a URL: add 301s, with and without the trailing slash, to `public/_redirects`, and mirror them in `RETIRED` in `deploy/cloudfront-function.js`. `deploy/redirects.test.mjs` checks that targets are live, that no redirect chains into another, and that both files match.
6. Headings must not skip a level. Anchors for sections use `slugify()` from `@/lib/content`.

## 4. Styling

- Use only the `@theme` tokens in `src/app/globals.css` (e.g. `text-ink`, `bg-blue-tint`, `text-tone-purple`). If no token fits, add one there, rather than an arbitrary `[#hex]` class.
- Shared building blocks live in `src/components/{layout,ui,sections}`, feature code in `src/features/<feature>/`. Import with `@/`.

## 5. Accessibility and tests

- Every control must work with the keyboard and expose its state (`aria-expanded`, `aria-selected`, `aria-current`). Motion must respect `prefers-reduced-motion` and have a pause control if it loops.
- Write e2e tests in `tests/e2e/` with the `quietPage` fixture. It pre-stores consent and blocks every external request, so mock Web3Forms with `page.route("https://api.web3forms.com/submit", ...)`. Use role and label locators, not CSS selectors.
- Pure logic gets `node --test` unit tests next to the code (`*.test.ts`, import with the `.ts` extension).
- A test should fail when the feature breaks. Check that the assertion is not already true before the code runs.

## 6. Security, headers and deploy

- Security headers and the CSP live in `public/_headers`. Mirror any change in `deploy/response-headers-policy.json`. A new external origin (script, image, form, fetch) needs a CSP entry there, or it is blocked in production only. Local `serve` and Playwright do not apply `_headers`; check with `npx wrangler dev`.
- `deploy/worker.js` handles only the old query-string URLs. Never list a real page in `run_worker_first` (`wrangler.jsonc`): Worker responses do not get `_headers`, so that page would lose its CSP and HSTS. Redirect maps read own keys only.
- No secrets in the client bundle: `NEXT_PUBLIC_*` values are public. The Web3Forms key is public by design. Anything that must stay secret needs a server, and there is none, so ask first.
- The contact form counts an enquiry as sent only when Web3Forms returns `success: true`. Keep that check, the timeout and the email/phone fallback.
- Analytics loads only after consent (`src/features/consent/`). Do not add trackers outside it.
- Do not bump dependency versions unless asked.

## 7. Finish: the CI gate

Run the gate from `site/`. It is the same as `.github/workflows/ci.yml`:

```bash
npm run format:check && npm run lint && npm run typecheck && npm run test:unit && npm run build && npm run test:e2e
```

Always build with `npm run build`, never `next build`: the `postbuild` prefetch fix must run. Commit one concern at a time with a Conventional Commits message.
