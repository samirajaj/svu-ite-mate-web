import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const lang of ["en", "ar"]) {
  test(
    lang +
      " guide links public listings and keeps the current page across languages",
    async ({ page, request }) => {
      const other = lang === "ar" ? "en" : "ar";
      await page.goto("/" + lang);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      await page.locator('a[href="/' + lang + '/centers"]').click();
      await expect(page).toHaveURL(new RegExp("/" + lang + "/centers$"));
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp("/" + lang + "/centers$"),
      );
      await expect(
        page.locator('link[hreflang="' + other + '"]'),
      ).toHaveAttribute("href", new RegExp("/" + other + "/centers$"));
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("main")).toContainText(
        lang === "ar" ? "كانون الأول" : "December",
      );
      await expect(page.locator('a[href*="/telecenters/"]')).toHaveCount(3);
      await expect(page.locator("main")).toContainText("Telecenter");
      await expect(page.locator("input")).toHaveCount(0);
      for (const width of [320, 360, 390, 430, 768, 1280]) {
        await page.setViewportSize({ width, height: 820 });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
      }
      for (const mode of ["light", "dark"]) {
        if (mode === "dark")
          await page
            .getByRole("button", {
              name: lang === "ar" ? "المظهر الداكن" : "Dark mode",
            })
            .click();
        await expect(page.locator("html")).toHaveClass(new RegExp(mode));
        const report = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        expect(
          report.violations.map((v) => [
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]),
          ]),
        ).toEqual([]);
      }
      await page
        .getByRole("link", { name: lang === "ar" ? "English" : "العربية" })
        .click();
      await expect(page).toHaveURL(new RegExp("/" + other + "/centers$"));
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp("/" + other + "/centers$"),
      );
      await page
        .locator("header")
        .getByRole("link", { name: /ITE Mate/ })
        .click();
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp("/" + other + "$"),
      );
      const sitemap = await (await request.get("/sitemap.xml")).text();
      expect(sitemap).toContain("/" + lang + "/centers</loc>");
    },
  );
}
