import { ExternalLink, type LucideIcon } from "lucide-react";

/**
 * アイコン付きの外部リンクのチップ。背景の上に置き、カードと同じ色 (surface) で
 * 塗る。カードの中では埋もれるので、そちらは枠だけの MoreButton を使う。
 * ホバーでは塗りを変えず、文字とアイコンだけをアクセント色にする。
 */
export function LinkChip({
  href,
  icon: Icon,
  children,
}: {
  href: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 bg-surface text-sm font-medium transition-colors hover:text-accent"
    >
      <Icon size={16} className="shrink-0" />
      {children}
      <ExternalLink size={13} className="shrink-0 opacity-60" />
    </a>
  );
}
