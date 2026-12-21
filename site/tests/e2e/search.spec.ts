import { test, expect } from "./fixtures";

test.describe("site search", () => {
  test("opens from the header, finds a service and navigates with the keyboard @mobile", async ({
    quietPage: page,
  }) => {
    await page.goto("/about/");
    const button = page.getByRole("button", { name: "Search" });
    await button.click();
    const dialog = page.getByRole("dialog", { name: "Search the site" });
    await expect(dialog).toBeVisible();

    const box = dialog.getByRole("combobox", { name: "Search the site" });
    await expect(box).toBeFocused();
    await box.fill("process excel");
    await expect(dialog.getByRole("option").first()).toContainText("Process Excellence");
    await expect(dialog.getByRole("option").first()).toHaveAttribute("aria-selected", "true");

    await box.press("Enter");
    await page.waitForURL("**/services/process-excellence/");
    await expect(dialog).toBeHidden();
  });

  test("Ctrl+K opens it, arrows move the selection, Escape closes and restores focus", async ({ quietPage: page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Search" });
    await button.focus();
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: "Search the site" });
    await expect(dialog).toBeVisible();

    const box = dialog.getByRole("combobox");
    await box.fill("healthcare");
    const options = dialog.getByRole("option");
    await expect(options.nth(1)).toBeVisible();
    await box.press("ArrowDown");
    await expect(options.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(box).toHaveAttribute("aria-activedescendant", (await options.nth(1).getAttribute("id"))!);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("shows a helpful empty state", async ({ quietPage: page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search" }).click();
    const dialog = page.getByRole("dialog", { name: "Search the site" });
    await dialog.getByRole("combobox").fill("zzqx");
    await expect(dialog.getByRole("status")).toContainText("No results");
    await expect(dialog.getByRole("link", { name: "ask us directly" })).toBeVisible();
  });

  test("links to an industry section on the Industries page", async ({ quietPage: page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search" }).click();
    const dialog = page.getByRole("dialog", { name: "Search the site" });
    await dialog.getByRole("combobox").fill("logistics");
    await dialog.getByRole("option", { name: /Industry\s*Logistics/ }).click();
    await page.waitForURL("**/industries/#logistics-shipping");
  });
});
