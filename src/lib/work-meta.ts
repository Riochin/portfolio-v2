import type { TeamMember, Work } from "@/data/types";
import { formatDayPeriod, formatPeriod } from "@/lib/date";
import type { Locale } from "@/lib/i18n/config";
import { DICT } from "@/lib/i18n/dictionary";
import type { Translator } from "@/lib/i18n/types";

export type WorkFact = {
  readonly key: "event" | "members" | "role" | "period";
  readonly label: string;
  /** `[文字](https://…)` の形のリンクを含むことがある (lib/inline-links.ts)。 */
  readonly value: string;
  /** key が members のときだけ持つ。画面ではアイコン付きの一覧で出す。 */
  readonly members?: readonly TeamMember[];
};

const memberText = (member: TeamMember) =>
  "github" in member
    ? `[${member.github}](https://github.com/${member.github})`
    : member.name;

/**
 * 詳細ページで技術スタックや受賞歴と同じ見出しで並べる、作品の基本情報。
 *
 * ハッカソン: イベント / メンバー / 担当 / 期間 (日単位と長さ)
 * 個人開発:   期間 (月単位)
 *
 * メンバーや担当が無い作品は、その欄を出さない。詳細ページと Markdown 出力が
 * 同じ並びになるよう、ここで組み立てる。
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
  const { event, members, start, end } = work.hackathon;
  return [
    fact("event", t(event)),
    ...(members?.length
      ? [
          {
            ...fact(
              "members",
              members.map(memberText).join(locale === "ja" ? "・" : ", "),
            ),
            members,
          },
        ]
      : []),
    ...(work.role ? [fact("role", t(work.role))] : []),
    fact("period", formatDayPeriod(start, end, locale)),
  ];
}
