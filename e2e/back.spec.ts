import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

/**
 * 作品の詳細から一覧への帰り方。履歴を戻るのか、一覧へ進むのかを、
 * 一覧で読んでいた位置に帰るか・履歴が伸びるかで見分ける。
 */
const LIST = /\/ja\/works$/;
const DETAIL = /\/ja\/works\/[^/]+$/;

const other = (page: Page) =>
  page.getByRole("link", { name: "ほかの作品も見る" });
/** 一覧の先頭のタイル。普通に開いたときだけ出現アニメのクラスが付く。 */
const firstTile = (page: Page) => page.locator("main ul > li").first();
const scrollY = (page: Page) => page.evaluate(() => window.scrollY);

/**
 * WebGL が無い端末として開かせ、トップのヒーローを静止画にする。
 *
 * CI には GPU が無く、空の描き始めがほかのテストと重なるとメインスレッドが
 * 詰まる。リンクを押しても遷移が済むまで 10 秒かかることがあり、5 秒の待ちを
 * 越えて落ちていた。空そのものは hero.spec.ts が単独で見ている。
 */
async function withoutWebGL(page: Page) {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...rest: unknown[]
    ) {
      if (type.startsWith("webgl")) return null;
      return Reflect.apply(original, this, [type, ...rest]);
    } as typeof original;
  });
}

/** 一覧をスクロールしてから作品を開く。開く直前の位置を返す。 */
async function openFromList(page: Page): Promise<number> {
  await page.goto("/ja/works");
  const tile = page.locator('main a[href^="/ja/works/"]').nth(3);
  await tile.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 200));
  await expect.poll(() => scrollY(page)).toBeGreaterThan(100);
  const y = await scrollY(page);
  await tile.click();
  await expect(page).toHaveURL(DETAIL);
  await expect(other(page)).toBeVisible();
  return y;
}

/** ページャの前後リンクで隣の作品へ移る。 */
async function toNeighbor(page: Page) {
  const before = page.url();
  await page
    .locator("nav", { has: other(page) })
    .locator('a[href^="/ja/works/"]')
    .last()
    .click();
  await expect(page).not.toHaveURL(before);
  await expect(page).toHaveURL(DETAIL);
}

for (const hops of [0, 1, 2]) {
  test(`前後リンクで ${hops} 回渡っても「ほかの作品も見る」で一覧の元の位置に帰る`, async ({
    page,
  }) => {
    const y = await openFromList(page);
    for (let i = 0; i < hops; i++) await toNeighbor(page);

    await other(page).click();
    await expect(page).toHaveURL(LIST);
    await expect
      .poll(async () => Math.abs((await scrollY(page)) - y))
      .toBeLessThan(5);
    await expect(firstTile(page)).not.toHaveClass(/reveal-rise/);
  });
}

test("直リンクで着いたら、渡ったあとも一覧へ進む", async ({ page }) => {
  await page.goto("/ja/works");
  const href = await page
    .locator('main a[href^="/ja/works/"]')
    .first()
    .getAttribute("href");
  await page.goto(href!);
  await toNeighbor(page);
  const length = await page.evaluate(() => history.length);

  await other(page).click();
  await expect(page).toHaveURL(LIST);
  expect(await page.evaluate(() => history.length)).toBe(length + 1);
});

test("トップの年表から開いた作品の「ほかの作品も見る」は、一覧を普通に開いたときの動きで進む", async ({
  page,
}) => {
  await withoutWebGL(page);
  await page.goto("/ja");
  await page.locator('main a[href="/ja/works/off"]').first().click();
  await expect(page).toHaveURL(DETAIL);

  await other(page).click();
  await expect(page).toHaveURL(LIST);
  await expect(firstTile(page)).toHaveClass(/reveal-rise/);
  await expect.poll(() => scrollY(page)).toBe(0);
});
