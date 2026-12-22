import type { ReactNode } from "react";
import Image from "next/image";
import { MorphFrame } from "@/components/tiles/MorphFrame";
import { MorphText } from "@/components/tiles/MorphText";
import { SITE } from "@/data/site";
import {
  AVATAR_SIZE,
  CARD_PADDING,
  FOOTER_GAP,
  FRAME,
  STARS,
  TITLE_FONT_SIZE,
  TITLE_LINE_HEIGHT,
  ogSize,
} from "@/lib/article-card";

/** OG 画像の px を、カードの幅に比例する長さに直す。 */
const u = (px: number) => `${((px / ogSize.width) * 100).toFixed(3)}cqw`;

/**
 * 記事の冒頭のカード。OG 画像 (renderArticleOgImage) と同じ見た目を HTML で組み、
 * 中の見出しをページの h1 にする。
 *
 * 画像をそのまま敷かないのは、中身がほぼタイトルだけで、すぐ下の h1 と
 * 同じ文が 2 回並ぶため。/output のサムネイルと transitionName を揃えてあるので、
 * 一覧から開くとサムネイルが広がってこのカードになる。
 *
 * 色はテーマによらず OG 画像と同じ (白いカードと夜空の枠)。ダークモードで面の色に
 * 替えると、白いサムネイルから色が変わりながら広がる。
 */
export function ArticleHeroCard({
  title,
  transitionName,
  titleTransitionName,
  meta,
}: {
  title: string;
  transitionName: string;
  /** トップの文字だけのリストと揃える、タイトルの文字の name。 */
  titleTransitionName: string;
  /** 名前の下の 1 行 (公開日と下書きの印)。 */
  meta: ReactNode;
}) {
  return (
    <div className="@container">
      {/* 高さは min-height で持つ。OG 画像は 4 行で省略するが、h1 は省略
          できないので、長いタイトルではカードのほうを伸ばす。 */}
      <MorphFrame
        name={transitionName}
        className="flex rounded-xl"
        style={{
          minHeight: u(ogSize.height),
          padding: u(FRAME),
          background:
            "linear-gradient(180deg, #070d1e 0%, #070d1e 48%, #bd93e8 100%)",
        }}
      >
        <svg
          aria-hidden
          viewBox={`0 0 ${ogSize.width} ${ogSize.height}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          fill="#ffffff"
        >
          {STARS.map((star) => (
            <circle
              key={`${star.x}-${star.y}`}
              cx={(star.x + star.size / 2).toFixed(1)}
              cy={(star.y + star.size / 2).toFixed(1)}
              r={star.size / 2}
              opacity={star.opacity.toFixed(2)}
            />
          ))}
        </svg>

        <div
          className="relative flex min-w-0 flex-1 flex-col justify-between bg-white"
          style={{
            gap: u(FOOTER_GAP),
            padding: u(CARD_PADDING),
            borderRadius: u(24),
          }}
        >
          <h1
            className="font-bold text-[#171717] [overflow-wrap:anywhere]"
            style={{
              fontSize: u(TITLE_FONT_SIZE),
              lineHeight: TITLE_LINE_HEIGHT,
            }}
          >
            <MorphText name={titleTransitionName}>{title}</MorphText>
          </h1>

          <div className="flex items-center justify-between text-[#6b6560]">
            <div className="flex items-center" style={{ gap: u(20) }}>
              <Image
                src="/profile-og.png"
                alt=""
                width={AVATAR_SIZE}
                height={AVATAR_SIZE}
                className="rounded-full"
                style={{ width: u(AVATAR_SIZE), height: u(AVATAR_SIZE) }}
              />
              <div>
                <p
                  className="font-bold leading-tight tracking-[0.08em]"
                  style={{ fontSize: u(30) }}
                >
                  {SITE.name}
                </p>
                {/* 日付は OG 画像に無い、読むための文字。スマホの幅で
                      潰れないよう、比例で縮めずに下限を置く。 */}
                <div
                  className="flex items-center gap-2 tabular-nums"
                  style={{ fontSize: `max(0.6875rem, ${u(22)})` }}
                >
                  {meta}
                </div>
              </div>
            </div>
            <span
              aria-hidden
              className="font-logo text-[#bd93e8]"
              style={{
                fontSize: u(62),
                lineHeight: 1.2,
                transform: `translateY(${u(10)})`,
              }}
            >
              {SITE.wordmark}
            </span>
          </div>
        </div>
      </MorphFrame>
    </div>
  );
}
