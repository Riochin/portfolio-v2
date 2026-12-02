import { SITE } from "@/data/site";

// 年はモジュールを読んだ時点で一度だけ決める。ページは静的に生成されるので、
// 描画のたびに new Date() を呼んでも結局ビルド時の年が焼き込まれるだけで、
// 結果は同じ。描画の外に出しておけば、描画が純粋なままになる。
const YEAR = new Date().getFullYear();

export function Copyright() {
  const range =
    YEAR > SITE.copyrightStartYear
      ? `${SITE.copyrightStartYear}–${YEAR}`
      : `${SITE.copyrightStartYear}`;

  return (
    <p className="text-sm text-muted-foreground">
      © {range} {SITE.brand}.
    </p>
  );
}
