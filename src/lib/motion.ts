import type { CSSProperties } from "react";

/*
 * 曲線の実値。globals.css の --ease-out-* と同じもので、CSS 変数を読めない
 * framer-motion と Web Animations API のために置く。変えるときは両方を直すこと。
 */

/** framer-motion の ease に渡す。 */
export const EASE_OUT_QUINT: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

/** Web Animations API の easing に渡す。 */
export const EASE_OUT_CUBIC = "cubic-bezier(0.33, 1, 0.68, 1)";

/**
 * reveal-rise / reveal-fall を何番目に出すか。style に渡す。
 * 間隔と尺は globals.css の --reveal-stagger / --reveal-duration が持つ。
 *
 * narrowIndex は、1 列のときだけ順番が違うものに渡す。
 */
export function revealAt(index: number, narrowIndex?: number): CSSProperties {
  return {
    "--reveal-index": index,
    ...(narrowIndex !== undefined && { "--reveal-index-sm": narrowIndex }),
  } as CSSProperties;
}

/**
 * 言葉が現れるときの尺と曲線。
 *
 * ヒーローの「近づいてみる」と、ナビのホバーで添える言い換えは、別々の
 * コンポーネントに別々の実装で置かれる。それでも「同じ手で作られている」と
 * 感じられるかは、尺と曲線が完全に一致しているかで決まるので、
 * クラス名 (duration-* / ease-*) に散らさず、ここ 1 箇所だけに持たせる。
 *
 * 曲線は easeOutCubic ── globals.css の reveal-rise と同じもの。立ち上がりが
 * 極端でないぶん、350ms の大半が実際の動きとして読める (easeOutQuint だと
 * 9 割を 150ms で消化してしまい、「出た」ではなく「点いた」に見える)。
 */
export const REVEAL_MS = 350;

/** そのまま style に渡す。transition-* のクラスと併せて使う。 */
export const revealTransition: CSSProperties = {
  transitionDuration: `${REVEAL_MS}ms`,
  transitionTimingFunction: EASE_OUT_CUBIC,
};
