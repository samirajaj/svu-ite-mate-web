import { test, expect } from "@playwright/test";

test.use({
  viewport: { width: 320, height: 760 },
  hasTouch: true,
  reducedMotion: "reduce",
});

for (const lang of ["ar", "en"]) {
  test(
    lang + " quick links work with a keyboard and touch on small screens",
    async ({ page }) => {
      const name = lang === "ar" ? "روابط سريعة" : "Quick links";
      const trigger = page.getByRole("button", { name });
      const panel = page.getByRole("dialog", { name });
      await page.goto("/" + lang);
      await trigger.focus();
      await page.keyboard.press("Enter");
      await expect(panel).toBeVisible();
      await expect(panel.getByRole("link")).toHaveCount(3);
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
      await trigger.tap();
      await panel.locator('a[href="#calculator"]').tap();
      await expect(panel).toBeHidden();
      await expect(page.locator("#calculator")).toBeInViewport();
      await page.goto("/" + lang + "/centers");
      await trigger.tap();
      await expect(panel.getByRole("link")).toHaveCount(4);
      await panel.locator('a[href$="#questions"]').tap();
      await expect(page.locator("#questions")).toBeInViewport();
      await expect(panel).toBeHidden();
    },
  );
}
