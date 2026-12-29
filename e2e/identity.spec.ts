import { test, expect } from "@playwright/test";

test("the light theme is the default even on a dark device", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveClass(/light/);
  await expect(page.locator("html")).toHaveCSS("scrollbar-width", "none");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  const top = page.getByRole("link", { name: "العودة إلى الأعلى" });
  await page.keyboard.press("End");
  await expect(top).toBeInViewport();
  await top.focus();
  await expect(page.getByRole("tooltip")).toHaveText("العودة إلى الأعلى");
  await page.keyboard.press("Enter");
  await expect(page.locator("#top")).toBeInViewport();
  await page.getByRole("button", { name: "المظهر الداكن" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});
for (const lang of ["ar", "en"]) {
  test(lang + " hero actions and student-facing content", async ({ page }) => {
    await page.goto("/" + lang);
    await expect(page.locator("main")).not.toContainText(
      /بيانات تجريبية|وهمية|محاكي|قيد التطوير|fictional|emulator|in development|sample course/i,
    );
    const hero = page.locator("main > section").first();
    await expect(hero.locator("img")).toHaveAttribute(
      "src",
      "/images/campus.webp",
    );
    for (const width of [320, 360, 390, 430, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const links = hero.getByRole("link");
      const [a, b] = await Promise.all([
        links.first().boundingBox(),
        links.last().boundingBox(),
      ]);
      expect(a?.y).toBe(b?.y);
      expect(
        await links.evaluateAll((els) =>
          els.every((el) => el.scrollWidth <= el.clientWidth + 1),
        ),
      ).toBe(true);
    }
  });
}
