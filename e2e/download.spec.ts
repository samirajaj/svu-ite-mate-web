import { expect, test } from "@playwright/test";
const owner = "https://github.com/samirajaj";
const release = owner + "/svu-ite-mate/releases/latest";
const download = release + "/download/SVU-ITE-Mate.apk";

test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 740 } });
for (const lang of ["ar", "en"]) {
  test(
    lang + " serves the latest APK and project links without JavaScript",
    async ({ page }) => {
      for (const route of ["/" + lang, "/" + lang + "/centers"]) {
        await page.goto(route);
        const footer = page.getByRole("contentinfo");
        for (const url of [
          owner,
          download,
          "https://svu-ite-mate.vercel.app",
        ]) {
          const link = footer.locator('a[href="' + url + '"]');
          await expect(link).toHaveCount(1);
          await expect(link).toHaveAccessibleName(/.+/);
          await expect(link).toBeVisible();
        }
        if (route.endsWith("centers")) continue;
        const link = page.locator('[itemprop="downloadUrl"]');
        await expect(link).toHaveAttribute("href", download);
        await expect(link).toContainText("APK");
        await expect(link).toBeInViewport();
        await expect(
          page.locator('#questions a[href="' + release + '"]'),
        ).toHaveCount(1);
      }
    },
  );
}
