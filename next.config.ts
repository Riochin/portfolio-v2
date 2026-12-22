import type { NextConfig } from "next";
import { OG_IMAGE_HOSTS } from "./src/lib/output/images";
import { SPOTIFY_IMAGE_HOSTS } from "./src/lib/spotify/images";
import { GITHUB_AVATAR_HOST } from "./src/lib/github-avatar";
import { linkHeaders } from "./src/lib/link-headers";
import { VARY_ACCEPT_HEADERS } from "./src/lib/markdown/negotiate";
import { cspHeaders } from "./src/lib/csp";

const nextConfig: NextConfig = {
  // dev のインジケータ (左下の N)。studio が文字数を左下に置くので右下へ。
  devIndicators: { position: "bottom-right" },

  /**
   * public/ に無い記事画像を studio の口へ回す。
   *
   * 本番で studio から画像を貼ると GitHub には入るが、public/ に現れるのは
   * 次のデプロイの後。その間エディタに画像を見せるため、静的ファイルに
   * 当たらなかったときだけ (fallback) GitHub から読んで返す口に流す。
   * 読めるのは Access を通った本人だけで、他の人には今まで通り 404。
   */
  async rewrites() {
    return {
      fallback: [
        {
          source: "/articles/:slug/:name",
          destination: "/studio/image/:slug/:name",
        },
      ],
    };
  },

  /**
   * slug を変えた記事の古い URL を新しい URL へ送る。
   *
   * 公開後に slug を変えると、共有済みのリンクが 404 になるため。
   * redirects は proxy より先に動くので、ロケール無しのパスもここで
   * 新しい slug に直してから proxy がロケールを付ける。
   * :rest* は記事に付く opengraph-image などの下の階層も送るため。
   */
  async redirects() {
    const renamed = [["2026-11-19", "hackathon-presentation-mindset"]];
    return renamed.flatMap(([from, to]) => [
      {
        source: `/:lang(ja|en)/blog/${from}/:rest*`,
        destination: `/:lang/blog/${to}/:rest*`,
        permanent: true,
      },
      {
        source: `/blog/${from}/:rest*`,
        destination: `/blog/${to}/:rest*`,
        permanent: true,
      },
    ]);
  },

  // エージェント向けの Link ヘッダー (RFC 8288) と、同じ URL が Accept で
  // HTML と Markdown に分かれることを伝える Vary (proxy.ts)。
  // 中身は lib/link-headers.ts と lib/markdown/negotiate.ts。
  // CSP はまだ Report-Only (lib/csp.ts)。違反は GA に送って様子を見る。
  async headers() {
    return [...linkHeaders(), ...VARY_ACCEPT_HEADERS, ...cspHeaders()];
  },

  images: {
    // Output の一覧に敷く外部サムネイルと、About のジャケット画像、
    // 作品のチームメンバーのアイコン。
    // 許可ホストは lib 側と共有する。
    remotePatterns: [
      ...OG_IMAGE_HOSTS,
      ...SPOTIFY_IMAGE_HOSTS,
      GITHUB_AVATAR_HOST,
    ].map((hostname) => ({
      protocol: "https" as const,
      hostname,
    })),
  },

  /**
   * 記事の実体 (content/articles/*.md) と本文中の画像を、サーバー側の
   * バンドルに同梱させる。
   *
   * .md はどこからも import されないのでバンドラのグラフに載らず、
   * @vercel/nft は join(process.cwd(), "content", "articles") を追えない。
   * そして /output は完全な静的ページではなく ISR (lib/output/* の
   * per-fetch revalidate: 3600 がページに伝播している) なので、
   * **デプロイの 1 時間後にサーバー上で再レンダリングされ、そこで .md を読む**。
   * これが無いと next build もデプロイ直後も正常なのに、1 時間後に
   * /output だけが 500 になる。
   *
   * キーはルートの一部として照合される (picomatch の contains) ので、
   * [lang] を含めて書かないこと ── [lang] は文字クラスとして解釈される。
   */
  outputFileTracingIncludes: {
    "/output": ["./content/articles/**/*"],
    "/blog": [
      "./content/articles/**/*",
      "./public/articles/**/*",
      // 記事の OG 画像が名乗りの前に置く顔写真。
      "./public/profile-og.png",
    ],
    // Accept: text/markdown の口。記事の Markdown を実行時に読む。
    "/markdown": ["./content/articles/**/*"],
  },
};

export default nextConfig;
