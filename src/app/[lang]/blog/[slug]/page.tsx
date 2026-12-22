import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";
import { BackLink } from "@/components/layout/BackLink";
import { DetailPager, PAGER_BACK_LINK } from "@/components/layout/DetailPager";
import { PageShell } from "@/components/layout/PageShell";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { ArticleHeroCard } from "@/components/blog/ArticleHeroCard";
import { ArticleShare } from "@/components/blog/ArticleShare";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
  getArticleBySlug,
  getArticleNeighbors,
  getArticleSlugs,
} from "@/lib/articles";
import { ARTICLES_ANCHOR } from "@/lib/output/config";
import {
  articleTitleTransitionName,
  outputImageTransitionName,
} from "@/lib/output/transition";
import { formatYearMonthDay } from "@/lib/date";
import { DICT } from "@/lib/i18n/dictionary";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { localePath } from "@/lib/i18n/paths";
import { blogPostingJsonLd } from "@/lib/json-ld";
import { getT } from "@/lib/i18n/server";

/**
 * 自前記事の詳細。本文の情報源は content/articles/<slug>.md。
 *
 * dynamicParams はあえて固定しない (既定の true のまま)。
 *
 * 当初は false にしていた ── 本文の画像の寸法を public/ の実ファイルから読む
 * のに、public/ は Vercel のサーバー関数バンドルに入らない (CDN が配る) ため。
 * だがこの心配は実際には起きない: 未知の slug は記事が引けず notFound() に
 * 落ちるので画像を読む手前で終わり、既知の slug はビルド時に焼かれている。
 * next.config.ts が public/articles/** も同梱するので、仮に実行時に描いても読める。
 *
 * false のままだと dev で困る。generateStaticParams の結果は再コンパイルまで
 * 据え置かれるので、studio で保存した直後の数秒間、書いたばかりの記事が
 * 404 になる ── 書いてすぐ見に行く動線そのものに当たる。
 * (条件式にはできない。Next は静的な boolean リテラルしか受け付けない)
 */

/** lang はルートレイアウトの generateStaticParams から合成される。 */
export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  // 記事は日本語単言語なので、ja / en に同じ文字列を入れる。
  const title = { ja: article.title, en: article.title };
  const metadata = await buildPageMetadata({
    path: `/blog/${slug}`,
    title,
  });

  // 下書きは URL を知っていれば読めるが、検索には出さない。
  return article.draft ? { ...metadata, robots: { index: false } } : metadata;
}

export default async function ArticlePage({
  params,
}: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const { locale, t } = await getT();
  const url = localePath(locale, `/blog/${slug}`);

  // 記事は 1 本しか無いうちは前後が両方 undefined になり、ページャは中央の
  // 「ほかの記事も見る」だけになる。タイトルに t() を通さないのは、
  // 記事だけ日本語単言語だから (lib/articles/types.ts)。
  const { prev, next } = getArticleNeighbors(slug);
  const toPagerLink = (neighbor: typeof prev) =>
    neighbor && {
      href: localePath(locale, `/blog/${neighbor.slug}`),
      label: neighbor.title,
    };

  return (
    <PageShell>
      <JsonLdScript data={blogPostingJsonLd(article, locale)} />
      <article>
        <div className="mb-6 flex items-center justify-between gap-4">
          {/* 直リンクで来たときの行き先も、ページャと同じく「書いた記事」の
              見出し。名乗りが「記事一覧」なので、登壇資料から始めない。 */}
          <BackLink
            href={`${localePath(locale, "/output")}#${ARTICLES_ANCHOR}`}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-accent"
            elsewhere={
              <>
                <ArrowLeft size={16} />
                {t(DICT.common.back)}
              </>
            }
          >
            <ArrowLeft size={16} />
            {t(DICT.blog.back)}
          </BackLink>

          {/* 読んでいて直したくなったらそのまま studio へ渡る導線。dev だけ。
              本番では studio 自体が notFound() になるので出さない。 */}
          {process.env.NODE_ENV !== "production" && (
            <Link
              href={localePath(locale, `/studio/${slug}`)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Pencil size={14} />
              編集
            </Link>
          )}
        </div>

        <ArticleHeroCard
          title={article.title}
          transitionName={outputImageTransitionName(url)}
          titleTransitionName={articleTitleTransitionName(url)}
          meta={
            <>
              <time dateTime={article.publishedAt}>
                {formatYearMonthDay(article.publishedAt)}
              </time>
              {article.draft && (
                <span className="rounded-xl border border-current px-2">
                  {t(DICT.blog.draft)}
                </span>
              )}
            </>
          }
        />

        <ArticleBody markdown={article.markdown} locale={locale} />
      </article>

      <ArticleShare slug={slug} title={article.title} />

      <DetailPager
        prev={toPagerLink(prev)}
        next={toPagerLink(next)}
        ariaLabel={t(DICT.aria.pager)}
        back={
          // 頂上ではなく「書いた記事」の見出しへ着地させる。/output は
          // 登壇資料が先頭にあり、「記事」と名乗って着地が Talks から
          // 始まると噛み合わないため。
          <Link
            href={`${localePath(locale, "/output")}#${ARTICLES_ANCHOR}`}
            className={PAGER_BACK_LINK}
          >
            {t(DICT.blog.otherArticles)}
          </Link>
        }
      />
    </PageShell>
  );
}
