import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PROFILE_PHOTO_TRANSITION_NAME } from "@/components/about/profilePhotoTransition";
import { MoreButton } from "@/components/buttons/MoreButton";
import { HeroSection } from "@/components/hero/HeroSection";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { CARD_CLASS } from "@/components/layout/cardClass";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { OutputTile } from "@/components/output/OutputTile";
import { WorkTile } from "@/components/works/WorkTile";
import { toWorkGridItem } from "@/components/works/toWorkGridItem";
import { getHomeWorks } from "@/data";
import { ABOUT } from "@/data/about";
import { SITE } from "@/data/site";
import { formatPeriodOrDay } from "@/lib/date";
import { homeJsonLd } from "@/lib/json-ld";
import { DICT } from "@/lib/i18n/dictionary";
import { getT } from "@/lib/i18n/server";
import { localePath } from "@/lib/i18n/paths";
import { getRecentOutputs } from "@/lib/output";
import { ARTICLES_ANCHOR } from "@/lib/output/config";
import { formatPublishedAt } from "@/lib/output/format";
import { articleTitleTransitionName } from "@/lib/output/transition";
import { MorphText } from "@/components/tiles/MorphText";
import type { OutputItem } from "@/lib/output/types";

/**
 * トップの文字だけのリストの見た目。日付列は Recent articles が使い、日までの
 * 幅 ("2026.10.15") で固定する (Experience は期間を出すので、列幅は別に持つ)。
 *
 * リンクは Experience と Recent articles で共通。下線で示す ── Experience は
 * リンクのある行と無い行が混ざるので、下線があればリンク、という 1 つの決まりに
 * しておく。
 */
const LIST_DATE_CLASS = "w-20 shrink-0 tabular-nums text-muted-foreground";
const LIST_LINK_CLASS =
  "underline decoration-muted-foreground/50 underline-offset-4 transition-opacity hover:opacity-70";

/**
 * トップに出す登壇・記事の件数。記事はタイトルだけで人柄が伝わる最小限。
 * 登壇はサムネイルのタイルで Featured works と同じ並び (xl で 1 段、
 * それ未満は 2 列 x 2 段) にするので、穴があかない 4 件。
 */
const RECENT_COUNTS = { talks: 4, articles: 3 };

