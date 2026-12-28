import { ViewTransition } from "react";
import { TEXT_MORPH_CLASS, TEXT_MORPH_SHARE } from "./morph";

/**
 * ページをまたいでモーフする文字。MorphFrame の文字版で、枠も切り抜きも持たない。
 * トップの Recent articles と /output のタイルのタイトル、記事の h1 が使う。
 *
 * block なのは、inline のまま折り返すと箱が行ごとに割れて撮れないため。
 */
export function MorphText({
  name,
  children,
}: {
  name: string;
  children: string;
}) {
  return (
    <ViewTransition name={name} share={TEXT_MORPH_SHARE} default="none">
      <span
        data-vt-name={name}
        data-vt-class={TEXT_MORPH_CLASS}
        className="block w-fit"
      >
        {children}
      </span>
    </ViewTransition>
  );
}
