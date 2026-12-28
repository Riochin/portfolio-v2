import type { TeamMember, Work } from "@/data/types";
import { formatDayPeriod, formatPeriod } from "@/lib/date";
import type { Locale } from "@/lib/i18n/config";
import { DICT } from "@/lib/i18n/dictionary";
import type { Translator } from "@/lib/i18n/types";

export type WorkFact = {
  readonly key: "event" | "team" | "role" | "period";
  readonly label: string;
  /** `[文字](https://…)` の形のリンクを含むことがある (lib/inline-links.ts)。 */
  readonly value: string;
  /** key が team のときだけ持つ。画面ではチーム名の下にアイコン付きの一覧を出す。 */
  readonly team?: {
    readonly name?: string;
    readonly members: readonly TeamMember[];
  };
};

const memberText = (member: TeamMember) =>
  "github" in member
    ? `[${member.github}](https://github.com/${member.github})`
    : member.name;

/**
 * 詳細ページで技術スタックや受賞歴と同じ見出しで並べる、作品の基本情報。
 *
 * ハッカソン: イベント / チーム (名前とメンバー) / 担当 / 期間 (日単位と長さ)
 * 個人開発:   期間 (月単位)
 *
 * チーム名もメンバーも無い作品や、担当が無い作品は、その欄を出さない。
 * 詳細ページと Markdown 出力が同じ並びになるよう、ここで組み立てる。
 */
export function workFacts(
  work: Work,
  locale: Locale,
  t: Translator,
): WorkFact[] {
  const fact = (key: WorkFact["key"], value: string): WorkFact => ({
    key,
    label: t(DICT.works[key]),
    value,
  });
  if (work.category === "personal") {
    return [fact("period", formatPeriod(work.period, locale))];
  }
  const { event, teamName, members = [], start, end } = work.hackathon;
  const memberList = members
    .map(memberText)
    .join(locale === "ja" ? "・" : ", ");
  return [
    fact("event", t(event)),
    ...(teamName || memberList
      ? [
          {
            // 空行で分けて、Markdown でも名前とメンバーを別の段落にする。
            ...fact(
              "team",
              [teamName, memberList].filter(Boolean).join("\n\n"),
            ),
            team: { name: teamName, members },
          },
        ]
      : []),
    ...(work.role ? [fact("role", t(work.role))] : []),
    fact("period", formatDayPeriod(start, end, locale)),
  ];
}
