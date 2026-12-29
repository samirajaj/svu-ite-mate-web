import { defineConfig } from "@playwright/test";
import browser from "./playwright.config";

export default defineConfig(browser, {
  testDir: "./scripts",
  testMatch: "share-images.ts",
  use: {
    viewport: { width: 1200, height: 630 },
    colorScheme: "light",
    reducedMotion: "reduce",
  },
});
