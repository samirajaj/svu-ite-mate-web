import { test, expect } from "@playwright/test";

for (const lang of ["ar", "en"]) {
  test(
    lang + " screenshot tabs support keyboard navigation and localized images",
    async ({ page }) => {
      const ar = lang === "ar";
      await page.setViewportSize({ width: 320, height: 820 });
      await page.goto("/" + lang);
      const region = page.locator("#preview");
      await region.scrollIntoViewIfNeeded();
      const tabs = region.getByRole("tab");
      await expect(tabs).toHaveCount(2);
      await tabs.first().focus();
      for (const key of ["schedule", "import"]) {
        if (key === "import")
          await page.keyboard.press(ar ? "ArrowLeft" : "ArrowRight");
        const tab = tabs.nth(key === "import" ? 1 : 0);
        await expect(tab).toHaveAttribute("aria-selected", "true");
        const image = region.getByRole("tabpanel").getByRole("img");
        await expect(image).toBeVisible();
        await expect(image).toHaveAttribute(
          "alt",
          ar ? /[\u0600-\u06FF]/ : /[a-z]/,
        );
        await expect(image).toHaveAttribute(
          "src",
          new RegExp(key + "-" + lang + "\\.png"),
        );
        await expect
          .poll(() =>
            image.evaluate((node: HTMLImageElement) => node.naturalWidth),
          )
          .toBeGreaterThan(0);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
      }
    },
  );
}
