import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

/** 重ねる 2 枚に共通の形。同じ升目に置くので、文字と枠がぴったり重なる。 */
const LAYER_CLASS = [
  "[grid-area:1/1] inline-flex items-center gap-1.5 rounded-xl border px-3 py-1",
  "transition-[clip-path] duration-300 ease-out motion-reduce:transition-none",
].join(" ");

/**
 * カードの続きへ送るボタン。カードの右下に置く。地は透明のまま、罫線と同じ色
 * (border) の枠だけで囲う。右の印は、サイト内なら矢印、外部の記事なら
 * 外部リンクの印 (external。新しいタブで開く)。
 *
 * ホバーとキーボードのフォーカスでは、文字と枠が左から右へアクセント色に変わる。
 * 通常の色とアクセント色の 2 枚を重ね、clip-path で片方を隠しながらもう片方を
 * 開く。色そのものを遷移させないので、途中で文字が中間の灰色にならない。
 * 切り抜きを 1px 外へ広げるのは、端数の位置に置かれたとき枠線が細るのを防ぐため。
 * 閉じる側も同じだけ外で閉じる。端で止めると、隠した枠線が 1 筋にじむ。
 */
export function MoreButton({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const Icon = external ? ExternalLink : ArrowRight;
  return (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="group/more inline-grid rounded-xl text-sm font-medium"
    >
      <span
        className={`${LAYER_CLASS} border-border [clip-path:inset(-1px)] group-hover/more:[clip-path:inset(-1px_-1px_-1px_calc(100%+1px))] group-focus-visible/more:[clip-path:inset(-1px_-1px_-1px_calc(100%+1px))]`}
      >
        {children}
        <Icon size={14} className="shrink-0 opacity-60" />
      </span>
      <span
        aria-hidden
        className={`${LAYER_CLASS} border-accent text-accent [clip-path:inset(-1px_calc(100%+1px)_-1px_-1px)] group-hover/more:[clip-path:inset(-1px)] group-focus-visible/more:[clip-path:inset(-1px)]`}
      >
        {children}
        <Icon size={14} className="shrink-0" />
      </span>
    </Link>
  );
}
