import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 320, height: 740 }, reducedMotion: "reduce" });
for (const lang of ["ar", "en"]) {
  test(
    lang +
      " checks coursework limits and supports custom weights without persisting marks",
    async ({ page }) => {
      const ar = lang === "ar";
      await page.goto("/" + lang + "#calculator");
      const field = page.locator("#coursework");
      const result = page.getByRole("status");
      await expect(field).toBeEnabled();
      await field.fill(ar ? "١٠٠٫٠١" : "100.01");
      await expect(field).toHaveAttribute("aria-invalid", "true");
      await expect(page.locator("#mark-error")).toBeVisible();
      for (const mark of ["0", "39.99"]) {
        await field.fill(mark);
        await expect(result).toContainText(ar ? "أقل من" : "below 40");
      }
      await field.fill(ar ? "٨٠" : "80");
      await expect(result).toContainText(ar ? "٥٢" : "52");
      const select = page.getByRole("combobox");
      await select.click();
      await page.getByRole("option", { name: /20%/ }).click();
      await expect(result).toContainText(ar ? "٥٥" : "55");
      await select.focus();
      await page.keyboard.press("Enter");
      const options = page.getByRole("option");
      await expect(options.filter({ hasText: /20%/ })).toBeFocused();
      await page.keyboard.press("End");
      await expect(options.last()).toBeFocused();
      await page.keyboard.press("Enter");
      const weight = page.locator("#weight");
      await weight.fill("31");
      await expect(page.locator("#weight-error")).toBeVisible();
      await weight.fill(ar ? "١٥" : "15");
      await expect(result).toContainText(ar ? "٥٦٫٤٨" : "56.48");
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      await expect(page).toHaveURL(new RegExp("/" + lang + "#calculator$"));
      await page.reload();
      await expect(field).toBeEnabled();
      await expect(field).toHaveValue("");
      await expect(select).toContainText("30%");
    },
  );
}
