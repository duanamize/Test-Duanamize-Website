import { test as base, expect, type Page } from "@playwright/test";

const CONSENT_KEY = "dgs-consent-v1";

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
    await provide(page);
  },
});

export { expect, CONSENT_KEY };
