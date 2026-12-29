import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:4300";

// Uses the installed Google Chrome. To add Safari and Firefox engines, run
// "npx playwright install webkit firefox" and set ALL_BROWSERS=1.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 4,
  forbidOnly: !!process.env.CI,
  use: { baseURL: url, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "phone", use: { ...devices["Pixel 7"], channel: "chrome" } },
    ...(process.env.ALL_BROWSERS
      ? [
          { name: "safari", use: devices["Desktop Safari"] },
          { name: "iphone", use: devices["iPhone 15"] },
          { name: "firefox", use: devices["Desktop Firefox"] },
        ]
      : []),
  ],
  webServer: [
    { command: "node tests/e2e/mail-server.mjs", url: "http://localhost:4301/", reuseExistingServer: false },
    { command: "node tests/e2e/instagram-server.mjs", url: "http://localhost:4302/", reuseExistingServer: false },
    {
      // Builds with the stand-in reels. Run "npm run build" again before "npm start".
      command: "npx next build && npx next start -p 4300",
      url,
      timeout: 180_000,
      reuseExistingServer: false,
      env: {
        EMAIL_PROVIDER: "resend",
        RESEND_API_KEY: "test",
        RESEND_API_URL: "http://localhost:4301/emails",
        EMAIL_FROM: "Website <website@example.com>",
        RATE_LIMIT_MAX: "1000",
        INSTAGRAM_API_URL: "http://localhost:4302",
        INSTAGRAM_ACCOUNT_ID: "100",
        INSTAGRAM_ACCESS_TOKEN: "test-token",
      },
    },
  ],
});
