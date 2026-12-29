import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  workers: 2,
  use: {
    baseURL: "http://localhost:3407",
    timezoneId: "Europe/London",
    launchOptions: process.env.PLAYWRIGHT_CHROME
      ? { executablePath: process.env.PLAYWRIGHT_CHROME }
      : {},
  },
  webServer: {
    command: "npm run start -- -p 3407",
    url: "http://localhost:3407/en",
    reuseExistingServer: false,
  },
});
