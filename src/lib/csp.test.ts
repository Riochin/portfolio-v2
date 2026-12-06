import { describe, expect, it } from "vitest";
import { CSP_HEADER, cspHeaders, cspValue } from "./csp";

describe("CSP", () => {
  it("まだ Report-Only で出している", () => {
    expect(CSP_HEADER).toBe("Content-Security-Policy-Report-Only");
    const [rule] = cspHeaders(false);
    expect(rule.source).toBe("/:path*");
    expect(rule.headers[0].key).toBe(CSP_HEADER);
  });

  it("本番は eval と WebSocket を許さない", () => {
    const value = cspValue(false);
    expect(value).not.toContain("'unsafe-eval'");
    expect(value).not.toContain("ws:");
  });

  it("dev は eval (React のデバッグ) と ws: (HMR) を許す", () => {
    const value = cspValue(true);
    expect(value).toContain("'unsafe-eval'");
    expect(value).toMatch(/connect-src [^;]*ws:/);
  });

  it("画像は https なら通す (リンクカードの og:image)", () => {
    expect(cspValue(false)).toMatch(/img-src [^;]*https:(;|$| )/);
  });

  it("埋め込みと object を塞ぎ、GA を通す", () => {
    const value = cspValue(false);
    expect(value).toContain("frame-ancestors 'none'");
    expect(value).toContain("object-src 'none'");
    expect(value).toMatch(
      /script-src [^;]*https:\/\/\*\.googletagmanager\.com/,
    );
    expect(value).toMatch(
      /connect-src [^;]*https:\/\/\*\.google-analytics\.com/,
    );
  });
});
