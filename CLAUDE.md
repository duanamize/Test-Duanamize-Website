# Duanamize website

The app lives in `site/` (Next.js 16 static export on Cloudflare Workers). Run every npm command from `site/`. See `site/README.md` for setup and deploy, and `REFACTOR_PLAN.md` for past decisions.

## Commands (from `site/`)
- `npm run format:check && npm run lint && npm run typecheck && npm run test:unit && npm run build && npm run test:e2e` - the full CI gate; all must pass before every commit
- `npm run build` - always build through npm: `postbuild` runs `scripts/fix-export-prefetch.mjs` (a Next 16.4 prefetch-file fix). It exits non-zero when it finds nothing to fix, which means Next has fixed the bug and the script can go.
- `npm run test:e2e` - Playwright against `out/` on port 4173; build first
- `npm run test:unit` - `node --test` on `src/**/*.test.ts` and `deploy/*.test.mjs` (needs Node 22.18 or newer for TypeScript stripping; CI uses Node 24)
- `npx wrangler dev` - test `_headers`, `_redirects` and the Worker locally (`serve` ignores them)

## Gotchas
- Next.js 16 differs from training data: read `site/node_modules/next/dist/docs/` before using a Next API (`site/AGENTS.md`).
- Static export: no `redirects()`, `headers()` or API routes. Headers go in `public/_headers`, redirects in `public/_redirects`, and query-string redirects in `deploy/worker.js`. Data files are route handlers with `export const dynamic = "force-static"` (see `src/app/search-index.json/route.ts`).
- Never add a real page to `run_worker_first` in `wrangler.jsonc`: `_headers` does not apply to Worker responses, so the page would lose its CSP and HSTS. A unit test enforces this.
- Keep the CloudFront files (`deploy/cloudfront-function.js`, `response-headers-policy.json`, `deploy.sh`) in step with the Cloudflare ones.
- The CSP has no external hosts except GA and Web3Forms. Anything new that loads from elsewhere needs a CSP change in both header files.
- `content/content.json` holds all text, and `npm run typecheck` checks it against the types in `src/lib/content.ts`. The root `content/` and `scripts/build_site_content.py` can regenerate it and would overwrite hand edits.
- Lint rule `react-hooks/set-state-in-effect` is on. Derive state during render or use `useSyncExternalStore` (see `features/consent`).
- Web3Forms is on the free plan, which accepts browser submissions only. Do not add server-side form delivery or Turnstile until the upgrade to Pro (see REFACTOR_PLAN Decisions 5).
- Do not bump dependency versions unless asked.
- Prettier ignores `content/`, `public/`, `graphify-out/` and `wrangler.jsonc`. Never format them in bulk.

## Conventions
- Structure: `src/components/{layout,ui,sections}` for shared building blocks and `src/features/<feature>/` for feature code. Import with `@/`.
- Colours: only `@theme` tokens from `src/app/globals.css`. Never use hex in class names.
- Accessibility: keyboard support and ARIA state on every interactive element. Use role-based Playwright locators.
- E2E tests use the `quietPage` fixture (`tests/e2e/fixtures.ts`). It skips the consent banner and blocks all external requests, so mock Web3Forms with `page.route`.
- Commits: one concern each, Conventional Commits, with the CI gate green.
