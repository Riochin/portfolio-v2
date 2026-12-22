import {
  ViewTransition,
  type CSSProperties,
  type ReactNode,
  type ViewTransitionClass,
} from "react";
import { MORPH_SHARE } from "./morph";

/**
 * ページをまたいでモーフする枠。一覧のタイル (Tile)、押すと拡大する画像
 * (ExpandableImage。作品の詳細の画像もこれ)、記事の冒頭のカード
 * (ArticleHeroCard) が使う。中身は何でもよく、別のページに同じ
 * name の枠があれば、遷移のときにその位置と大きさへ滑って広がる。
 *
 * 名前は 2 通りに付く。普段は React の ViewTransition が、詳細 -> 一覧の
 * ブラウザバックだけは backMorph が手で付ける (data-vt-name はその目印)。
 */
export function MorphFrame({
  name,
  share = MORPH_SHARE,
  className = "",
  style,
  children,
}: {
  name: string;
  /** 差し替えるときも MORPH_SHARE を含める (戻りで React のペアを切るため)。 */
  share?: ViewTransitionClass;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <ViewTransition name={name} share={share} default="none">
      <div
        data-vt-name={name}
        className={`photo-frame relative overflow-hidden ${className}`}
        style={style}
      >
        {children}
      </div>
    </ViewTransition>
  );
}
