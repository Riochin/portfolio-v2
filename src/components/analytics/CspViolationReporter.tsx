"use client";

import { useEffect } from "react";
import {
  toEventParams,
  violationKey,
  type CspViolation,
} from "@/lib/csp-report";

/**
 * CSP の違反を GA に csp_violation イベントとして送る。
 *
 * CSP は Report-Only (lib/csp.ts) なので何も止まらない。本番で効かせたときに
 * 何が壊れるかを、実際の訪問者のブラウザで洗い出すためのもの。
 *
 * 拾い方は 2 つ併用する。
 * - ReportingObserver (buffered): このコンポーネントが動き出す前、
 *   ハイドレーションより先に起きた違反もさかのぼって受け取れる。
 *   Firefox には無い。
 * - securitypolicyviolation イベント: どのブラウザにもあるが、
 *   リスナーを付ける前の分は取りこぼす。
 * 両方で同じ違反が届くので、鍵で 1 回にまとめる。
 *
 * layout は GA の測定 ID があるとき (= 本番) だけこれを置く。
 */

/** 1 ページで送る上限。毎フレーム起きる違反で GA を埋めないため。 */
const MAX_EVENTS_PER_PAGE = 20;

/**
 * gtag.js と同じ形で dataLayer に積む。gtag.js は配列ではなく arguments を
 * 期待するので、function で受けてそのまま渡す。gtag.js より先に呼ばれても、
 * 読み込まれたときに積まれた分から処理される。
 * 引数は型のためだけに書いてあり、実際に積むのは arguments。
 */
function gtag(..._args: unknown[]) {
  // window.dataLayer の型は @next/third-parties が宣言している。
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

type ReportBody = Partial<CspViolation>;

export function CspViolationReporter() {
  useEffect(() => {
    const sent = new Set<string>();

    const report = (v: CspViolation) => {
      if (sent.size >= MAX_EVENTS_PER_PAGE) return;
      const key = violationKey(v);
      if (sent.has(key)) return;
      sent.add(key);
      const params = toEventParams(v, location.pathname);
      if (params) gtag("event", "csp_violation", params);
    };

    const onEvent = (e: SecurityPolicyViolationEvent) =>
      report({
        effectiveDirective: e.effectiveDirective,
        blockedURL: e.blockedURI,
        sourceFile: e.sourceFile,
        lineNumber: e.lineNumber,
        disposition: e.disposition,
      });
    document.addEventListener("securitypolicyviolation", onEvent);

    let observer: ReportingObserver | undefined;
    if (typeof ReportingObserver !== "undefined") {
      observer = new ReportingObserver(
        (reports) => {
          for (const r of reports) {
            const body = r.body as ReportBody | null;
            if (!body) continue;
            report({
              effectiveDirective: body.effectiveDirective ?? "",
              blockedURL: body.blockedURL ?? "",
              sourceFile: body.sourceFile ?? "",
              lineNumber: body.lineNumber ?? 0,
              disposition: body.disposition ?? "",
            });
          }
        },
        { types: ["csp-violation"], buffered: true },
      );
      observer.observe();
    }

    return () => {
      document.removeEventListener("securitypolicyviolation", onEvent);
      observer?.disconnect();
    };
  }, []);

  return null;
}
