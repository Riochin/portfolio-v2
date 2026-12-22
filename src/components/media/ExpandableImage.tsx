"use client";

import {
  addTransitionType,
  startTransition,
  useEffect,
  useId,
  useRef,
  useState,
  ViewTransition,
  type CSSProperties,
  type ViewTransitionClass,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X } from "lucide-react";
import type { ImageRef } from "@/data/types";

/**
 * 開閉のときだけ付ける transition type。サムネイルは切り抜き、拡大後は全体
 * なので、ふつうのモーフ (新旧のクロスフェード) だと 2 枚がずれて二重に写る。
 * .morph-open / .morph-close で全体の画像のほうだけを見せる (globals.css)。
 */
const OPEN_TYPE = "image-open";
const CLOSE_TYPE = "image-close";

/**
 * 押すと画面中央で拡大する画像。About のプロフィール写真、Works の詳細の
 * サムネイル、Experience の写真、ブログ本文の画像が共有する。
 *
 * 演出は Works の一覧タイル -> 詳細 hero と同じ ViewTransition のモーフ。
 * 枠がその場から画面中央へ膨らみ、閉じると同じ道を逆に辿って元の位置に
 * 収まる (globals.css の ::view-transition-group(.morph) を共有しているので、
 * 尺も曲線もブラーも揃う)。幕の出入りは root のクロスフェードが
 * まかなうので、ここで CSS アニメーションは持たない。
 *
 * framer-motion の layoutId ではないのは、親が reveal-rise を持っていて、
 * その CSS の transform が走っている最中の箱をレイアウト投影が測ってしまい、
 * サムネイルが潰れた形で固定されるため。ViewTransition は押した瞬間の
 * 実際の描画位置を撮るので、この問題を踏まない。
 *
 * 開閉は必ず startTransition の中で行う。素の setState では
 * <ViewTransition> が起動せず、拡大がハードカットになる。
 *
 * 同じ name を名乗る要素が 2 つ同時に居ると名前が衝突してモーフごと飛ぶので、
 * 開いている間はサムネイルを描かない。大きさはボタンの箱 (className) が
 * 持つためレイアウトはずれず、空いた枠も幕の裏なので見えない。
 */
