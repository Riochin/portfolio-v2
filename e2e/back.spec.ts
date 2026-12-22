import type { Locator, Page } from "@playwright/test";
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

/**
 * タイルの出現アニメが終わるまで待つ。スクロール位置を控える前に呼ぶ。
 *
 * click() は、要素が動いているあいだは押さずにやり直し、そのたびに
 * scrollIntoView で画面の端や中央へ寄せる。アニメの途中で押すと、控えたあとに
 * 位置が変わり、サイトが正しく戻していても食い違って見える。
 */
async function waitForReveal(tile: Locator) {
  await expect
    .poll(() =>
      tile.evaluate(
        (el) =>
          document
            .getAnimations()
            .filter(
              (a) =>
                a.playState !== "finished" &&
                (a.effect as KeyframeEffect).target?.contains(el),
            ).length,
      ),
    )
    .toBe(0);
}

/** 一覧をスクロールしてから作品を開く。開く直前の位置を返す。 */
async function openFromList(page: Page): Promise<number> {
  await page.goto("/ja/works");
  const tile = page.locator('main a[href^="/ja/works/"]').nth(3);
  await waitForReveal(tile);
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

/**
 * ブラウザの戻る・「記事一覧に戻る」で、記事の h1 が一覧のタイルの
 * タイトルへ縮む。記事を読み進めて h1 が画面の外に出ていても動くことを確かめたいので、
 * 遷移の両側が揃ったか (group の大きさが変わるか) を直接見る。
 */
for (const via of ["ブラウザの戻る", "記事一覧に戻る"]) {
  test(`記事を読み進めてから${via}で、h1 がタイルのタイトルへモーフして元の位置に帰る`, async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { __morphs: string[][] };
      w.__morphs = [];
      const start = document.startViewTransition?.bind(document);
      if (!start) return;
      document.startViewTransition = ((update: () => Promise<void>) => {
        const transition = start(update);
        transition.ready.then(
          () => {
            for (const animation of document.getAnimations()) {
              const effect = animation.effect as KeyframeEffect;
              if (
                effect.pseudoElement !== "::view-transition-group(back-morph)"
              )
                continue;
              w.__morphs.push(
                effect.getKeyframes().map((k) => String(k.width)),
              );
            }
          },
          () => {},
        );
        return transition;
      }) as typeof document.startViewTransition;
    });

    await page.goto("/ja/output");
    const tile = page.locator('main a[href^="/ja/blog/"]').first();
    await tile.scrollIntoViewIfNeeded();
    // 出現アニメが終わってから押す
    await page.waitForTimeout(1000);
    const y = await scrollY(page);
    expect(y).toBeGreaterThan(100);
    const width = (await tile.locator("[data-vt-class]").boundingBox())!.width;

    await tile.click();
    await expect(page).toHaveURL(/\/ja\/blog\/[^/]+$/);
    const back = page.getByRole("link", { name: "記事一覧に戻る" });
    await expect(back).toBeVisible();
    await page.waitForTimeout(600);

    if (via === "ブラウザの戻る") {
      await page.evaluate(() => window.scrollTo(0, 900));
      await expect.poll(() => scrollY(page)).toBeGreaterThan(500);
      await page.goBack();
    } else {
      await back.click();
    }

    await expect(page).toHaveURL(/\/ja\/output$/);
    await expect
      .poll(async () => Math.abs((await scrollY(page)) - y))
      .toBeLessThan(5);
    await expect(firstTile(page)).not.toHaveClass(/reveal-rise/);

    const morphs = () =>
      page.evaluate(
        () => (window as unknown as { __morphs: string[][] }).__morphs,
      );
    await expect.poll(async () => (await morphs()).length).toBe(1);
    const [from, to] = (await morphs())[0].map(parseFloat);
    expect(from).toBeGreaterThan(width + 50);
    expect(Math.abs(to - width)).toBeLessThan(2);
  });
}

for (const [list, tiles] of [
  ["/ja/works", 'main a[href^="/ja/works/"]'],
  ["/ja/output", 'main a[href^="/ja/blog/"]'],
] as const) {
  test(`詳細でリロードしてから戻っても、${list} の元の位置に帰る`, async ({
    page,
  }) => {
    await page.goto(list);
    const tile = page.locator(tiles).nth(3);
    await waitForReveal(tile);
    await tile.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 100));
    await expect.poll(() => scrollY(page)).toBeGreaterThan(50);
    const y = await scrollY(page);
    await tile.click();
    await expect(page).not.toHaveURL(new RegExp(`${list}$`));

    await page.reload();
    await page.waitForLoadState("networkidle");
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${list}$`));
    await expect
      .poll(async () => Math.abs((await scrollY(page)) - y))
      .toBeLessThan(5);
  });
}

test("トップの最近書いた記事と記事のあいだで、行きも戻りもタイトルの文字がモーフする", async ({
  page,
}) => {
  await withoutWebGL(page);
  await page.addInitScript(() => {
    const w = window as unknown as { __groups: string[] };
    w.__groups = [];
    const start = document.startViewTransition?.bind(document);
    if (!start) return;
    document.startViewTransition = ((update: () => Promise<void>) => {
      const transition = start(update);
      transition.ready.then(
        () => {
          for (const animation of document.getAnimations()) {
            const effect = animation.effect as KeyframeEffect;
            const widths = effect.getKeyframes().map((k) => k.width);
            // 片側しか無い遷移では大きさが変わらない
            if (
              effect.pseudoElement?.startsWith("::view-transition-group(") &&
              new Set(widths).size > 1
            )
              w.__groups.push(effect.pseudoElement);
          }
        },
        () => {},
      );
      return transition;
    }) as typeof document.startViewTransition;
  });
  const groups = () =>
    page.evaluate(() => (window as unknown as { __groups: string[] }).__groups);

  await page.goto("/ja");
  const link = page.locator('main ol a[href^="/ja/blog/"]').first();
  await link.scrollIntoViewIfNeeded();
  await expect.poll(() => scrollY(page)).toBeGreaterThan(100);
  const y = await scrollY(page);

  await link.click();
  await expect(page).toHaveURL(/\/ja\/blog\/[^/]+$/);
  await expect
    .poll(groups)
    .toEqual([expect.stringMatching(/output-image-.*-title\)$/)]);

  // 見出しが画面の外に出るまで読み進めてから戻る
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo(0, 900));
  await expect.poll(() => scrollY(page)).toBeGreaterThan(500);
  await page.goBack();
  await expect(page).toHaveURL(/\/ja$/);
  await expect
    .poll(async () => (await groups()).at(-1))
    .toBe("::view-transition-group(back-morph)");
  await expect
    .poll(async () => Math.abs((await scrollY(page)) - y))
    .toBeLessThan(5);
});
