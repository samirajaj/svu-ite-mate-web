import { test, expect } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("search links, structured content and social images match the visible page", async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const firstUrl = sitemap.match(/<loc>([^<]+)<\/loc>/)?.[1];
  if (!firstUrl)
    throw new Error("Build with SITE_URL before the browser checks.");
  const origin = new URL(firstUrl).origin;
  expect(origin).toMatch(/^https:/);
  for (const lang of ["ar", "en"]) {
    for (const path of ["", "/centers"]) {
      const route = "/" + lang + path;
      await page.goto(route);
      const canonical = origin + route;
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        canonical,
      );
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        "content",
        canonical,
      );
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        /^index, follow/,
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );
      const image =
        "/share/" + (path ? "centers" : "home") + "-" + lang + ".jpg";
      for (const selector of [
        'meta[property="og:image"]',
        'meta[name="twitter:image"]',
      ]) {
        await expect(page.locator(selector)).toHaveAttribute(
          "content",
          origin + image,
        );
      }
      await expect(
        page.locator('meta[property="og:image:alt"]'),
      ).toHaveAttribute("content", lang === "ar" ? /[ء-ي]/ : /SVU/);
      const size = await page.evaluate(async (src) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        return [img.naturalWidth, img.naturalHeight];
      }, image);
      expect(size).toEqual([1200, 630]);
      const entry = sitemap
        .split("<url>")
        .find((item) => item.includes("<loc>" + canonical + "</loc>"));
      for (const alternate of ["ar", "en", "x-default"]) {
        const href =
          origin + "/" + (alternate === "x-default" ? "ar" : alternate) + path;
        expect(entry).toContain(`hreflang="${alternate}" href="${href}"`);
        await expect(
          page.locator(`link[hreflang="${alternate}"]`),
        ).toHaveAttribute("href", href);
      }
      if (path) {
        const centers = page.locator('[itemtype="https://schema.org/Place"]');
        await expect(centers).toHaveCount(3);
        for (const center of await centers.all()) {
          await expect(center.locator('[itemprop="address"]')).toBeVisible();
          await expect(center.locator('[itemprop="url"]')).toHaveAttribute(
            "href",
            /^https:\/\/svuonline\.org\//,
          );
        }
      } else {
        const app = page.locator(
          '[itemtype="https://schema.org/MobileApplication"]',
        );
        await expect(app.locator('[itemprop="name"]')).toHaveText(
          "SVU ITE Mate",
        );
        await expect(app.locator('[itemprop="operatingSystem"]')).toHaveText(
          "Android",
        );
        await expect(app.locator('[itemprop="screenshot"]')).toHaveCount(1);
      }
    }
  }
});
test("the manifest points to the Arabic entry and real icons", async ({
  request,
}) => {
  const response = await request.get("/manifest.webmanifest");
  expect(response.ok()).toBe(true);
  const manifest = await response.json();
  expect(manifest.start_url).toBe("/ar");
  expect(manifest.icons).toHaveLength(2);
  for (const icon of manifest.icons) {
    const source = await request.get(icon.src);
    expect(source.headers()["content-type"]).toBe("image/png");
    const buffer = await source.body();
    expect(buffer.readUInt32BE(16) + "x" + buffer.readUInt32BE(20)).toBe(
      icon.sizes,
    );
  }
});
