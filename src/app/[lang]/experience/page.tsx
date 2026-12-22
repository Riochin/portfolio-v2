import { MoreButton } from "@/components/buttons/MoreButton";
import { PageShell } from "@/components/layout/PageShell";
import { ExpandableImage } from "@/components/media/ExpandableImage";
import { getExperiencesByYear, getSkills } from "@/data";
import { formatPeriod } from "@/lib/date";
import { DICT } from "@/lib/i18n/dictionary";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { getT } from "@/lib/i18n/server";

export const generateMetadata = () =>
  buildPageMetadata({ path: "/experience", title: DICT.pages.experience });

/** 1 件ごとの出現ディレイ。Works / Output の一覧と同じ間隔。 */
const STAGGER_MS = 60;

export default async function ExperiencePage() {
  const { locale, t } = await getT();
  const years = getExperiencesByYear();

  // 年をまたいだ通し番号にする。年ごとに 0 へ戻すと、下の年のカードほど
  // 早く出てきてしまい、上から順に現れて見えなくなる。
  const revealOffsets = years.reduce<number[]>(
    (offsets, group, index) => [
      ...offsets,
      index === 0
        ? 0
        : offsets[index - 1] + years[index - 1].experiences.length,
    ],
    [],
  );

  return (
    <PageShell>
      <h1 className="sr-only">{t(DICT.pages.experience)}</h1>

      {/* 中身の見出しは「経歴」。Works の「個人で開発した作品」や Output の
          「登壇資料」と同じ h2 の作りで、トップの経歴とも同じ言葉にそろえる。
          年はその下の小見出し (h3) に下げる。カードの見出しに埋もれない
          大きさにする代わりに、「経歴」と張り合わないよう色を薄くする。

          幅があれば年を左の列に出し、スクロール中も残す (sticky)。
          切り替えの 42rem は、年の列 5rem + カードが横並びを保てる 37rem。
          これより狭いときに列を分けると、カードが細くなって写真が上に
          回ってしまうので、年はカードの上に置く。 */}
      <section className="@container">
        <h2 className="text-lg font-bold">{t(DICT.experience.heading)}</h2>
        {years.map((group, groupIndex) => (
          <section
            key={group.year}
            className={`@[42rem]:grid @[42rem]:grid-cols-[5rem_minmax(0,1fr)] ${
              groupIndex === 0 ? "mt-6" : "mt-12"
            }`}
          >
            {/* top は rail 未満だけ固定ヘッダーの分を足す (PageShell と同じ事情)。 */}
            <h3 className="text-2xl font-bold tabular-nums text-muted-foreground @[42rem]:sticky @[42rem]:top-24 @[42rem]:self-start rail:@[42rem]:top-16">
              {group.year}
            </h3>
            {/* 写真はカードの左端まで裁ち落とす。カード側に padding を持たせず、
                本文の p-4 が写真との間隔も兼ねる (写真が無い経験は全周 p-4)。 */}
            {/* 高さは各カードの本文なり。以前は auto-rows-fr で全カードを
              揃えていたが、写真の無いカードまで一番高いカードに引き伸ばされ、
              中身に対して間延びして見えたためやめた。
              写真のあるカードは写真が高さいっぱいに伸びるので余白は出ない。 */}
            <ul className="mt-4 space-y-5 @[42rem]:mt-0">
              {group.experiences.map((exp, index) => (
                <li
                  key={exp.slug}
                  className={`reveal-rise @container relative overflow-hidden rounded-xl bg-surface ${
                    exp.image ? "@[37rem]:min-h-44" : ""
                  }`}
                  style={
                    {
                      "--reveal-delay": `${(revealOffsets[groupIndex] + index) * STAGGER_MS}ms`,
                    } as React.CSSProperties
                  }
                >
                  {/* sm 以上では写真をレイアウトから外す (absolute)。
                    フローに置くと写真の「本来の高さ」(縦長の原寸だと幅 176px で
                    264px) がカードの高さを押し上げ、本文の下に余白ができる。
                    外に出すとカードの高さは本文だけで決まり、写真はその高さに
                    合わせて object-cover で縦を切り取る。min-h-44 は本文が
                    短いときに写真が細くなりすぎないための下限。上限は付けない。
                    9:16 (312px) で止めていた頃は、本文がそれより高いカードで
                    写真の下に隙間が空いた。
                    狭い幅では横並びだと本文が潰れるので、フローのまま上に敷く。

                    判定はビューポートではなくカード自身の幅で行う (@container)。
                    本文カラムは rail 以上で固定レールに挟まれて細くなるので、
                    幅 1024px の画面のカードは 553px で、1023px より狭い。
                    ビューポートで切り替えると、この逆転を拾えない。
                    37rem = 592px は sm: で切り替わっていた
                    瞬間のカラム幅 (640 - px-6 の 48) で、閾値は変えていない。 */}
                  {exp.image && (
                    <ExpandableImage
                      image={exp.image}
                      alt={t(exp.image.alt)}
                      expandLabel={`${t(exp.image.alt)} (${t(DICT.aria.expandImage)})`}
                      closeLabel={t(DICT.aria.closePhoto)}
                      sizes="(min-width: 1096px) 176px, (min-width: 1024px) 100vw, (min-width: 640px) 176px, 100vw"
                      // 1 件目だけ先読みする。next/image の既定は lazy で、
                      // 画面に映っているカードまで遅延にすると写真が後乗せに
                      // なり、リロードのたびに読み込み直しているように見える。
                      priority={groupIndex === 0 && index === 0}
                      // フォーカス枠は内側に引く。カードの overflow-hidden で
                      // 切れてしまうため。
                      className="block aspect-video w-full -outline-offset-2 @[37rem]:absolute @[37rem]:inset-y-0 @[37rem]:left-0 @[37rem]:aspect-auto @[37rem]:h-full @[37rem]:w-44"
                      // 角はカードが抜くので、写真の側では丸めない。
                      frameClassName=""
                    />
                  )}
                  <div
                    className={`min-w-0 p-4 ${exp.image ? "@[37rem]:ml-44" : ""}`}
                  >
                    {/* 見出しは所属ではなくプログラム名。
                        「株式会社◯◯」が並ぶより何をやったかで拾い読みできる。 */}
                    <h4 className="font-bold">{t(exp.position)}</h4>
                    {/* 期間は見出しの右ではなく下。同じ行に置くと狭い幅で
                        見出しの折り返しが増えるため。 */}
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {t(exp.organization)}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {formatPeriod(exp.period, locale)}
                    </p>
                    <ul className="mt-2 space-y-1 text-sm leading-relaxed">
                      {exp.highlights.map((highlight) => (
                        <li key={highlight.en} className="flex gap-2">
                          <span aria-hidden className="text-accent">
                            ·
                          </span>
                          <span>{t(highlight)}</span>
                        </li>
                      ))}
                    </ul>
                    {exp.stack && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {getSkills(exp.stack).map((skill) => (
                          <span
                            key={skill.slug}
                            className="rounded-xl border border-border px-2 py-0.5 text-xs"
                          >
                            {skill.label}
                          </span>
                        ))}
                      </div>
                    )}
                    {/* 体験記などの外部記事はカードの末尾に 1 行で置く。
                        以前は見出しの右端に shrink-0 で並べていたが、長い
                        見出しが狭い幅に押し込まれて何行にも折れ、リンクだけが
                        右上に取り残されていた。読み終えた位置から次に進む
                        導線なので、末尾の方が流れにも合う。
                        見た目と位置 (右下の枠ボタン) はトップのカードと同じ。左に
                        置くと、すぐ上の技術チップと並んで仲間に見えてしまう。
                        カードごと <a> にはしない ── URL を持つカードと
                        持たないカードでクリック可否が変わると迷わせるため。 */}
                    {exp.url && (
                      <div className="mt-3 flex justify-end">
                        <MoreButton href={exp.url} external>
                          {t(DICT.experience.report)}
                        </MoreButton>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>
    </PageShell>
  );
}
