import { test, expect } from "./fixtures";

/** 押すと拡大する画像 (ExpandableImage) を置いているページ。 */
const PAGES = [
  ["about", "/ja/about"],
  ["works の詳細", "/ja/works/off"],
  ["experience", "/ja/experience"],
  ["ブログ本文", "/ja/blog/hackathon-presentation-mindset"],
] as const;

for (const [name, path] of PAGES) {
  test(`${name}の画像を押すと拡大し、Escape でも幕のクリックでも閉じる`, async ({
    page,
  }) => {
    await page.goto(path);
    const trigger = page.getByRole("button", { name: /拡大表示/ }).first();
    const dialog = page.getByRole("dialog");
    await trigger.scrollIntoViewIfNeeded();
    // 出現アニメ (reveal-rise) の途中で測ると、閉じたあとの位置と合わない
    await page.evaluate(() =>
      Promise.all(document.getAnimations().map((a) => a.finished)),
    );
    const before = (await trigger.boundingBox())!;

    await trigger.click();
    // 幕が画面全体を覆う (カードの中に閉じ込められていない)
    const viewport = page.viewportSize()!;
    await expect
      .poll(async () => (await dialog.boundingBox())?.height)
      .toBe(viewport.height);
    const image = (await dialog.getByRole("img").first().boundingBox())!;
    expect(image.height).toBeGreaterThan(before.height);
    expect(image.height).toBeLessThan(viewport.height);
    await expect(
      page.getByRole("button", { name: "拡大表示を閉じる" }),
    ).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    expect(await trigger.boundingBox()).toEqual(before);

    await trigger.click();
    await dialog.click({ position: { x: 5, y: 5 } });
    await expect(dialog).toHaveCount(0);
  });
}
