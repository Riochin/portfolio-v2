"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { stripLocale } from "@/lib/i18n/paths";
import {
  attachBackMorph,
  startBackMorph,
  yieldBackMorph,
} from "@/components/tiles/backMorph";
import { workImageTransitionName } from "@/components/works/workImageTransition";
import {
  articleTitleTransitionName,
  outputImageTransitionName,
} from "@/lib/output/transition";

/**
 * ブラウザの「戻る/進む」でも画像モーフを走らせるための橋渡し。
 * 対象は一覧・トップ <-> 作品詳細、記事 -> /output・トップ、トップ <-> /about
 * (プロフィール写真)。
 *
 * Next は popstate を ACTION_RESTORE として処理するが、この経路だけは React の
 * transition の外で state を差し替えるため <ViewTransition> が起動せず、画像が
 * ハードカットで入れ替わる (vercel/next.js#94369)。そこでこの組の移動に
 * 限って popstate を横取りし、同じ URL への router.replace() ── リンクを押した
 * ときと同じ経路 ── としてやり直す。
 *
 * 作品・記事の詳細 -> 一覧・トップだけは React のモーフに乗せない。詳細をスクロール
 * して画像が画面の外に出ていると React はペアを作らないので、名前を手で付けて
 * 自前で遷移を始める (tiles/backMorph)。
 *
 * ついでに「どこから来たか」(arrivedFrom) も控える。こちらは works に限らず
 * 詳細ページの「戻る」(BackLink) が全ページで使う。
 *
 * ルートレイアウトに置く。モーフはペアを持つページでしか効かない仕組みだが、下の
 * addEventListener が Next の購読 (AppRouter の useEffect = ハイドレーション後)
 * より先に走らないと横取りできないので、最初のバンドルに入る位置から読み込む。
 */

/** いま居るパス。ロケール接頭辞込み。 */
let currentPath: string | null = null;

/**
 * いまのエントリまでリンクでたどってきたパス。古い順で、末尾が 1 つ前のページ。
 * ロケール接頭辞込み。
 *
 * リンクで来たときだけ伸びる。戻る/進むで着いたときは空にする ── そのエントリの
 * 1 つ前が何かは popstate からは分からない (top -> 詳細 -> about と進んでから
 * 戻ると、直前に居たのは about だが、履歴の 1 つ前は top)。直リンクや
 * リロードで着いたときも空。
 */
let trail: readonly string[] = [];

/** 戻る/進むの行き先。着地の layout effect で trail を決めたら捨てる。 */
let popTarget: string | null = null;

/** 次に着く一覧を「戻ってきた」ではなく「普通に開いた」ものとして描くか。着地で下ろす。 */
let opensListAnew = false;

/** パスごとの最後のスクロール位置。ownsScroll のページはこれを自分で戻す。 */
const scrollByPath = new Map<string, number>();

/**
 * scrollByPath をリロードの向こうへ持ち越す置き場 (タブごと)。
 * ownsScroll のページは履歴エントリの scrollRestoration が manual のままなので、
 * 詳細でリロードしてから戻ると、ブラウザは位置を戻してくれない。
 */
const SCROLL_STORAGE_KEY = "scroll-by-path";

function loadScroll() {
  try {
    const saved = JSON.parse(
      sessionStorage.getItem(SCROLL_STORAGE_KEY) ?? "[]",
    );
    for (const [path, y] of saved) scrollByPath.set(path, y);
  } catch {
    // 読めなければ、位置を知らないものとして動く。
  }
}

function saveScroll() {
  try {
    sessionStorage.setItem(
      SCROLL_STORAGE_KEY,
      JSON.stringify([...scrollByPath]),
    );
  } catch {
    // ストレージが使えない設定では持ち越さない。
  }
}

/** popstate を横取りする関数。Bridge がマウントされている間だけ立つ。 */
let takeOver: ((href: string) => boolean) | null = null;

if (typeof window !== "undefined") {
  loadScroll();
  window.addEventListener("pagehide", saveScroll);
  // 同じ window のリスナは登録順に呼ばれる。ここはモジュール評価時
  // ── ハイドレーションより前 ── なので Next の購読より必ず先に走り、
  // stopImmediatePropagation() で Next 側の復元を止められる。
  // 万一あとから登録されても、Next の復元が普通に走るだけで壊れはしない
  // (モーフが付かない従来の挙動に戻る)。
  window.addEventListener("popstate", (event) => {
    popTarget = window.location.pathname;
    if (takeOver?.(window.location.href)) {
      event.stopImmediatePropagation();
    }
  });
}

function isWorkDetail(path: string): boolean {
  return path.startsWith("/works/");
}

function isArticle(path: string): boolean {
  return path.startsWith("/blog/");
}

