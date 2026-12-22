import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

/**
 * 「もっとみる」で現れるタイルの写真を、ボタンが近づいた時点で先に読む。
 * 近づくまでは読まないことと、押しても取り直さないことの両方を見る。
 */
const imageSrc = (url: string) => new URL(url).searchParams.get("url");

/** 届き終えた最適化画像の URL を溜めていく。 */
function watchImages(page: Page) {
  const loaded: string[] = [];
  page.on("requestfinished", (request) => {
    if (request.url().includes("/_next/image")) loaded.push(request.url());
  });
  return loaded;
}

for (const { name, viewport, keepCount } of [
  { name: "2 列以上", viewport: { width: 1280, height: 400 }, keepCount: 5 },
  { name: "1 列", viewport: { width: 375, height: 600 }, keepCount: 3 },
]) {
  test.describe(name, () => {
    test.use({ viewport });

    test("「もっとみる」に近づくと残りの写真を読み、押しても取り直さない", async ({
      page,
    }) => {
      const loaded = watchImages(page);
      await page.goto("/ja/works", { waitUntil: "networkidle" });

      // 押すとボタンの名前が変わるので、一覧のほうを番号で掴んでおく
      const lists = page.locator("main ul");
      const index = await lists.evaluateAll((elements) =>
        elements.findIndex((el) => el.querySelector("button")?.offsetParent),
      );
      const list = lists.nth(index);
      const more = list.getByRole("button");
      const tiles = list.locator("li img");
      const beforeScroll = loaded.map(imageSrc);

      await more.scrollIntoViewIfNeeded();
      await page.waitForLoadState("networkidle");
      await expect
        .poll(() => loaded.length)
        .toBeGreaterThan(beforeScroll.length);
      await page.waitForTimeout(1000);
      const beforeClick = [...loaded];

      await more.click();
      await expect.poll(() => tiles.count()).toBeGreaterThan(keepCount);
      const revealed = await tiles.evaluateAll(
        (images, from) =>
          images.slice(from).map((el) => (el as HTMLImageElement).src),
        keepCount,
      );
      expect(revealed.length).toBeGreaterThan(0);

      for (const src of revealed.map(imageSrc)) {
        expect(beforeScroll, "近づくまでは読まない").not.toContain(src);
        expect(beforeClick.map(imageSrc), "押す前に読み終えている").toContain(
          src,
        );
      }

      await tiles.last().scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const again = loaded
        .slice(beforeClick.length)
        .map(imageSrc)
        .filter((src) => revealed.map(imageSrc).includes(src));
      expect(again, "押しても取り直さない").toEqual([]);
    });
  });
}

for (const { name, width, keepCount } of [
  { name: "2 列以上", width: 1280, keepCount: 5 },
  { name: "1 列", width: 375, keepCount: 3 },
]) {
  test(`「もっとみる」で現れるタイルだけが順に上から降りる (${name})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/ja/works");
    const lists = page.locator("main ul");
    const index = await lists.evaluateAll((elements) =>
      elements.findIndex((el) => el.querySelector("button")?.offsetParent),
    );
    const list = lists.nth(index);

    /** 押した直後に動き出したタイルの番号・出だしの位置・待ち時間。 */
    const open = () =>
      list.evaluate(async (ul) => {
        ul.querySelector("button")!.click();
        await new Promise((resolve) => requestAnimationFrame(resolve));
        return [...ul.children].flatMap((li, i) =>
          li
            .getAnimations()
            .filter((a) => a.playState !== "finished")
            .map((a) => ({
              index: i,
              from: (a.effect as KeyframeEffect).getKeyframes()[0].transform,
              // calc() の誤差で 449.999… になることがある
              delay: Math.round(a.effect!.getTiming().delay!),
            })),
        );
      });

    const settled = () =>
      list.evaluate((ul) =>
        Promise.all(
          ul.getAnimations({ subtree: true }).map((a) => a.finished),
        ).then(() => undefined),
      );
    await settled();

    const first = await open();
    expect(first.length).toBeGreaterThan(0);
    expect(first).toEqual(
      first.map((_, i) => ({
        index: keepCount + i,
        from: "translateY(-20px)",
        // globals.css の --reveal-stagger
        delay: i * 90,
      })),
    );

    // 畳んでからもう一度開いても同じように降りる
    await settled();
    await list.getByRole("button", { name: "とじる" }).click();
    await expect(
      list.getByRole("button", { name: /もっとみる/ }),
    ).toBeVisible();
    await settled();
    expect(await open()).toEqual(first);
  });
}
