import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const lang of ["ar", "en"]) {
  test(lang + " accessible conversion and navigation", async ({ page }) => {
    const ar = lang === "ar";
    await page.goto("/" + lang);
    await expect(page.locator("html")).toHaveAttribute(
      "dir",
      ar ? "rtl" : "ltr",
    );
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp("/" + lang + "$"),
    );
    for (const width of [320, 360, 390, 430, 768, 1280]) {
      await page.setViewportSize({ width, height: 820 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    const input = page.locator("#source");
    await input.fill("2025-01-01T01:30");
    await expect(page.getByRole("status")).toContainText("Europe/London");
    if (!ar) await expect(page.getByRole("status")).toContainText("22:30");
    await page.getByRole("button", { name: ar ? "مسح" : "Clear" }).click();
    await expect(input).toHaveValue("");
    for (const mode of ["light", "dark"]) {
      if (mode === "dark")
        await page
          .getByRole("button", { name: ar ? "المظهر الداكن" : "Dark mode" })
          .click();
      await expect(page.locator("html")).toHaveClass(new RegExp(mode));
      const scan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        scan.violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
      ).toEqual([]);
    }
    await page.getByRole("link", { name: ar ? "English" : "العربية" }).click();
    await expect(page).toHaveURL(new RegExp(ar ? "/en$" : "/ar$"));
  });
}
