import { test, expect } from "@playwright/test";

for (const lang of ["ar", "en"]) {
  for (const name of ["home", "centers"]) {
    test(`Render ${name} in ${lang}`, async ({ page }) => {
      const route = name === "home" ? "" : "/centers";
      await page.goto(`/${lang}${route}`);
      const banner = page.locator("main > section").first();
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(
            document.querySelectorAll<HTMLImageElement>(
              "header img, main > section:first-child img",
            ),
            (image) => image.decode(),
          ),
        );
      });
      // Use the live headline and campus photograph without interactive controls.
      await page.locator("[data-share-exclude]").evaluateAll((elements) => {
        for (const element of elements) element.remove();
      });
      await expect(banner.locator("h1")).toBeInViewport({ ratio: 1 });
      await expect(banner).toBeInViewport({ ratio: 1 });
      await page.screenshot({
        path: `public/share/${name}-${lang}.jpg`,
        type: "jpeg",
        quality: 90,
        animations: "disabled",
      });
    });
  }
}