/** 詳細 -> そのタイルのあるページの移動なら、両側の MorphFrame の name。 */
function backMorphName(from: string, to: string): string | null {
  const a = stripLocale(from);
  const b = stripLocale(to);
  if (isWorkDetail(a) && hasWorkTiles(b)) {
    return workImageTransitionName(a.slice("/works/".length));
  }
  // 記事のタイルの name は、ロケール接頭辞込みの URL から作っている (OutputTile)。
  if (isArticle(a) && hasArticleTiles(b)) {
    return outputImageTransitionName(from);
  }
  if (isArticle(a) && hasArticleTitles(b)) {
    return articleTitleTransitionName(from);
  }
  return null;
}

/** 作品のタイルを並べていて、詳細と画像モーフのペアを持つページ。
    トップの「作ったもの」も同じ WorkTile なので、一覧と同じ名前を持つ。 */
function hasWorkTiles(path: string): boolean {
  return path === "/works" || path === "/";
}

/** 自前記事のタイルを並べているページ。トップの記事は文字だけなので下の hasArticleTitles。 */
function hasArticleTiles(path: string): boolean {
  return path === "/output";
}

/** 自前記事をタイトルの文字だけで並べているページ。文字どうしがモーフする。 */
function hasArticleTitles(path: string): boolean {
  return path === "/";
}

/** プロフィール写真のモーフのペア。トップの小さな丸と /about の写真。 */
function hasProfilePhoto(path: string): boolean {
  return path === "/" || path === "/about";
}

/** 画像モーフのペアが在る組み合わせ (一覧・トップ <-> 作品、記事 -> /output・トップ、
    トップ <-> /about) か。 */
function isMorphPair(from: string | null, to: string): boolean {
  if (from === null) return false;
  const a = stripLocale(from);
  const b = stripLocale(to);
  return (
    (hasWorkTiles(a) && isWorkDetail(b)) ||
    (isWorkDetail(a) && hasWorkTiles(b)) ||
    // 「進む」で記事へ行くほうは入れない。乗せるには記事のスクロール復元も自分で
    // 持つことになり、本文内リンクで動いた位置まで面倒を見ないといけない。
    (isArticle(a) && (hasArticleTiles(b) || hasArticleTitles(b))) ||
    (a !== b && hasProfilePhoto(a) && hasProfilePhoto(b))
  );
}

/** スクロールの復元を自分で持つページか (= scrollRestoration を manual にする)。 */
function ownsScroll(path: string): boolean {
  const p = stripLocale(path);
  return (
    hasWorkTiles(p) ||
    isWorkDetail(p) ||
    hasArticleTiles(p) ||
    hasProfilePhoto(p)
  );
}

/**
 * `pathname` のページに、サイト内のどこからリンクで来たか。分からなければ null。
 * 詳細ページの「戻る」(BackLink) がこれを見て、履歴を戻るか一覧へ進むかを決める。
 *
 * 行き先の render 中 ── currentPath の更新 (layout effect) より前 ── にも
 * 呼べるよう、その場合は「いま着こうとしている」として計算する。
 */
export function arrivedFrom(pathname: string): string | null {
  if (currentPath !== pathname) {
    return popTarget === pathname ? null : currentPath;
  }
  return trail.at(-1) ?? null;
}

/**
 * いまのページから一覧 `listPath` (ロケール接頭辞なし) まで、履歴を何回戻れば
 * 着くか。前後リンクで詳細から詳細へ渡ってきたぶんを数える。
 *
 * 一覧とのあいだに詳細以外のページが挟まっていたら null。クリック時に呼ぶ前提。
 */
export function stepsBackToList(listPath: string): number | null {
  for (let i = trail.length - 1; i >= 0; i--) {
    const path = stripLocale(trail[i]);
    if (path === listPath) return trail.length - i;
    if (!path.startsWith(`${listPath}/`)) return null;
  }
  return null;
}

/**
 * 詳細から一覧へ進む直前に呼ぶ。サイドバーから開いたときと同じく、
 * タイルの出現アニメを流す。
 */
export function openListAnew(): void {
  opensListAnew = true;
}

/**
 * いま描こうとしている一覧が「詳細から戻ってきた」ものか。
 *
 * 一覧の render 中 ── currentPath の更新 (layout effect) より前 ── に呼ぶ前提。
 * その時点の currentPath はまだ遷移元、つまり詳細ページを指している。
 */
export function isReturningFromWorkDetail(): boolean {
  return isReturningFrom(isWorkDetail);
}

/** 上の記事版。/output のグリッドが呼ぶ。 */
export function isReturningFromArticle(): boolean {
  return isReturningFrom(isArticle);
}

function isReturningFrom(isDetail: (path: string) => boolean): boolean {
  return (
    !opensListAnew && currentPath !== null && isDetail(stripLocale(currentPath))
  );
}

