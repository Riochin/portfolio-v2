import { describe, expect, it } from "vitest";
import { stripUrl, toEventParams, violationKey } from "./csp-report";

describe("CSP 違反の報告", () => {
  const violation = {
    effectiveDirective: "connect-src",
    blockedURL: "https://example.com/collect?token=secret#x",
    sourceFile: "https://riochin.dev/_next/static/chunks/a.js?v=1",
    lineNumber: 12,
    disposition: "report",
  };

  it("URL からクエリとハッシュを落とす", () => {
    expect(stripUrl("https://example.com/a?b=c#d")).toBe(
      "https://example.com/a",
    );
    expect(stripUrl("inline")).toBe("inline");
    expect(stripUrl("eval")).toBe("eval");
    expect(stripUrl("data:image/png;base64,AAAA")).toBe("data:");
  });

  it("GA のパラメータに直す", () => {
    expect(toEventParams(violation, "/ja/about")).toEqual({
      directive: "connect-src",
      blocked_uri: "https://example.com/collect",
      source_file: "https://riochin.dev/_next/static/chunks/a.js",
      line_number: 12,
      disposition: "report",
      page_path: "/ja/about",
    });
  });

  it("拡張機能が起こした違反は送らない", () => {
    expect(
      toEventParams(
        { ...violation, sourceFile: "chrome-extension://abc/content.js" },
        "/ja",
      ),
    ).toBeNull();
    expect(
      toEventParams(
        { ...violation, blockedURL: "moz-extension://abc/x.css" },
        "/ja",
      ),
    ).toBeNull();
  });

  it("長い値は GA の上限 (100 文字) で切る", () => {
    const params = toEventParams(
      { ...violation, blockedURL: `https://example.com/${"a".repeat(200)}` },
      "/ja",
    );
    expect(String(params?.blocked_uri)).toHaveLength(100);
  });

  it("同じ違反は同じ鍵になる", () => {
    expect(violationKey(violation)).toBe(violationKey({ ...violation }));
    expect(violationKey(violation)).not.toBe(
      violationKey({ ...violation, lineNumber: 13 }),
    );
  });
});
