import { createOutputFeeds } from "./feeds";
import { fetchOgImage } from "./ogp";
import { getSelfOutputItems } from "./self";
import type { Locale } from "@/lib/i18n/config";
import type { OutputItem } from "./types";

const byDateDesc = (a: OutputItem, b: OutputItem) =>
  new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

/**
 * フィードがサムネイルを持たなかったぶんだけ、記事ページの og:image で埋める。
 * (Qiita の API は画像を返さないのでここが効く)
 * 1 件 1 リクエストになるが、fetch は revalidate 付きでキャッシュされる。
 */
async function withThumbnails(items: OutputItem[]): Promise<OutputItem[]> {
  return Promise.all(
    items.map(async (item) =>
      item.thumbnail
        ? item
        : { ...item, thumbnail: await fetchOgImage(item.url) },
    ),
  );
}

export type OutputData = {
  talks: OutputItem[];
  articles: OutputItem[];
};

/**
 * 外部フィードを全部取りに行き、category ごとに分ける。
 * どれか 1 つが落ちても他は出す (落ちたものはログだけ残して空扱い)。
 */
async function fetchFeeds(): Promise<OutputData> {
  const feeds = createOutputFeeds();
  const results = await Promise.allSettled(feeds.map((feed) => feed.fetch()));

  const data: OutputData = { talks: [], articles: [] };
  results.forEach((result, i) => {
    if (result.status === "rejected") {
      console.error("[output] source fetch failed:", result.reason);
      return;
    }
    data[feeds[i].category].push(...result.value);
  });
  return data;
}

/**
 * locale を取るのは自前記事のリンク先を組み立てるためだけ。
 * 呼び出し元は /[lang]/output/page.tsx とトップ (getRecentOutputs) だけなので、
 * src/data/ のアクセサ層に課している「同期・ロケール非依存」の制約はここには及ばない。
 */
export async function getOutputItems(locale: Locale): Promise<OutputData> {
  const { talks, articles } = await fetchFeeds();

  const [talksWithThumbnails, articlesWithThumbnails] = await Promise.all([
    withThumbnails(talks),
    withThumbnails(articles),
  ]);

  return {
    talks: talksWithThumbnails.sort(byDateDesc),
    // 自前記事は withThumbnails の「後」に合流させる。前に入れると、
    // サムネイルを持っている扱いにならず fetchOgImage() がビルド中に
    // 自分のサイトを取りに行ってしまう (まだ起動していない)。
    articles: [...articlesWithThumbnails, ...getSelfOutputItems(locale)].sort(
      byDateDesc,
    ),
  };
}

/**
 * トップの Recent talks / Recent articles 用。どちらも新しい順に、counts の件数だけ。
 *
 * サムネイルを出すのは talks だけ (articles は文字だけのリスト)。
 * getOutputItems() を通すと全件ぶん og:image を取りに行くので、ここでは
 * 切り出した talks だけを withThumbnails() に通す。Speaker Deck はフィードが
 * 画像を持っているので、ふだんは追加のリクエストは起きない。
 */
export async function getRecentOutputs(
  locale: Locale,
  counts: { talks: number; articles: number },
): Promise<OutputData> {
  const { talks, articles } = await fetchFeeds();

  return {
    talks: await withThumbnails(talks.sort(byDateDesc).slice(0, counts.talks)),
    articles: [...articles, ...getSelfOutputItems(locale)]
      .sort(byDateDesc)
      .slice(0, counts.articles),
  };
}
