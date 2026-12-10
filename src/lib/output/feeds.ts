import { fetchSpeakerDeckItems } from "./speakerdeck";
import { fetchZennItems } from "./zenn";
import { fetchQiitaItems } from "./qiita";
import type { OutputItem, OutputSource } from "./types";

/** /output のどちらの列に並べるか。 */
export type OutputCategory = "talks" | "articles";

/**
 * 外部サービスのフィード 1 つ。
 *
 * index.ts はこの形だけを知っていて、Speaker Deck か Zenn かは気にしない。
 * サービスを足すときは fetch 関数を書いて createOutputFeeds() に 1 行足すだけで、
 * index.ts (getOutputItems / getRecentOutputs) は変えなくてよい。
 */
export interface OutputFeed {
  readonly source: Exclude<OutputSource, "self">;
  readonly category: OutputCategory;
  fetch(): Promise<OutputItem[]>;
}

/** 使う外部フィードを作って返す。新しいサービスはここに足す。 */
export function createOutputFeeds(): readonly OutputFeed[] {
  return [
    { source: "speakerdeck", category: "talks", fetch: fetchSpeakerDeckItems },
    { source: "zenn", category: "articles", fetch: fetchZennItems },
    { source: "qiita", category: "articles", fetch: fetchQiitaItems },
  ];
}
