import { NextResponse, type NextRequest } from "next/server";
import {
  LOCALES,
  DEFAULT_LOCALE,
  isLocale,
  type Locale,
} from "@/lib/i18n/config";
import {
  MARKDOWN_ROUTE_PREFIX,
  prefersMarkdown,
} from "@/lib/markdown/negotiate";

const LOCALE_COOKIE = "NEXT_LOCALE";

/**
 * Accept-Language の簡易ネゴシエーション。
 * docs は @formatjs/intl-localematcher + negotiator を勧めているが、
 * 2 ロケールのサイトに 40KB の依存を足す価値はないので自前で持つ。
 */
function negotiate(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;

  const preferences = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of preferences) {
    const hit = LOCALES.find((l) => tag === l || tag.startsWith(`${l}-`));
    if (hit) return hit;
  }
  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname: requested } = request.nextUrl;
  // studio.riochin.dev の入口は studio。本体と同じアプリなので、それ以外の
  // パスはそのまま通す (本体と同じページが見えるだけ)。
  const pathname =
    requested === "/" && request.headers.get("host")?.startsWith("studio.")
      ? "/studio"
      : requested;
  const [, first] = pathname.split("/");
  if (isLocale(first)) return negotiateFormat(request, pathname);

  // ユーザーが明示的に選んだ言語 (cookie) を Accept-Language より優先する
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(cookie)
    ? cookie
    : negotiate(request.headers.get("accept-language"));

  request.nextUrl.pathname =
    pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

/**
 * ロケール付きのパスを HTML と Markdown に振り分ける。
 *
 * `Accept: text/markdown` を名指ししてきた GET / HEAD だけ、Markdown を返す
 * route handler (app/markdown/[...path]) へ rewrite する。URL はそのまま。
 * それ以外は今まで通りページへ素通しする。
 *
 * HTML 側の `Vary: Accept` はここでは付けない。proxy の応答ヘッダーは
 * プリレンダリング済みのページだと Next の Vary に上書きされて消えるので、
 * next.config.ts の headers() で付ける (VARY_ACCEPT_HEADERS)。
 */
function negotiateFormat(request: NextRequest, pathname: string) {
  const negotiable = request.method === "GET" || request.method === "HEAD";
  if (!negotiable || !prefersMarkdown(request.headers.get("accept"))) return;

  const target = request.nextUrl.clone();
  target.pathname = `${MARKDOWN_ROUTE_PREFIX}${pathname}`;
  return NextResponse.rewrite(target);
}

export const config = {
  // _next / 開発用の保存エンドポイント / 拡張子付きのパス (画像・favicon) は素通し。
  //
  // studio/ を外すのは POST を守るため。リダイレクトすると 307 になり、
  // 307 はメソッドを保つので /ja/studio/save へ POST し直されて 404 になる。
  matcher: ["/((?!_next|hero-capture/save|studio/|.*\\.[\\w]+$).*)"],
};
