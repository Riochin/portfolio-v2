import {
  CodeXml,
  FileText,
  Globe,
  Presentation,
  type LucideIcon,
} from "lucide-react";
import { LinkChip } from "@/components/chips/LinkChip";
import type { WorkLinks } from "@/data/types";
import { DICT } from "@/lib/i18n/dictionary";
import { getT } from "@/lib/i18n/server";

const LINK_ORDER = [
  "demo",
  "repo",
  "article",
  "slides",
] as const satisfies readonly (keyof WorkLinks)[];

/**
 * GitHub などのロゴは使わない。画面の右に自分の SNS のロゴが並んでいて、
 * 同じ形が 2 か所に出ると、どちらが作品のリンクか紛らわしいため。
 */
const ICONS: Record<(typeof LINK_ORDER)[number], LucideIcon> = {
  demo: Globe,
  repo: CodeXml,
  article: FileText,
  slides: Presentation,
};

/** 作品のデモ・ソースコード・紹介記事・スライドへのリンク。 */
export async function WorkLinkList({ links }: { links: WorkLinks }) {
  const { t } = await getT();
  const items = LINK_ORDER.flatMap((key) => {
    const href = links[key];
    return href ? [{ key, href }] : [];
  });
  if (items.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ key, href }) => {
        return (
          <li key={key}>
            <LinkChip href={href} icon={ICONS[key]}>
              {t(DICT.works[key])}
            </LinkChip>
          </li>
        );
      })}
    </ul>
  );
}
