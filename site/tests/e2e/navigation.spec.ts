import { test, expect } from "./fixtures";

test.describe("navigation and page features", () => {
  test("skip link is the first tab stop and jumps to main", async ({ quietPage: page }) => {
    await page.goto("/about/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    expect(await page.evaluate(() => location.hash)).toBe("#main");
  });

  test("services menu opens, navigates, and closes on route change and Escape", async ({ quietPage: page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" }).first();
    const button = nav.getByRole("button", { name: "Services" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");

    await nav
      .getByRole("link", { name: /Process Excellence/ })
      .first()
      .click();
    await page.waitForURL("**/services/process-excellence/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.click();
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("case study filters narrow the list and clear @mobile", async ({ quietPage: page }) => {
    await page.goto("/case-studies/");
    const count = page.getByText(/^Showing \d+ of \d+ success stories$/);
    const total = (await count.textContent())!.match(/of (\d+)/)![1];
    await expect(count).toHaveText(`Showing ${total} of ${total} success stories`);

    await page.getByRole("combobox", { name: "Industry" }).selectOption({ index: 1 });
    await expect(count).not.toHaveText(`Showing ${total} of ${total} success stories`);
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(count).toHaveText(`Showing ${total} of ${total} success stories`);
  });

  test("case study tabs switch with the keyboard", async ({ quietPage: page }) => {
    await page.goto("/case-studies/hospital-excellence-programme/");
    const tabs = page.getByRole("tab");
    await tabs.first().focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("End");
    await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
  });

  test("hero animation plays and can be paused", async ({ quietPage: page }) => {
    await page.goto("/");
    const pause = page.getByRole("button", { name: "Pause animation" });
    await expect(pause).toBeVisible();
    await pause.click();
    await expect(page.getByRole("button", { name: "Play animation" })).toBeVisible();
  });

  test("hero animation stays still for reduced motion", async ({ quietPage: page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => {
      const w = window as unknown as { plays: number };
      w.plays = 0;
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        w.plays++;
        return play.call(this);
      };
    });
    await page.goto("/");
    // Wait for hydration (the effect that would start the video has run once search responds)
    const dialog = page.getByRole("dialog", { name: "Search the site" });
    await expect(async () => {
      await page.getByRole("button", { name: "Search" }).click();
      await expect(dialog).toBeVisible({ timeout: 500 });
    }).toPass();
    await page.keyboard.press("Escape");
    expect(await page.evaluate(() => (window as unknown as { plays: number }).plays)).toBe(0);
    expect(await page.locator("video").evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await expect(page.getByRole("button", { name: "Play animation" })).toBeVisible();
  });

  test("unknown pages show the 404 page with recovery links", async ({ quietPage: page }) => {
    const res = await page.goto("/no-such-page/");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("link", { name: /home/i }).first()).toBeVisible();
  });

  test("pages load without console errors @mobile", async ({ quietPage: page }) => {
    const errors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    for (const path of ["/", "/services/", "/case-studies/", "/contact/"]) {
      await page.goto(path, { waitUntil: "networkidle" });
    }
    expect(errors).toEqual([]);
  });
});