export function ExpandableImage({
  image,
  alt,
  transitionName: givenName,
  share = "morph",
  expandLabel,
  closeLabel,
  className,
  style,
  frameClassName = "rounded-xl",
  hoverClassName = "group-hover:scale-[1.03]",
  sizes,
  priority,
  expandedStyle = fitToScreen(image),
  expandedSizes = "100vw",
}: {
  image: Omit<ImageRef, "alt">;
  /** 翻訳済みの代替テキスト。サーバー側で t() を通したものを受け取る。 */
  alt: string;
  /**
   * ページの中で一意な view transition の名前。ほかのページの画像と
   * つなぐときだけ渡す。省けば重ならない名前を自分で振る。
   */
  transitionName?: string;
  share?: ViewTransitionClass;
  expandLabel: string;
  closeLabel: string;
  /** ボタンの箱。サムネイルの大きさと位置、フォーカス枠の角丸を決める。 */
  className: string;
  /** 箱の大きさが画像ごとに変わるとき用。 */
  style?: CSSProperties;
  /** 画像を抜く枠。サムネイルと拡大後の両方に掛かる。 */
  frameClassName?: string;
  /** 押せることの合図の寄り方。 */
  hoverClassName?: string;
  sizes: string;
  priority?: boolean;
  /** 拡大後の枠の大きさ。既定は切り抜かずに画面へ収める。 */
  expandedStyle?: CSSProperties;
  expandedSizes?: string;
}) {
  const id = useId();
  const transitionName = givenName ?? `expandable-image-${id}`;
  const [open, setOpen] = useState(false);
  /** 表示済みのサムネイルの URL。拡大用の画像が届くまで下に敷く。 */
  const [thumbSrc, setThumbSrc] = useState<string>();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const expand = () => {
    const src = triggerRef.current?.querySelector("img")?.currentSrc;
    startTransition(() => {
      addTransitionType(OPEN_TYPE);
      setThumbSrc(src);
      setOpen(true);
    });
  };
  const close = () =>
    startTransition(() => {
      addTransitionType(CLOSE_TYPE);
      setOpen(false);
    });

  // 開いたら閉じるボタンへフォーカスを移し、閉じたら画像へ戻す。
  // キーボードだけで開いた人が、幕の裏のページを辿る羽目にならないように。
  //
  // 戻す側は「一度開いた後か」で絞る。open の初期値も false なので、
  // 素直に書くとページを開いただけで画像へフォーカスが飛び、そこまで
  // スクロールさせられてしまう。
  const hasOpened = useRef(false);
  useEffect(() => {
    if (open) {
      hasOpened.current = true;
      closeRef.current?.focus();
    } else if (hasOpened.current) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const shareClass: ViewTransitionClass = {
    ...(typeof share === "string" ? { default: share } : share),
    [OPEN_TYPE]: "morph morph-open",
    [CLOSE_TYPE]: "morph morph-close",
  };

  // data-vt-name は、作品の詳細から戻るときに名前を手で付ける目印
  // (workBackMorph)。拡大したまま戻っても、その大きさから一覧へ縮む。
  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={expand}
        aria-label={expandLabel}
        style={style}
        className={`group cursor-pointer outline-accent focus-visible:outline-2 ${className}`}
      >
        {/* 角を抜くのは name を持つ要素自身。ボタン側で overflow-hidden して
            いると、スナップショットは抜かれる前の四角い絵になり、モーフの
            あいだだけ角張って見える。 */}
        {!open && (
          <ViewTransition
            name={transitionName}
            share={shareClass}
            default="none"
          >
            <div
              data-vt-name={transitionName}
              className={`photo-frame h-full w-full overflow-hidden ${frameClassName}`}
            >
              <Image
                src={image.src}
                alt={alt}
                width={image.width}
                height={image.height}
                priority={priority}
                sizes={sizes}
                className={`h-full w-full object-cover transition-transform duration-500 motion-reduce:transition-none ${hoverClassName}`}
              />
            </div>
          </ViewTransition>
        )}
      </button>

      {/* 幕は body の直下に出す。Experience のカードのように overflow-hidden や
          @container を持つ親の中だと、fixed でも画面全体を覆えないことがある。 */}
      {open &&
        createPortal(
          /* 幕のどこを押しても閉じる。拡大した画像の上も同じで、閉じ方を
             探させない (ボタンは右上にも置いてある)。

             jsx-a11y からは「非対話要素にクリックだけが付いている」と見えるが、
             キーボードからの閉じ方は上の useEffect の Escape と右上の閉じるボタンで
             足りている (開いた時点でフォーカスもそのボタンへ移している)。幕のクリックは
             マウスの人向けの上乗せなので、ここは抑制する。 */
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt || expandLabel}
            onClick={close}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm"
          >
            <ViewTransition
              name={transitionName}
              share={shareClass}
              default="none"
            >
              <div
                data-vt-name={transitionName}
                style={{
                  ...expandedStyle,
                  background: thumbSrc && `url("${thumbSrc}") center / cover`,
                }}
                className={`photo-frame overflow-hidden ${frameClassName}`}
              >
                <Image
                  src={image.src}
                  alt={alt}
                  width={image.width}
                  height={image.height}
                  sizes={expandedSizes}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </ViewTransition>
            {/* 閉じ方はヒーローの全画面と同じ位置・同じ形にそろえる。 */}
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={closeLabel}
              className="absolute right-6 top-6 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-foreground/10 text-foreground outline-accent outline-offset-2 transition-colors hover:bg-foreground/20 focus-visible:outline-2"
            >
              <X size={22} />
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}

/**
 * 元の縦横比のまま画面に収まる大きさ。右上の閉じるボタンと重ならない置き方が
 * 2 通りあるので、大きくなるほうを採る。
 *
 * - 上下を 5rem ずつ空ける ── 横長の画像とスマホ向け。左右はぎりぎりまで使う
 * - 左右を 6rem ずつ空ける ── 広い画面の縦長の画像向け。上下はぎりぎりまで使う
 *   (上下を空けると、本文に大きく載った縦長の画像が拡大で縮んでしまう)
 */
function fitToScreen({ width, height }: Omit<ImageRef, "alt">): CSSProperties {
  const ratio = (width / height).toFixed(4);
  const belowButton = `min(100vw - 1rem, (100dvh - 10rem) * ${ratio})`;
  const besideButton = `min(100vw - 12rem, (100dvh - 2rem) * ${ratio})`;
  return {
    width: `min(max(${belowButton}, ${besideButton}), 72rem)`,
    aspectRatio: `${width} / ${height}`,
  };
}
