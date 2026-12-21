import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const WEB3FORMS = "https://api.web3forms.com/submit";

async function fillValid(page: Page) {
  await page.getByRole("textbox", { name: "Full name" }).fill("Test Person");
  await page.getByRole("textbox", { name: "Work email" }).fill("test@example.com");
  await page.getByRole("textbox", { name: "Company" }).fill("QA Co");
  await page
    .getByRole("group", { name: /Service line/ })
    .getByRole("radio")
    .first()
    .check();
  await page
    .getByRole("textbox", { name: "Message" })
    .fill("Automated test enquiry, please ignore. Long enough description.");
  await page.getByRole("checkbox", { name: /I agree that Duanamize may contact me/ }).check();
}

test.describe("contact form", () => {
  test("shows inline errors, focuses the first field and sends nothing", async ({ quietPage: page }) => {
    let posts = 0;
    await page.route(WEB3FORMS, (r) => {
      posts++;
      return r.fulfill({ json: { success: true } });
    });
    await page.goto("/contact/");
    await page.getByRole("button", { name: "Send" }).click();

    await expect(page.getByText("Enter your full name.")).toBeVisible();
    await expect(page.getByText(/Enter a valid work email/)).toBeVisible();
    await expect(page.getByLabel("Full name")).toBeFocused();
    await expect(page.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
    expect(posts).toBe(0);
  });

  test("posts a valid enquiry and confirms it @mobile", async ({ quietPage: page }) => {
    let body = "";
    await page.route(WEB3FORMS, (r) => {
      body = r.request().postData() ?? "";
      return r.fulfill({ json: { success: true } });
    });
    await page.goto("/contact/");
    await fillValid(page);
    await page.getByRole("button", { name: "Send" }).click();

    await expect(page.getByRole("status")).toBeVisible();
    await expect(page.getByRole("button", { name: "Send another enquiry" })).toBeVisible();
    expect(body).toContain("test@example.com");
    expect(body).toContain("Test Person");
    expect(body).toContain("access_key");
  });

  test("shows the fallback contact details when delivery fails", async ({ quietPage: page }) => {
    await page.route(WEB3FORMS, (r) => r.fulfill({ status: 500, json: { success: false, message: "down" } }));
    await page.goto("/contact/");
    await fillValid(page);
    await page.getByRole("button", { name: "Send" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "Something went wrong" })).toBeVisible();
  });

  for (const [name, reply] of [
    ["Web3Forms rejects it", { status: 200, json: { success: false, message: "Invalid access key" } }],
    ["a proxy returns a page instead of JSON", { status: 200, body: "<html>login</html>", contentType: "text/html" }],
  ] as const) {
    test(`shows the fallback when ${name}`, async ({ quietPage: page }) => {
      await page.route(WEB3FORMS, (r) => r.fulfill(reply));
      await page.goto("/contact/");
      await fillValid(page);
      await page.getByRole("button", { name: "Send" }).click();
      await expect(page.getByRole("alert").filter({ hasText: "Something went wrong" })).toBeVisible();
    });
  }

  test("shows the fallback when the network fails", async ({ quietPage: page }) => {
    await page.route(WEB3FORMS, (r) => r.abort("internetdisconnected"));
    await page.goto("/contact/");
    await fillValid(page);
    await page.getByRole("button", { name: "Send" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "Something went wrong" })).toBeVisible();
  });

  test("silently drops a bot that fills the honeypot", async ({ quietPage: page }) => {
    let posts = 0;
    await page.route(WEB3FORMS, (r) => {
      posts++;
      return r.fulfill({ json: { success: true } });
    });
    await page.goto("/contact/");
    await fillValid(page);
    await page.locator('input[name="botcheck"]').evaluate((el: HTMLInputElement) => {
      el.checked = true;
    });
    await page.getByRole("button", { name: "Send" }).click();
    await expect(page.getByRole("status")).toBeVisible();
    expect(posts).toBe(0);
  });
});