export function MorphHistoryBridge() {
  const router = useRouter();
  const pathname = usePathname();
  const pendingScroll = useRef<number | null>(null);

  // パスの記録とスクロールの復元は layout effect で行う。
  // 復元が view transition のスナップショットより後になると、モーフが
  // 「戻す前のタイルの位置」へ飛んでから画面が跳ねる。
  useLayoutEffect(() => {
    if (currentPath !== pathname) {
      trail =
        popTarget === pathname || currentPath === null
          ? []
          : [...trail, currentPath];
      popTarget = null;
      opensListAnew = false;
      currentPath = pathname;
    }
    if (pendingScroll.current !== null) {
      window.scrollTo(0, pendingScroll.current);
      pendingScroll.current = null;
    }
    // 詳細から戻ってきたなら、タイルに手で名前を付けて自前の遷移を進める。
    // スクロールを戻したあとでないと、戻す前の位置へモーフしてしまう。
    const path = stripLocale(pathname);
    attachBackMorph(hasWorkTiles(path) || hasArticleTiles(path));
  }, [pathname]);

  /* --- ブラウザの履歴スクロール復元を、位置を自分で戻すページ (ownsScroll) でだけ止める ---
     この復元は popstate を配った「次のタスク」で走る。つまり行き先の DOM が
     入る前 ── まだ行き元のページが映っている状態 ── で行き先の位置まで飛ばす
     ので、行き先の方が長いと丈が足りずに丸められ、行き元が一番下まで送られる。
     モーフの「行き」のスナップショットはその位置で撮られるため、画像が画面の
     外から動き出すことになり、動いていないように見える (1 列で縦に長いスマホの
     一覧で顕著。詳細が 700px 以上ずれていた)。
     マイクロタスクで押し戻す・そこで manual にする、はどちらも間に合わない
     (復元はそのあと) ので、そのエントリに居るあいだに切っておくしかない。
     切ったぶんは上の pendingScroll で自分で戻す。 */
  useEffect(() => {
    // 履歴エントリを積むのは AppRouter の effect (親なのでこの後)。先に書くと
    // 1 つ前のエントリの設定を書き換えてしまうので 1 拍待つ。
    const id = setTimeout(() => {
      history.scrollRestoration = ownsScroll(pathname) ? "manual" : "auto";
    }, 0);
    // リロードやタブを閉じるときの復元まで殺す必要はないので戻しておく。
    const toAuto = () => {
      history.scrollRestoration = "auto";
    };
    window.addEventListener("pagehide", toAuto);
    return () => {
      clearTimeout(id);
      window.removeEventListener("pagehide", toAuto);
    };
  }, [pathname]);

  // 着地したときの位置も控えておく (push なら 0、履歴移動なら復元後の位置)。
  // これが無いと「一度もスクロールしなかったページ」の記録が空のままになり、
  // 下の takeOver が横取りを見送ってしまう。
  useEffect(() => {
    scrollByPath.set(pathname, window.scrollY);
  }, [pathname]);

  // scroll イベントの購読は 1 回だけ。pathname ごとに貼り直すと、遷移直後に
  // Next が行う「先頭へ戻す」の分を古いリスナ ── まだ前のページのキーを
  // 掴んでいる ── が拾い、読んでいた位置を 0 で上書きしてしまう。
  // 行き先の記録は layout effect で先に済んでいるので currentPath を見る。
  useEffect(() => {
    const onScroll = () => {
      if (currentPath !== null) scrollByPath.set(currentPath, window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    takeOver = (href) => {
      // 自前の戻りが一覧を待っている最中に次の履歴移動が来たら、先に譲る。
      yieldBackMorph();

      const to = new URL(href).pathname;
      const saved = scrollByPath.get(to);

      // 行き先が ownsScroll のページなら、ブラウザの復元は切ってあるので自分で戻す。
      // (横取りするかどうかとは別。一覧へ普通に戻るだけの移動もここを通る)
      if (ownsScroll(to) && saved !== undefined) {
        pendingScroll.current = saved;
      }

      // 戻す位置を握っていないとき (ストレージが使えないなど) は横取りしない。
      // 自前の replace は DOM の差し替えが 1 テンポ遅れるぶん、位置を戻せないと
      // 「読んでいた場所に帰る」が壊れる。モーフを諦めて Next の復元に任せる。
      if (saved === undefined || !isMorphPair(currentPath, to)) return false;

      const name = currentPath && backMorphName(currentPath, to);
      if (
        name &&
        startBackMorph(name, (transitionTypes) =>
          router.replace(href, { scroll: false, transitionTypes }),
        )
      ) {
        return true;
      }

      router.replace(href, { scroll: false });
      return true;
    };
    return () => {
      takeOver = null;
    };
  }, [router]);

  return null;
}
