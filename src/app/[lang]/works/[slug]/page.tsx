import { ViewTransition } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { DetailPager, PAGER_BACK_LINK } from "@/components/layout/DetailPager";
import { BackLink } from "@/components/layout/BackLink";
import { PageShell } from "@/components/layout/PageShell";
import { InlineText } from "@/components/works/InlineText";
import { TeamMembers } from "@/components/works/TeamMembers";
import {
  WORK_IMAGE_SHARE,
  workImageTransitionName,
} from "@/components/works/workImageTransition";
import { workFacts } from "@/lib/work-meta";
import {
  getExperienceBySlug,
  getSkills,
  getWorkBySlug,
  getWorkNeighbors,
  getWorkSlugs,
} from "@/data";
import type { WorkLinks } from "@/data/types";
import { formatYearMonth } from "@/lib/date";
import { DICT } from "@/lib/i18n/dictionary";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { localePath } from "@/lib/i18n/paths";
import { getT } from "@/lib/i18n/server";

/** lang はルートレイアウトの generateStaticParams から合成される。 */
export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/works/[slug]">) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};

  return buildPageMetadata({
    path: `/works/${slug}`,
    title: work.title,
    description: work.tagline,
  });
}

/**
 * 見出しは 2 段に分ける。概要とふりかえりは本文の節なので、ブログ本文の h2
 * (globals.css の .article-body h2) と同じく一回り大きくして下に線を引く。
 * イベントや技術スタックは「ラベルと値」なので、小さく薄い見出しで軽く見せる。
 */
const SECTION_HEADING =
  "border-b border-border pb-[0.4rem] text-lg leading-normal font-bold";
const LABEL_HEADING = "text-sm font-bold text-muted-foreground";

const LINK_ORDER = [
  "demo",
  "repo",
  "article",
  "slides",
] as const satisfies readonly (keyof WorkLinks)[];

export default async function WorkDetailPage({
  params,
}: PageProps<"/[lang]/works/[slug]">) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const { locale, t } = await getT();
  const related = work.relatedExperience
    ? getExperienceBySlug(work.relatedExperience)
    : undefined;

  // 一覧が詰まる場所と同じ選び方で短縮形を優先する (受賞一覧と揃えた)。
  // ページャの枠は狭く、長いタイトルは truncate で切れてしまうため。
  const { prev, next } = getWorkNeighbors(slug);
  const toPagerLink = (neighbor: typeof prev) =>
    neighbor && {
      href: localePath(locale, `/works/${neighbor.slug}`),
      label: t(neighbor.shortTitle ?? neighbor.title),
    };

  return (
    <PageShell>
      <article>
        <BackLink
          href={localePath(locale, "/works")}
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-accent"
          elsewhere={
            <>
              <ArrowLeft size={16} />
              {t(DICT.common.back)}
            </>
          }
        >
          <ArrowLeft size={16} />
          {t(DICT.works.back)}
        </BackLink>

        {work.image && (
          // 一覧タイルと同じ name。一覧から来たときは画像がそのまま拡大し、
          // 戻るときは同じモーフが逆再生される (ブラウザの戻るボタンも
          // MorphHistoryBridge が同じ経路に乗せる)。ブラウザの戻るだけは
          // React のペアを切って名前を手で付ける (WORK_IMAGE_SHARE)。
          // スクロールして画像が画面の外に出ていると、React はペアを作らないため。
          <ViewTransition
            name={workImageTransitionName(work.slug)}
            share={WORK_IMAGE_SHARE}
            default="none"
          >
            {/* 一覧タイルと同じ 16:9 の枠。作品ごとに元画像の比が違う
                (正方形もある) ので、枠を固定して object-cover で埋める。
                data-vt-name は名前を手で付けるときの目印 (workBackMorph)。 */}
            <div
              data-vt-name={workImageTransitionName(work.slug)}
              className="photo-frame relative mb-8 aspect-[16/9] overflow-hidden rounded-xl bg-gradient-to-br from-accent/25 to-accent/5"
            >
              <Image
                src={work.image.src}
                alt={t(work.image.alt)}
                width={work.image.width}
                height={work.image.height}
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-full w-full object-cover"
              />
            </div>
          </ViewTransition>
        )}

        <h1 className="text-2xl font-bold">{t(work.title)}</h1>
        <p className="mt-2 leading-relaxed">{t(work.tagline)}</p>

        {(
          [
            ["summary", work.summary],
            ["retro", work.retro],
          ] as const
        ).map(
          ([key, paragraphs]) =>
            paragraphs.length > 0 && (
              <section key={key} className="mt-10">
                <h2 className={SECTION_HEADING}>{t(DICT.works[key])}</h2>
                {/* 和文と英数字の間の空きはブラウザに任せる (text-autospace)。
                    リンクの前後に半角空白を書くと、下線の切れ目で単語が浮いて
                    見えるため。Safari は初期値が no-autospace なので明示する。 */}
                <div className="mt-4 space-y-4 leading-relaxed [text-autospace:normal]">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph.en} className="whitespace-pre-line">
                      <InlineText text={t(paragraph)} locale={locale} />
                    </p>
                  ))}
                </div>
              </section>
            ),
        )}

        {/* イベント・メンバー・担当・期間。技術スタックや受賞歴と同じ見出しで並べる。 */}
        {workFacts(work, locale, t).map((fact) => (
          <section key={fact.key} className="mt-8">
            <h2 className={LABEL_HEADING}>{fact.label}</h2>
            {fact.members ? (
              <TeamMembers members={fact.members} />
            ) : (
              <p className="mt-2">{fact.value}</p>
            )}
          </section>
        ))}

        <section className="mt-8">
          <h2 className={LABEL_HEADING}>{t(DICT.works.stack)}</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {getSkills(work.stack).map((skill) => (
              <span
                key={skill.slug}
                className="rounded-xl border border-border px-3 py-0.5 text-xs"
              >
                {skill.label}
              </span>
            ))}
          </div>
        </section>

        {work.awards && work.awards.length > 0 && (
          <section className="mt-8">
            <h2 className={LABEL_HEADING}>{t(DICT.works.awards)}</h2>
            <ul className="mt-2 space-y-1.5">
              {work.awards.map((award) => (
                <li
                  key={`${award.date}-${award.prize.en}`}
                  className="flex flex-wrap items-baseline gap-x-3 text-sm"
                >
                  <time dateTime={award.date} className="text-muted-foreground">
                    {formatYearMonth(award.date)}
                  </time>
                  <span className="font-medium">{t(award.prize)}</span>
                  <span className="text-muted-foreground">
                    {t(award.event)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          {LINK_ORDER.map((key) => {
            const href = work.links[key];
            if (!href) return null;
            return (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent transition-opacity hover:opacity-70"
              >
                {t(DICT.works[key])}
                <ExternalLink
                  size={14}
                  className="ml-1 inline-block align-baseline opacity-60"
                />
              </a>
            );
          })}
        </div>

        {related && (
          <section className="mt-8 rounded-xl border border-border bg-surface p-4 text-sm">
            <h2 className="font-bold">{t(DICT.works.related)}</h2>
            <p className="mt-1 text-muted-foreground">
              {t(related.position)} — {t(related.organization)}
            </p>
          </section>
        )}
      </article>

      <DetailPager
        prev={toPagerLink(prev)}
        next={toPagerLink(next)}
        ariaLabel={t(DICT.aria.pager)}
        back={
          <BackLink
            href={localePath(locale, "/works")}
            className={PAGER_BACK_LINK}
          >
            {t(DICT.works.otherWorks)}
          </BackLink>
        }
      />
    </PageShell>
  );
}
