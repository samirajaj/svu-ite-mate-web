import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";

for (const lang of ["ar", "en"]) {
  test(
    lang + " screenshot tabs support keyboard navigation and localized images",
    async ({ page, request }) => {
      const ar = lang === "ar";
      await page.setViewportSize({ width: 320, height: 820 });
      await page.goto("/" + lang);
      const region = page.locator(
        '[itemtype="https://schema.org/MobileApplication"]',
      );
      await page.locator("#preview").scrollIntoViewIfNeeded();
      const tabs = region.getByRole("tab");
      await expect(tabs).toHaveCount(3);
      await expect(region.getByRole("tablist")).toHaveAttribute(
        "data-variant",
        "line",
      );
      await tabs.first().focus();
      for (const [index, key] of ["schedule", "event", "import"].entries()) {
        if (index > 0)
          await page.keyboard.press(ar ? "ArrowLeft" : "ArrowRight");
        const tab = tabs.nth(index);
        await expect(tab).toHaveAttribute("aria-selected", "true");
        expect((await tab.boundingBox())?.height).toBeGreaterThanOrEqual(44);
        await expect(tab).toHaveCSS("font-weight", "600");
        const image = region.getByRole("tabpanel").getByRole("img");
        await expect(image).toBeVisible();
        await expect(image).toHaveAttribute(
          "alt",
          ar ? /[\u0600-\u06FF]/ : /[a-z]/,
        );
        const optimized = await image.evaluate(
          (node: HTMLImageElement) => node.src,
        );
        const source = new URL(optimized).searchParams.get("url");
        if (!source?.startsWith("/_next/static/media/"))
          throw Error("Expected a versioned local image");
        expect(source).toContain(key + "-" + lang + ".");
        const original = await request.get(source);
        expect(original.ok()).toBe(true);
        const expected = await readFile(
          "public/screens/" + key + "-" + lang + ".png",
        );
        expect((await original.body()).equals(expected)).toBe(true);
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
