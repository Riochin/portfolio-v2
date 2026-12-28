import type { ViewTransitionClass } from "react";

/**
 * 詳細 -> 一覧のブラウザバックに付ける transition type。
 * この戻りだけは React にペアを作らせず、backMorph が名前を手で付ける。
 */
export const BACK_TRANSITION_TYPE = "back-manual";

/**
 * 詳細から一覧へ「進む」ときに付ける transition type (BackLink)。
 * タイルは出現アニメで opacity 0 から始まるので、画像のモーフとは両立しない。
 */
export const LIST_OPEN_TRANSITION_TYPE = "list-open";

/**
 * MorphFrame の share。普段は morph、上の 2 つの type のときだけ none にして
 * React のペアを切る。
 *
 * React は画面外の要素とペアを作らない (詳細をスクロールして画像が外に出て
 * から戻ると、名前を付けたあとで外してしまう) ので、その戻りがパッと切り替わる。
 * 手で付けた名前ならブラウザは画面外でも撮るので、モーフが残る。
 */
export const MORPH_SHARE = {
  [BACK_TRANSITION_TYPE]: "none",
  [LIST_OPEN_TRANSITION_TYPE]: "none",
  default: "morph",
} satisfies ViewTransitionClass;

/** 文字のモーフ (MorphText) の view-transition-class。見た目は globals.css。 */
export const TEXT_MORPH_CLASS = "morph-text";

export const TEXT_MORPH_SHARE = {
  ...MORPH_SHARE,
  default: TEXT_MORPH_CLASS,
} satisfies ViewTransitionClass;
