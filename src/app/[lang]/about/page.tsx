import { CARD_CLASS } from "@/components/layout/cardClass";
import { PageShell } from "@/components/layout/PageShell";
import { SkillIcon } from "@/components/skills/SkillIcon";
import { ProfilePhoto } from "@/components/about/ProfilePhoto";
import { TrackGrid } from "@/components/about/TrackGrid";
import { ABOUT } from "@/data/about";
import { SITE } from "@/data/site";
import { getFeaturedSkills } from "@/data";
import { getTopTracks } from "@/lib/spotify";
import { DICT } from "@/lib/i18n/dictionary";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { getT } from "@/lib/i18n/server";

export const generateMetadata = () =>
  buildPageMetadata({ path: "/about", title: DICT.pages.about });

/**
 * 段落の中の `**…**` を太字にする。
 *
 * 段落は Localized<string> のまま持ちたい ── 日英を必ず対にする型の制約は
 * 葉が文字列であって初めて効くので、強調のためにデータを JSX にはしない。
 * 記法は Markdown と同じ `**…**` 1 つだけを開く。これ以上必要になったら
 * 自前で足さず、記事側の remark/rehype パイプラインに寄せること。
 */
function emphasize(text: string) {
  // キャプチャ付き split なので、奇数番目が必ず `**…**` の中身になる。
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-bold">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

/** 1 ブロックごとの出現ディレイ。Works / Output / Experience の一覧と同じ間隔。 */
const STAGGER_MS = 60;

/**
 * 上から数えたブロック番号を出現ディレイに直す。
 *
 * 他ページは一覧の 1 件ずつをずらしているが、このページの中身は一覧ではなく
 * 読みものなので、「写真から本文まで → 各セクション」という大きな塊の単位で
 * 上から順に出す。段落や箇条書きまで 1 行ずつずらすと、読み始めるまで
 * 待たされる時間が長くなるため。
 */
const revealDelay = (index: number) =>
  ({ "--reveal-delay": `${index * STAGGER_MS}ms` }) as React.CSSProperties;

/** ABOUT.sections の通し番号の起点。写真から本文までのかたまりが先に来る。 */
const SECTIONS_INDEX = 1;

/*
 * revalidate は「あえて」書いていない。消さないこと。
 *
 * Next 16 のキャッシュは opt-in なので、指定が無いこのページは build 時に
 * 一度だけプリレンダリングされる ([lang] の generateStaticParams が
 * /ja /en を両方生成する)。つまり Spotify の取得も 6 曲の抽選も
 * ビルドの瞬間に 1 回走るだけで、以後はデプロイし直すまで固定される。
 * revalidate を足すとその間隔で曲が入れ替わってしまう。
 *
 * 開発中だけは例外で、next dev はページを常にオンデマンドで描画して
 * キャッシュしないため、リロードのたびに抽選し直される。本番では起きない。
 */

export default async function AboutPage() {
  const { t } = await getT();
  const skills = getFeaturedSkills();
  const tracks = await getTopTracks();

  // 以降は可変長 (sections の件数、Spotify の有無) なので番号を積み上げる。
  // tracks が無いときは連絡先が 1 つ繰り上がり、途中の番号が飛ばない。
  const skillsIndex = SECTIONS_INDEX + ABOUT.sections.length;
  const tracksIndex = skillsIndex + 1;
  const contactIndex = tracksIndex + (tracks.length > 0 ? 1 : 0);

  return (
    <PageShell>
      {/* 写真・名前・ハンドルは縦に積んで中央揃え。
          幅が広くても横並びにしないのは、横にすると写真も名前も
          ページの中央から外れてしまうため。
          ここだけはカードで囲わず、背景の上にそのまま置く。左右の余白は下の
          カードの内側と同じにして、本文の頭をカードの中の文字と揃える。 */}
      <section className="reveal-rise px-4 sm:px-6" style={revealDelay(0)}>
        <div className="flex flex-col items-center text-center">
          <ProfilePhoto
            photo={ABOUT.photo}
            alt={t(ABOUT.photo.alt)}
            expandLabel={t(DICT.aria.expandPhoto)}
            closeLabel={t(DICT.aria.closePhoto)}
          />
          <h1 className="mt-6 text-2xl font-bold">{SITE.name}</h1>
          {/* サイト内で外部リンクに使っているアクセント + hover で薄くする形。
            下線も残すのは、色だけだと名前の直下の 1 行が「肩書きの類」に
            見えてリンクだと気づかれないため。 */}
          <a
            href={SITE.handleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 text-sm text-accent underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            {SITE.handle}
          </a>
          {/* 幅で並べ方を変える。モバイルはラベルを値の上に積んで、写真・名前と
            同じ中心線に乗せる ── 狭い幅で 2 カラムにすると、ラベル列に取られた
            分だけ値が折り返し、中心線も列の境目の分ずれる。md 以上はラベル列
            (auto) + 値列 (残り) に戻す。ラベルが伸びても値の頭が揃い、中央には
            表全体を置く (md:w-fit + 親の items-center) 形。

            md で切るのは、ヘッダーとナビが入れ替わる境目に揃えるため。
            ここだけ sm で切ると、1 カラムのページに 2 カラムの表が出る幅ができる。

            折り返しを幅任せにしないので、値の改行はどちらの並びでもそのまま出す
            (whitespace-pre-line)。切れる位置はデータ側が決める。 */}
          <dl className="mt-6 grid gap-y-4 text-sm leading-relaxed md:w-fit md:max-w-full md:grid-cols-[auto_1fr] md:gap-x-4 md:gap-y-2 md:text-left">
            {ABOUT.facts.map((fact) => (
              // md では contents にして、dt/dd を dl のグリッドに直接並べる。
              <div key={fact.label.en} className="md:contents">
                <dt className="text-muted-foreground md:whitespace-nowrap">
                  {t(fact.label)}
                </dt>
                <dd className="mt-1 whitespace-pre-line md:mt-0">
                  {t(fact.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8 space-y-4 leading-relaxed">
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph.en}>{emphasize(t(paragraph))}</p>
          ))}
        </div>
      </section>

      {ABOUT.sections.map((section, index) => (
        <section
          key={section.label.en}
          className={`reveal-rise ${index === 0 ? "mt-10" : "mt-5"} ${CARD_CLASS}`}
          style={revealDelay(SECTIONS_INDEX + index)}
        >
          <h2 className="text-lg font-bold">{t(section.label)}</h2>
          {/* 中黒の箇条書きは Experience のハイライトと同じ作りに揃える。 */}
          <ul className="mt-4 space-y-1.5 leading-relaxed">
            {section.items.map((item) => (
              <li key={item.en} className="flex gap-2">
                <span aria-hidden className="text-accent">
                  ·
                </span>
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section
        className={`reveal-rise mt-5 ${CARD_CLASS}`}
        style={revealDelay(skillsIndex)}
      >
        <h2 className="text-lg font-bold">{t(DICT.about.skills)}</h2>
        <ul className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {skills.map((skill) => (
            <li
              key={skill.slug}
              className="flex flex-col items-center gap-2 px-2 py-4"
            >
              <SkillIcon skill={skill} size={36} />
              <span className="text-center text-xs text-muted-foreground">
                {skill.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* 技術の話をひと通り置いたあと、最後に人となりの話。
          取得に失敗したときや連携前はセクションごと出さない ──
          空の枠が残る方が「壊れている」ように見えるため。 */}
      {tracks.length > 0 && (
        <section
          className={`reveal-rise mt-5 ${CARD_CLASS}`}
          style={revealDelay(tracksIndex)}
        >
          <h2 className="text-lg font-bold">{t(DICT.about.tracks)}</h2>
          <div className="mt-4">
            {/* ジャケットは 1 枚ずつずれて出る。その 1 枚目をセクション自身と
                同時に出したいので、ここまでの通し番号を起点として渡す。 */}
            <TrackGrid
              tracks={tracks}
              startDelayMs={tracksIndex * STAGGER_MS}
            />
          </div>
        </section>
      )}

      {/* 締めに置く。ここまで読んだ人が次に取る行動なので最後が自然。 */}
      <section
        className={`reveal-rise mt-5 ${CARD_CLASS}`}
        style={revealDelay(contactIndex)}
      >
        <h2 className="text-lg font-bold">{t(ABOUT.contact.label)}</h2>
        <p className="mt-4 leading-relaxed">{t(ABOUT.contact.note)}</p>
        <a
          href={`mailto:${SITE.email}`}
          className="mt-2 inline-block text-muted-foreground underline underline-offset-4 hover:text-accent"
        >
          {SITE.email}
        </a>
      </section>
    </PageShell>
  );
}
