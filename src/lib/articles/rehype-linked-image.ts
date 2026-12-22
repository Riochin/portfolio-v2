import { visit } from "unist-util-visit";
import type { Root } from "hast";

/**
 * リンクの中の画像 (`[![](...)](url)`) に `data-linked` を付ける。
 *
 * 本文の画像は押すと拡大するボタンになるが、`<a>` の中に `<button>` は
 * 入れられず、押してもリンク先へ行けなくなる。コンポーネントからは親が
 * 見えないので、木を見て回れるここで印を付けて MarkdownImage に知らせる。
 */
export function rehypeLinkedImage() {
  return (tree: Root) => {
    visit(tree, { type: "element", tagName: "a" }, (link) => {
      visit(link, { type: "element", tagName: "img" }, (image) => {
        image.properties.dataLinked = "true";
      });
    });
  };
}
