import { test, expect } from "@playwright/test";
test("both locales expose answers and language links without hydration", async ({
  browser,
  request,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  for (const lang of ["ar", "en"]) {
    const page = await context.newPage();
    await page.goto("http://localhost:3407/" + lang);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#source")).toBeDisabled();
    await expect(page.getByRole("status")).toContainText("JavaScript");
    await expect(page.locator("main")).toContainText("S24");
    await expect(
      page.locator('a[href="https://svuonline.org/ar/news/7835"]'),
    ).toHaveCount(1);
    for (const alternate of ["ar", "en", "x-default"])
      await expect(
        page.locator('link[hreflang="' + alternate + '"]'),
      ).toHaveCount(1);
    const questions = page.locator(
      '[itemtype="https://schema.org/FAQPage"] [itemprop="mainEntity"]',
    );
    await expect(questions).toHaveCount(5);
    for (const question of await questions.all()) {
      await expect(question.locator('[itemprop="name"]')).toBeVisible();
      const answer = question.locator(
        '[itemprop="acceptedAnswer"] [itemprop="text"]',
      );
      await expect(answer).toBeVisible();
      await expect(answer).toHaveText(/.{30,}/);
    }
    await expect(page.locator("main")).toContainText("Exam Time Table");
    await expect(page.locator('a[href$="CHANGELOG.md"]')).toHaveCount(1);
    await page.close();
  }
  await context.close();
  const map = await (await request.get("/sitemap.xml")).text();
  expect(map).toContain("/en</loc>");
  expect(map).toContain("/ar</loc>");
});
