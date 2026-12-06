/**
 * Content Security Policy。いまは Report-Only で出し、何も止めない。
 *
 * ブラウザはこのポリシーに照らして違反を見つけても読み込みを通し、
 * 違反があったことだけを記録する。記録は CspViolationReporter が拾って
 * GA に csp_violation イベントとして送る。違反が出なくなったのを
 * 確かめてから、ヘッダー名を Content-Security-Policy に変えて効かせる。
 *
 * nonce は使わない。nonce はリクエストごとに変える必要があり、全ページを
 * 毎回サーバーで描画することになる (事前生成・ISR・CDN キャッシュを失う)。
 * そのため Next が埋め込むインラインの script (RSC のデータ、next-themes の
 * ちらつき防止、GA の初期化) を通すのに 'unsafe-inline' が要る。
 * スクリプトの差し込み自体は止めきれないが、埋め込み・外への送信・
 * よくある手口 (object / base / form) はこれで塞げる。
 *
 * next.config.ts の headers() がこれを読む。
 */

/**
 * GA4 (gtag.js) が使うホスト。Google の「CSP で Google タグを使う」の案内どおり。
 * 計測の送信先は region1.google-analytics.com など地域で変わるのでワイルドカード。
 */
const GOOGLE_ANALYTICS = {
  script: ["https://*.googletagmanager.com"],
  connect: [
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googletagmanager.com",
  ],
};

export const CSP_HEADER = "Content-Security-Policy-Report-Only";

export function cspDirectives(isDev: boolean): Record<string, string[]> {
  return {
    "default-src": ["'self'"],
    "script-src": [
      "'self'",
      "'unsafe-inline'",
      // dev の React は eval でサーバー側のエラーのスタックを組み立てる。
      // 本番の React / Next は eval を使わない。
      ...(isDev ? ["'unsafe-eval'"] : []),
      ...GOOGLE_ANALYTICS.script,
    ],
    // style={...}、framer-motion、CodeMirror / Milkdown が差し込む <style> のため。
    "style-src": ["'self'", "'unsafe-inline'"],
    // 画像は https ならどこからでも通す。記事のリンクカード (LinkCard) が
    // リンク先の og:image を素の <img> で出していて、ホストを絞れないため。
    // 画像は実行されないので、広げても失うものは小さい。GA のビーコンもここに入る。
    // data: / blob: は three.js のテクスチャやインラインの SVG。
    "img-src": ["'self'", "data:", "blob:", "https:"],
    // next/font はフォントを自分のドメインから配る。
    "font-src": ["'self'"],
    "connect-src": [
      "'self'",
      // dev の HMR は WebSocket。
      ...(isDev ? ["ws:"] : []),
      ...GOOGLE_ANALYTICS.connect,
    ],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    // 他所のページに iframe で埋め込ませない (クリックジャッキング対策)。
    "frame-ancestors": ["'none'"],
    // upgrade-insecure-requests は Report-Only では無視され、Chrome が
    // コンソールに警告を出すだけなので、効かせるときに足す。
  };
}

export function cspValue(isDev: boolean): string {
  return Object.entries(cspDirectives(isDev))
    .map(([name, sources]) => [name, ...sources].join(" "))
    .join("; ");
}

export function cspHeaders(isDev = process.env.NODE_ENV === "development") {
  return [
    {
      source: "/:path*",
      headers: [{ key: CSP_HEADER, value: cspValue(isDev) }],
    },
  ];
}
