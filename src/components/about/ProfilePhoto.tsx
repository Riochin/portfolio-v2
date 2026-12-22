import { ExpandableImage } from "@/components/media/ExpandableImage";
import type { ImageRef } from "@/data/types";
import { PROFILE_PHOTO_TRANSITION_NAME } from "./profilePhotoTransition";

/** 拡大したときの一辺。ビューポートからはみ出さない範囲で、顔が見える大きさ。 */
const EXPANDED_SIZE = "min(80vw, 80vh, 30rem)";

/**
 * プロフィール写真。押すと丸いまま画面中央で拡大する (ExpandableImage)。
 * 同じ名前をトップの小さな丸も名乗っているので、トップ <-> /about の
 * 遷移でも写真がつながって動く。
 */
export function ProfilePhoto({
  photo,
  alt,
  expandLabel,
  closeLabel,
}: {
  photo: ImageRef;
  /** 翻訳済みの代替テキスト。 */
  alt: string;
  expandLabel: string;
  closeLabel: string;
}) {
  return (
    <ExpandableImage
      image={photo}
      alt={alt}
      transitionName={PROFILE_PHOTO_TRANSITION_NAME}
      expandLabel={expandLabel}
      closeLabel={closeLabel}
      className="block h-40 w-40 rounded-full outline-offset-4"
      frameClassName="rounded-full"
      hoverClassName="group-hover:scale-[1.06]"
      sizes="160px"
      priority
      expandedStyle={{ width: EXPANDED_SIZE, height: EXPANDED_SIZE }}
      expandedSizes="(max-width: 640px) 80vw, 480px"
    />
  );
}
