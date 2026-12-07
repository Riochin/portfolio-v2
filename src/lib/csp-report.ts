/**
 * CSP 違反を GA の csp_violation イベントに直す部分。
 * DOM に触らないところだけをここに置き、CspViolationReporter から使う。
 */

/** 違反 1 件。securitypolicyviolation イベントと ReportingObserver の共通部分。 */
export type CspViolation = {
  effectiveDirective: string;
  blockedURL: string;
  sourceFile: string;
  lineNumber: number;
  disposition: string;
};

/** GA のイベントパラメータは 100 文字で切られるので、こちらで先に切る。 */
const PARAM_MAX = 100;

/** 拡張機能が差し込んだもの。こちらでは直せないので送らない。 */
const EXTENSION_SCHEMES = [
  "chrome-extension:",
  "moz-extension:",
  "safari-extension:",
  "safari-web-extension:",
];

function isExtension(url: string): boolean {
  return EXTENSION_SCHEMES.some((scheme) => url.startsWith(scheme));
}

/**
 * URL からクエリとハッシュを落とす。トークンなどが混じっていても GA に
 * 送らないため。"inline" / "eval" のように URL でない値はそのまま。
 */
export function stripUrl(value: string): string {
  try {
    const url = new URL(value);
    if (url.protocol === "data:" || url.protocol === "blob:") {
      return url.protocol;
    }
    return `${url.origin}${url.pathname}`;
  } catch {
    return value;
  }
}

/** 同じ違反を 2 回送らないための鍵。 */
export function violationKey(v: CspViolation): string {
  return [v.effectiveDirective, v.blockedURL, v.sourceFile, v.lineNumber].join(
    "|",
  );
}

/** GA に送るパラメータ。送らなくてよい違反なら null。 */
export function toEventParams(
  v: CspViolation,
  pagePath: string,
): Record<string, string | number> | null {
  if (isExtension(v.blockedURL) || isExtension(v.sourceFile)) return null;
  const cut = (s: string) => s.slice(0, PARAM_MAX);
  return {
    directive: cut(v.effectiveDirective),
    blocked_uri: cut(stripUrl(v.blockedURL)),
    source_file: cut(stripUrl(v.sourceFile)),
    line_number: v.lineNumber,
    disposition: v.disposition,
    page_path: cut(pagePath),
  };
}
