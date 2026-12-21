import { test, expect, CONSENT_KEY } from "./fixtures";

test.describe("cookie consent", () => {
  test("shows on first visit, analytics stays off unless ticked, reopens from footer @mobile", async ({ page }) => {
    await page.goto("/");
    const banner = page.getByRole("dialog", { name: "Cookies on this site" });
    await expect(banner).toBeVisible();

    await banner.getByRole("button", { name: "Customise" }).click();
    await expect(page.getByLabel("Analytics (Google Analytics 4)")).not.toBeChecked();
    await page.getByRole("button", { name: "Save preferences" }).click();
    await expect(banner).toBeHidden();

    const stored = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), CONSENT_KEY);
    expect(stored.analytics).toBe(false);

    await page.reload();
    await expect(banner).toBeHidden();
    await page.getByRole("button", { name: "Cookie settings" }).click();
    await expect(banner).toBeVisible();
    await expect(page.getByLabel("Analytics (Google Analytics 4)")).not.toBeChecked();
  });

  test("accept all stores analytics consent", async ({ page }) => {
    await page.goto("/about/");
    await page.getByRole("button", { name: "Accept all" }).click();
    await expect(page.getByRole("dialog", { name: "Cookies on this site" })).toBeHidden();
    const stored = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), CONSENT_KEY);
    expect(stored.analytics).toBe(true);
  });

  test("makes no third-party requests before consent", async ({ page, baseURL }) => {
    const external: string[] = [];
    page.on("request", (r) => {
      if (!r.url().startsWith(baseURL!) && !r.url().startsWith("data:")) external.push(r.url());
    });
    await page.goto("/", { waitUntil: "networkidle" });
    expect(external).toEqual([]);
  });
});
