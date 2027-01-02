import type { Metadata, Viewport } from "next";
import { Zen_Maru_Gothic, Alex_Brush } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { CspViolationReporter } from "@/components/analytics/CspViolationReporter";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { MorphHistoryBridge } from "@/components/layout/MorphHistoryBridge";
import { SITE } from "@/data/site";
import { LOCALES, OG_LOCALE } from "@/lib/i18n/config";
import { getT } from "@/lib/i18n/server";
import { alternates } from "@/lib/i18n/paths";
import { THEME_COLORS } from "@/lib/themeColor";
import "../globals.css";

const zenMaruGothic = Zen_Maru_Gothic({
  variable: "--font-zen-maru-gothic",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  // 日本語の字形は unicode-range で 3 ウェイト × 約 80 本に割られている。
  // preload のままだと全部に <link rel="preload"> が付き、1 回の表示で
  // 240 本 (4MB 強) を取りに行く。外せばページで使う字の分だけ読まれる。
  preload: false,
});

const logoCursive = Alex_Brush({
  variable: "--font-logo-cursive",
  weight: "400",
  subsets: ["latin"],
});

/**
 * GA4 の測定 ID (G-XXXXXXXXXX)。Vercel の Production だけに入れてあるので、
 * ローカルとプレビューでは undefined になり、計測タグ自体が出ない。
 * 開発中のページビューを本番のレポートに混ぜないための切り分け。
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * ブラウザの UI (Android の URL バー、スタンドアロン時のステータスバー) に渡す色。
 * テーマは next-themes の system 既定なので、端末の設定と同じ条件で出し分ける。
 * 値は globals.css の --background と同じ。
 * サイト内のトグルで明暗を選び直したときは、ThemeProvider / ThemeToggle が
 * <meta> を書き換えて追随させる (lib/themeColor.ts)。
 */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
  ],
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getT();

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: SITE.brand,
      template: `%s | ${SITE.brand}`,
    },
    description: t(SITE.description),
    alternates: alternates(locale, "/"),
    /**
     * iOS の Safari は "2025.06.11 – 06.22" のような期間を電話番号とみなして
     * 下線付きのリンクに変える。電話番号を載せるページはないので検出を切る。
     */
    formatDetection: { telephone: false },
    /**
     * iOS はマニフェストを読まないので、ホーム画面から開いたときに
     * ブラウザの UI を外すのはここ。アイコンは app/apple-icon.png が出す。
     */
    appleWebApp: {
      capable: true,
      title: SITE.brand,
      statusBarStyle: "default",
    },
    /**
     * 端末 (OS) の文字サイズ設定を rem に反映させる。無いと Android の Chrome は
     * 設定を無視する。iOS Safari は未対応で、付けても何も変わらない。
     * 文字が 2 倍になっても横にはみ出さないことは e2e/text-scale.spec.ts が見る。
     */
    other: { "text-scale": "scale" },
    openGraph: {
      type: "website",
      siteName: SITE.brand,
      locale: OG_LOCALE[locale],
      title: SITE.brand,
      description: t(SITE.description),
      url: alternates(locale, "/").canonical,
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale } = await getT();

  return (
    <html
      lang={locale}
      className={`${zenMaruGothic.variable} ${logoCursive.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col text-base">
        <ThemeProvider>
          {/* Works のモーフと詳細ページの「戻る」の仕組み。Next より先に
              popstate を購読する必要があるので最初のバンドルに入るここから
              読み込む (詳細は同ファイル)。 */}
          <MorphHistoryBridge />
          <SiteChrome />
          {children}
        </ThemeProvider>
      </body>
      {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      {/* CSP (Report-Only) の違反を GA に送る。送り先がない dev では
          ブラウザのコンソールに出る分で足りるので置かない。 */}
      {GA_ID ? <CspViolationReporter /> : null}
    </html>
  );
}