export default async function Home() {
  const { locale, t } = await getT();
  const works = getHomeWorks().map((work) => toWorkGridItem(work, locale, t));
  const { talks, articles } = await getRecentOutputs(locale, RECENT_COUNTS);

  return (
    <>
      <JsonLdScript data={homeJsonLd(locale)} />
      <main className="w-full flex-1">
        {/* ヒーローはちょうど 1 画面。プロフィールと作品はその下に続く。
            min-h ではなく h で閉じる (HeroSection 側がブロックを高さ予算で
            縮めるので、切れるものは無い)。

            天地に余白は入れない。ここを空けると中央が「余白の中の中央」になり、
            ブロックが画面の中央からずれる。固定で載っているもの (モバイルの
            ヘッダー) と下部中央のテーマ切替、挨拶文のぶんは、HeroSection の
            --hero-reserve がブロックを縮めて確保する。

            例外は short (縦 31rem 未満)。中央に据えると上の余りが遊んだまま
            下だけ足りなくなるので、余白で居場所を作る。天は
            モバイルのヘッダー (py-4 + 行 1.875rem)、地は下部中央のテーマ切替
            (bottom-10 の 2.5rem + h-16 の 4rem) にひと呼吸ぶん。

            テーマ切替はこのセクションに置き、スクロールすると一緒に流れる。画面に固定すると
            下のプロフィールや作品に重なる。下端から少し浮かせる (モバイル 4rem、
            rail 3rem)。short は余地が無いので下端寄り (2.5rem) のまま。

            高さは dvh ではなく、外枠が lvh・中身が svh。dvh だとスマホの
            ブラウザのツールバーが出入りするたびにセクションが伸び縮みし、
            下端に吊るしたテーマ切替とスクロールの合図、中央のブロックまで
            上下に揺れる。中身はツールバーが出ている側の高さ (svh) で固定し、
            外枠だけツールバーが隠れた側の高さ (lvh) まで伸ばす。svh だけだと、
            下でツールバーを畳んでからトップに戻ったとき、差のぶん下の
            プロフィールが覗いていた。ツールバーが出ているあいだは、
            外枠の余りがツールバーの裏に隠れるだけ。
            ただし LINE などのアプリ内ブラウザでは svh / lvh まで動くので、
            HeroSection が最初の値を px で測って --hero-h / --hero-lh に止める
            (useFrozenViewportHeight)。測る前は 100svh / 100lvh で描く。
            HeroSection の高さ予算は中身と同じ --hero-h を使う。 */}
        <section
          data-hero-stage
          className="relative h-[var(--hero-lh,100lvh)] overflow-hidden"
        >
          <div className="relative flex h-[var(--hero-h,100svh)] flex-col items-center justify-center px-6 rail:px-0 short:pb-30 max-rail:short:pt-[3.875rem]">
            <HeroSection
              labels={{
                // 挨拶文だけは日本語ロケールでも en を出すので、t() を通さない。
                // ここは意味を運ぶ前に絵の一部で、仮名と漢字は字面の濃さがまちまちな
                // ぶん水平線の上で「文章」として立ってしまうが、ラテン字なら字の高さが
                // 揃って白い帯のまま馴染む。一言の挨拶なので、日本語で来た人も
                // 読み落とすことはない。
                //
                // t() を外したぶん、文書の lang (ja) と中身がずれる。日本語の音で
                // 英文を読み上げられないよう、HeroSection の h1 に lang="en" を
                // 立ててある ── ここを t() に戻すときは、あちらも対で外すこと。
                welcome: DICT.hero.welcome.en,
                closer: t(DICT.hero.closer),
                expand: t(DICT.aria.expandHero),
                close: t(DICT.aria.closeFullscreen),
              }}
            />

            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 rail:bottom-12 short:bottom-10">
              <ThemeToggle ariaLabel={t(DICT.aria.themeToggle)} />
            </div>
          </div>
        </section>

        {/* 海の下は「誰が」「どう来たか」「何を作ったか」「何を話し、書いたか」の順。
            トップは各ページの縮小版を並べる目次ではないので、どれも写真と
            タイトルか 1 行の文字に絞り、詳しくは各ページへ渡す。
            PageShell の列 (左 28% / 右 18%) には合わせず、画面の中央に置いて
            ヒーローと軸を揃える。幅の上限もヒーローと同じ 48rem。rail 以上の左右の
            余白は固定ナビ (left 7% + 幅 137px) に 1.5rem の間を足したぶん。 */}
        <div className="mx-auto w-[min(48rem,calc(100%-3rem))] pb-16 pt-12 rail:w-[min(48rem,calc(86%-274px-3rem))] rail:pt-16">
          <section className={CARD_CLASS}>
            <div className="flex flex-wrap items-center gap-5">
              {/* /about の写真と同じ name。About へ移ると、この丸がそのまま
                  /about の大きな丸へ膨らむ (ブラウザの戻るも MorphHistoryBridge が
                  同じ経路に乗せる)。丸く抜くのは name を持つ要素自身にする
                  (ProfilePhoto と同じ。外で抜くとモーフ中だけ角張る)。 */}
              <ViewTransition
                name={PROFILE_PHOTO_TRANSITION_NAME}
                share="morph"
                default="none"
              >
                <div className="photo-frame h-20 w-20 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={ABOUT.photo.src}
                    alt={t(ABOUT.photo.alt)}
                    width={ABOUT.photo.width}
                    height={ABOUT.photo.height}
                    sizes="80px"
                    className="h-full w-full object-cover"
                  />
                </div>
              </ViewTransition>
              {/* basis は端末の文字を大きくしたとき、写真の下へ送る境目。 */}
              <div className="min-w-0 flex-1 basis-32">
                <h2 className="text-lg font-bold">{SITE.name}</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {t(DICT.home.role)}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-3xl leading-relaxed">{t(ABOUT.summary)}</p>

            <div className="mt-5 flex justify-end">
              <MoreButton href={localePath(locale, "/about")}>
                {t(DICT.home.more)}
              </MoreButton>
            </div>
          </section>

          {/* 道のり。トップしか見ない人にも「どう来た人か」が伝わるよう、
              節目だけを期間と 1 行で並べる。文字は上の紹介文と同じ大きさで、
              行の間に横線を引いて表のように見せる。縦線や丸は打たない ──
              部品が増えるぶん読む手間が増え、見慣れたタイムラインの型にも寄る。
              続きが読める行だけ下線を引いてリンクにする (外部の記事には
              外部リンクの印も付ける)。リンクの見た目は LIST_LINK_CLASS で
              下のリストと共通。期間は幅を取るので、カードが狭いときは
              名前の上に小さく置く (判定はカードの幅)。

              見出しは中身の名前の「経歴」(ページ名の Experience ではなく、
              「主な作品」などと同じ決まり)。 */}
          <section className={`@container mt-5 ${CARD_CLASS}`}>
            <h2 className="text-lg font-bold">{t(DICT.experience.heading)}</h2>
            <ol className="mt-4 divide-y divide-border">
              {ABOUT.journey.map((step) => {
                const external =
                  step.href !== undefined && !step.href.startsWith("/");
                return (
                  <li
                    key={step.text.en}
                    className="py-3 @[28rem]:flex @[28rem]:gap-4"
                  >
                    <p className="shrink-0 text-sm tabular-nums text-muted-foreground @[28rem]:w-40 @[28rem]:text-base">
                      {formatPeriodOrDay(step.period, locale)}
                    </p>
                    {step.href ? (
                      <Link
                        href={
                          external ? step.href : localePath(locale, step.href)
                        }
                        {...(external && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className={LIST_LINK_CLASS}
                      >
                        {t(step.text)}
                        {external && (
                          <ExternalLink
                            size={14}
                            className="ml-1 inline align-[-0.125em] opacity-60"
                          />
                        )}
                      </Link>
                    ) : (
                      <span>{t(step.text)}</span>
                    )}
                  </li>
                );
              })}
            </ol>
            <div className="mt-6 flex justify-end">
              <MoreButton href={localePath(locale, "/experience")}>
                {t(DICT.home.allExperience)}
              </MoreButton>
            </div>
          </section>

          <section className={`@container mt-5 ${CARD_CLASS}`}>
            <h2 className="text-lg font-bold">{t(DICT.home.featured)}</h2>
            {/* 4 件を xl で 1 段、それ未満は 2 列 x 2 段。トップは要約なので
                タイルは写真とタイトルだけにして縦幅を抑える (compact)。
                3 列にはしない (4 件だと最終行に 1 件だけ残る)。
                端末の文字を大きくして幅が足りないときは 1 列。 */}
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 @max-[14rem]:grid-cols-1 xl:grid-cols-4">
              {works.map((work) => (
                <li key={work.slug} className="group">
                  <WorkTile work={work} compact />
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <MoreButton href={localePath(locale, "/works")}>
                {t(DICT.home.allWorks)}
              </MoreButton>
            </div>
          </section>

          {/* 最近の登壇と記事。登壇はサムネイルのタイル、記事は文字だけの
              リスト (理由は RecentOutputSection)。並びは /output と同じく
              登壇が先。フィードが落ちて 0 件ならセクションごと出さない。 */}
          <RecentOutputSection
            title={t(DICT.home.recentTalks)}
            items={talks}
            tiles
            moreHref={localePath(locale, "/output")}
            moreLabel={t(DICT.home.allTalks)}
          />
          <RecentOutputSection
            title={t(DICT.home.recentArticles)}
            items={articles}
            moreHref={`${localePath(locale, "/output")}#${ARTICLES_ANCHOR}`}
            moreLabel={t(DICT.home.allArticles)}
          />
        </div>
      </main>
      {/* フッターはモバイルだけ (PageShell と同じ)。 */}
      <SiteFooter />
    </>
  );
}

/**
 * トップの Recent talks / Recent articles。
 *
 * articles は日付とタイトルだけの 1 行ずつ。talks は tiles で、スライドの
 * 表紙を敷いたタイルにする ── 表紙は 1 枚ずつ見た目が違い、人前で話す
 * 様子も伝わるので、画像にする意味がある。記事の OGP は Zenn の型で
 * どれも似るので、並べても情報が増えず縦に伸びるだけ。
 */
function RecentOutputSection({
  title,
  items,
  moreHref,
  moreLabel,
  tiles = false,
}: {
  title: string;
  items: readonly OutputItem[];
  moreHref: string;
  moreLabel: string;
  tiles?: boolean;
}) {
  if (items.length === 0) return null;

  return (
    <section className={`@container mt-5 ${CARD_CLASS}`}>
      <h2 className="text-lg font-bold">{title}</h2>
      {tiles ? (
        // 並びと大きさは Featured works (compact) に揃える。
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 @max-[14rem]:grid-cols-1 xl:grid-cols-4">
          {items.map((item) => (
            <li key={item.url} className="group">
              <OutputTile item={item} compact />
            </li>
          ))}
        </ul>
      ) : (
        <ol className="mt-6 space-y-2 text-sm">
          {items.map((item) => {
            // 自前記事だけ遷移先がサイト内。別タブに飛ばさず、外部リンクの印も出さない。
            const internal = item.source === "self";
            return (
              <li key={item.url} className="flex flex-wrap gap-x-4">
                <time dateTime={item.publishedAt} className={LIST_DATE_CLASS}>
                  {formatPublishedAt(item.publishedAt)}
                </time>
                {/* 端末の文字を大きくして横に並べられないときは日付の下へ送る。 */}
                <div className="min-w-0 flex-1 basis-32 break-words">
                  <Link
                    href={item.url}
                    {...(!internal && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className={LIST_LINK_CLASS}
                  >
                    {internal ? (
                      <MorphText name={articleTitleTransitionName(item.url)}>
                        {item.title}
                      </MorphText>
                    ) : (
                      item.title
                    )}
                    {!internal && (
                      <ExternalLink
                        size={13}
                        className="ml-1 inline align-[-0.125em] opacity-60"
                      />
                    )}
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      )}
      <div className="mt-6 flex justify-end">
        <MoreButton href={moreHref}>{moreLabel}</MoreButton>
      </div>
    </section>
  );
}
