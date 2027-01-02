import { test, expect } from "./fixtures";

/**
 * 端末の文字サイズ設定への追随 (<meta name="text-scale">)。
 * 設定そのものは再現できないので、ブラウザの既定の文字サイズを 2 倍にして、
 * スマホの幅で横にはみ出さないことを見る (rem の膨らみ方は同じ)。
 */

test.use({ viewport: { width: 390, height: 844 } });

test("端末の文字サイズに追随すると宣言している", async ({ page }) => {
  await page.goto("/ja");
  await expect(page.locator('meta[name="text-scale"]')).toHaveAttribute(
    "content",
    "scale",
  );
});

for (const locale of ["ja", "en"]) {
  for (const path of ["", "/about", "/works", "/experience", "/output"]) {
    test(`文字を 2 倍にしても横にはみ出さない: /${locale}${path}`, async ({
      page,
    }) => {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Page.setFontSizes", {
        fontSizes: { standard: 32, fixed: 26 },
      });
      await page.goto(`/${locale}${path}`);
      await expect(page.locator("html")).toHaveCSS("font-size", "32px");
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(390);
    });
  }
}
