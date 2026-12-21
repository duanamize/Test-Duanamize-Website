import { defineConfig, devices } from "@playwright/test";

// End-to-end tests against the static export in out/ (run `npm run build` first).
// Web3Forms is mocked in the tests, so no real enquiry is ever sent.
const PORT = 4173;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, grep: /@mobile/ },
  ],
  webServer: { command: `serve out -l ${PORT} --no-port-switching`, port: PORT, reuseExistingServer: !process.env.CI },
});
