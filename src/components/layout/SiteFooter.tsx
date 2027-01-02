import { Copyright } from "./Copyright";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SocialLinks } from "./SocialLinks";
import { DICT } from "@/lib/i18n/dictionary";
import { getT } from "@/lib/i18n/server";

/**
 * モバイル専用のフッター。
 *
 * PC は左レール (ワードマーク・ナビ・JP/EN・テーマ・©) と右レール (SNS) が
 * 画面端に出しっぱなしなので、同じものを下にも置くと二重になる。rail 以上で
 * 畳んでいるのはそのため。
 *
 * 逆にモバイルでは、その両レールがまるごとハンバーガーの中に入っている。
 * つまり「開かないと連絡先も著作表示も出てこない」状態だったので、そこだけを
 * 埋める最小の構成にしてある ── SNS・JP/EN・© の 3 つだけ。
 *
 * テーマ切替は入れていない。モバイルではヘッダー右端に常設されていて、
 * 足すと画面内に同じボタンが 2 つ並ぶため。
 *
 * 置き場所は PageShell。トップは PageShell を使わないので、page.tsx が
 * 自前で同じものを置いている。
 */
export async function SiteFooter() {
  const { locale, t } = await getT();

  // 左右の余白が狭いのは、幅 320px でも SNS アイコン (300px) を 1 段に収めるため。
  return (
    <footer className="flex flex-col items-center gap-6 border-t border-border px-2.5 pb-10 pt-8 rail:hidden">
      <SocialLinks direction="row" />
      <LanguageSwitcher
        locale={locale}
        ariaLabel={t(DICT.aria.languageToggle)}
      />
      <Copyright />
    </footer>
  );
}
