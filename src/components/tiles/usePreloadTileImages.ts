import { useEffect, useRef, type RefObject } from "react";
import { getImageProps } from "next/image";
import { SIZES_GRID } from "./Tile";

/** ボタンが画面に入る何 px 手前から読み始めるか。 */
const PRELOAD_MARGIN_PX = 200;

/**
 * 「もっとみる」が画面に近づいたら、押すと現れるタイルの写真を先に読む。
 *
 * 畳んだタイルは DOM に無いか display: none なので、放っておくと押してから
 * 取りに行くことになり、グラデーションの枠へ写真が後乗せされる。
 * Tile と同じ srcset と sizes を渡し、本番の <img> と同じ URL を選ばせる。
 */
export function usePreloadTileImages<T>({
  buttonRef,
  enabled,
  items,
  getKeepCount,
  getImageSrc,
}: {
  buttonRef: RefObject<HTMLButtonElement | null>;
  /** 畳んでいるあいだだけ true。 */
  enabled: boolean;
  items: readonly T[];
  /** いまの画面幅で、畳んだまま見えている件数。 */
  getKeepCount: () => number;
  getImageSrc: (item: T) => string | undefined;
}) {
  // 画像を持ち続けるのは、/_next/image が max-age=0 で返ることがあるため。
  // 手放すとメモリから消え、押したときに再検証の往復が挟まる。
  const preloaded = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const button = buttonRef.current;
    if (!enabled || !button || preloaded.current.length > 0) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        preloaded.current = items
          .slice(getKeepCount())
          .map(getImageSrc)
          .filter((src) => src !== undefined)
          .map(preloadImage);
      },
      { rootMargin: `${PRELOAD_MARGIN_PX}px` },
    );
    observer.observe(button);
    return () => observer.disconnect();
  }, [buttonRef, enabled, items, getKeepCount, getImageSrc]);
}

function preloadImage(src: string): HTMLImageElement {
  const { props } = getImageProps({
    src,
    alt: "",
    fill: true,
    sizes: SIZES_GRID,
  });
  const image = new Image();
  // 画面に出ている写真の邪魔をしない。
  image.fetchPriority = "low";
  // src を先に入れると、srcset で選び直す前に余計な 1 枚を取りに行く。
  image.sizes = props.sizes ?? "";
  image.srcset = props.srcSet ?? "";
  image.src = props.src;
  return image;
}
