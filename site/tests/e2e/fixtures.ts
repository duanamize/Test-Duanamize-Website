import { test as base, expect, type Page } from "@playwright/test";

const CONSENT_KEY = "dgs-consent-v1";
const BASE_URL = "http://localhost:4173";

/** Pre-store an "essential only" choice so the consent banner stays out of the way. */
export async function skipConsent(page: Page) {
  await page.addInitScript((key) => {
    try {
      localStorage.setItem(key, JSON.stringify({ analytics: false, ts: 1 }));
    } catch {
      /* storage blocked */
    }
  }, CONSENT_KEY);
}

export const test = base.extend<{ quietPage: Page }>({
  quietPage: async ({ page }, provide) => {
    await skipConsent(page);
    // Block every request that leaves the local server, so a test can never send a real enquiry
    // or analytics hit. Tests that need Web3Forms register their own route, which wins over this.
    await page.route(
      (url) => url.origin !== new URL(BASE_URL).origin,
      (r) => r.abort(),
    );
    await provide(page);
  },
});

export { expect, CONSENT_KEY };
