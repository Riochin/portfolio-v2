"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { revealTransition } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import { HeroBlock } from "./HeroBlock";
import { HeroFullscreen } from "./HeroFullscreen";
import { ScrollCue } from "./ScrollCue";
import { useFrozenViewportHeight } from "./useFrozenViewportHeight";
import { useWebGLSupported } from "./webgl";

export type HeroLabels = {
  /** 挨拶文。昼も夜も同じ 1 本 */
  readonly welcome: string;
  readonly closer: string;
  readonly expand: string;
  readonly close: string;
};

/** 挨拶文の 1 文字ずつの遅れ。globals.css の hero-welcome-char と対。 */
const CHAR_STAGGER_MS = 40;

/**
 * 何ミリ秒の滞在で全画面への誘いを出すか。
 *
 * デスクトップはホバーでも出るが (そちらは CSS)、スマホにホバーは無く
 * 来訪の大半がスマホなので、ホバーだけだと入口の案内が一度も出ない。
 * デバイスでは分岐させず、全デバイス共通でこの時間でも出す。
 */
const DWELL_MS = 10000;

/**
 * 挨拶文を折り返しの最小単位に切る正規表現。
 *
 * 1 文字ずつ inline-block に割ると、どの文字と文字のあいだにも折り返し
 * どころができてしまい、英文が `Welco / me` のように単語の途中で切れる。
 * 英字だけは単語のまとまりで取り (中で nowrap する)、それ以外は 1 文字ずつ
 * ── 日本語はどこで折り返しても読めるので、狭い画面では自由に折らせたい。
 */
const WORD = /[A-Za-z0-9'\u2019]+|[\s\S]/gu;

/**
 * 挨拶文。霞が晴れるように 1 文字ずつ結像させる。
 *
 * 昼も夜も同じ文なので、テーマを切り替えても入れ替わらず、走り終えた
 * アニメーションもそのまま残る。
 */
function Welcome({
  text,
  shown,
}: {
  text: string;
  /** 空が開ききったか。開いている途中の線と字を重ねない */
  shown: boolean;
}) {
  const words = (text.match(WORD) ?? []).map((word) => [...word]);
  // 各まとまりの 1 文字目が、文全体の何文字目にあたるか。空白も 1 文字に数える
  const starts = words.map((_, w) =>
    words.slice(0, w).reduce((sum, chars) => sum + chars.length, 0),
  );

  return (
    <span>
      {/* 1 文字ずつ span に割ると読み上げが文字単位になりうるので、
          支援技術には素の 1 文として渡し、見た目側は隠す。 */}
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {shown &&
          words.map((chars, w) => {
            const delay = starts[w] * CHAR_STAGGER_MS;

            // 単語のあいだの空白は素のテキストのまま置く。ここが唯一の
            // 折り返しどころになり、行末に来たぶんは中央揃えから外れて
            // 消えてくれる (inline-block の中に入れると幅を持ったまま残る)。
            return /\s/.test(chars.join("")) ? (
              " "
            ) : (
              <span key={w} className="whitespace-nowrap">
                {chars.map((char, c) => (
                  <span
                    key={c}
                    className="hero-welcome-char"
                    style={
                      {
                        "--char-delay": `${delay + c * CHAR_STAGGER_MS}ms`,
                      } as CSSProperties
                    }
                  >
                    {char}
                  </span>
                ))}
              </span>
            );
          })}
      </span>
    </span>
  );
}

export function HeroSection({ labels }: { labels: HeroLabels }) {
  const [isExpanded, setIsExpanded] = useState(false);
  // 一度でも全画面から戻ったか。戻りのモーフを挟む回だけ、ブロックは
  // Canvas を作るのを待つ
  const [returning, setReturning] = useState(false);
  const [revealed, setRevealed] = useState(false);
  // 展開する瞬間にブロックが描いていた 1 枚。モーフの下敷きに使う
  const [snapshot, setSnapshot] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const captureRef = useRef<(() => string | null) | null>(null);
  // useReducedMotion はハイドレーションの 1 回目から実際の設定を返すので、
  // そのまま使うとサーバーの木 (無地) と食い違う。済むまでは null にしておく。
  const hydrated = useHydrated();
  const reducedMotion = useReducedMotion();
  const prefersReducedMotion = hydrated ? reducedMotion : null;
  const supportsWebGL = useWebGLSupported();
  useFrozenViewportHeight();
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === "dark" ? "dark" : "light";

  // 静止画へ倒すのは WebGL が無いか、動きを減らす設定のときだけ。どちらも
  // まだ分からない間(サーバと水和の 1 回目)は無地で、どちらにも倒さない。
  const still =
    supportsWebGL === false || prefersReducedMotion === true || failed;
  // resolvedTheme が決まる前に始めると、暗いテーマでも一度昼の空を
  // 組み立ててから夜へ切り替わってしまう。
  const live = supportsWebGL === true && !still && Boolean(resolvedTheme);
  // 読み込みの間、ブロックは出さず中央の線だけが見えている。挨拶文もその線と
  // 重ねず、空が開ききってから出す(1 文字ずつの出現もそこで見せたい)。
  const shown = still || revealed;
  // 全画面へ開けるか。動きを減らす設定ではモーフごと畳んであるので開かない。
  const canExpand = prefersReducedMotion === false;
  // 全画面への誘いを出す頃合い。ホバー (デスクトップ) は CSS が持つので、
  // JS が数えるのは滞在のほうだけ。
  const [dwelled, setDwelled] = useState(false);

  const close = useCallback(() => {
    setReturning(true);
    setIsExpanded(false);
  }, []);
  const onRevealed = useCallback(() => setRevealed(true), []);
  const onFailed = useCallback(() => setFailed(true), []);
  const onCapture = useCallback((capture: () => string | null) => {
    captureRef.current = capture;
  }, []);

  const expand = useCallback(() => {
    // まだ絵が出ていない間の Canvas は組み立ての途中で、撮っても意味のある
    // 絵にならない。その場合は下敷きなしで無地から展開する。
    setSnapshot(revealed ? (captureRef.current?.() ?? null) : null);
    setIsExpanded(true);
  }, [revealed]);

  // 数え始めは空が開ききってから。読み込みに時間がかかった画面では、絵と
  // ほぼ同時に案内まで出ることになり、1 文字ずつ出ている挨拶文と重なって
  // 騒がしい。一度出したら引っ込めない (案内は消えるものではない)。
  useEffect(() => {
    if (!shown || dwelled) return;
    const timer = setTimeout(() => setDwelled(true), DWELL_MS);
    return () => clearTimeout(timer);
  }, [shown, dwelled]);

  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isExpanded, close]);

  return (
    <LayoutGroup>
      {/* フローに置くのはブロックだけ。挨拶文は absolute でブロックに吊るす。
          フローに残すと合計が中央に揃ってしまい、ブロック自身がそのぶんずれる。

          --hero-reserve はブロック以外がこの画面で使う高さ。ブロックを画面の
          中央に置く以上、上下には必ず同じだけ空くので、厳しい方の 2 倍を取る。

            下 = テーマ切替 (下端からの浮き + h-16 の 4rem にひと呼吸 1rem)
                 + 間隔
               = モバイル 4rem + 5rem + 2rem / rail 3rem + 5rem + 3rem
               = 11rem
            上 = 3.875rem (モバイルのヘッダー: py-4 + 行 1.875rem)
                 ※ 挨拶文はブロックに重なるので数えない。rail 以上はヘッダーも
                   無いので 0

          下が厳しいので 11rem x 2 = 22rem。モバイルと rail で同じ値になる。
          以前は浮きが 2.5rem で、間隔の 3.5rem を About への導線 (行 1.5rem +
          間隔 2rem) が使っていた。導線はヒーローの下のプロフィールへ移し、
          空いたぶんでテーマ切替を浮かせた ── 合計を 11rem に保ったので、
          ブロックの大きさは変わらない。

          short (縦 31rem 未満) だけは page 側が余白で居場所を作り、中央では
          なくその余白の中に据える。上下が非対称になるぶん倍を取らずに済み、
          天の余白を pt、地を pb とすると h <= --hero-h - 14.5rem - pt。
          rail 以上は pt が 0 なので 14.5rem、モバイルはヘッダーぶん 3.875rem を
          足して 18.5rem (端数は切り上げ)。

          ここに出てくる数はどれもブロック以外の高さなので、ブロックの比を
          16:9 から 4:3 へ変えても動かない。比が効くのは幅のほうで、幅で
          決まる高さ (w * 3/4) が予算を超えたときに初めて下の max-w が働く。 */}
      <div className="relative w-full max-w-3xl rail:max-w-[min(48rem,calc(86%-274px-3rem))] [--hero-reserve:22rem] max-rail:short:[--hero-reserve:18.5rem] rail:short:[--hero-reserve:14.5rem]">
        {/* aspect は幅からしか高さを決めないので、低い画面 (横向きの端末など) では
            ブロックだけで画面を越えてしまう。残り高さから逆算した幅で頭を押さえ、
            比を保ったまま縮ませる。max() は予算が尽きたときに幅が 0 や負に
            なって消えないための下限。max-w の係数は必ず aspect と同じ比にする
            (ここが食い違うと、高さで押さえた側の枠だけが別の比になる)。

            upright (狭い縦長の画面) だけ 4:3 に詰める。横長の枠を縦長の画面に
            置くと、絵が細い帯になって主役の入道雲の背丈が出ない。比を変えても
            縦の見え方は動かず横だけが切れるので、切れたぶんはカメラの yaw で
            取り戻す ── その対は sceneConfig の HERO_FRAMING が持っている。 */}
        <div className="group relative mx-auto aspect-[16/9] w-full max-w-[calc(max(9rem,var(--hero-h,100svh)-var(--hero-reserve))*16/9)] upright:aspect-[4/3] upright:max-w-[calc(max(9rem,var(--hero-h,100svh)-var(--hero-reserve))*4/3)]">
          {/* この h1 は絵のブロックの子。inset-x-0 / top-[22%] / bottom-0 は
              どれもブロックの箱を指す ── 上の 55.3% の導出がずっと前提にして
              いたのがこの箱で、以前は外側のラッパーに吊るしていたため、高さの
              予算でブロックだけが細くなる画面で字が絵の外へはみ出していた。
              縦は変わらない (ラッパーの唯一のフロー子がブロックなので、
              ラッパーの箱は 0..ブロック高で一致する)。 */}
          {/* 挨拶文は水平線より下、海の上に重ねる。空には雲が湧くので、字が乗る
              のは面の落ち着いた水側がいい。

              水平線の高さはカメラから出る。画面の中央からの隔たりは
              tan(pitch) / (2 * tan(fov/2)) で、既定 (pitch 0.055 / fov 55) なら
              ブロックの上から 55.3%。この式に比が入っていないのは、three の fov が
              垂直基準で、枠を 16:9 から 4:3 へ詰めても縦の見え方が動かないため。
              画枠を変えても水平線は 55.3% のままなので、この 22% も据え置ける
              (fov を触ったときだけ動く。55→62 なら 54.6%)。
              字の中心はその下の 61% に置く (top を 22%
              にすると、下辺との中点がちょうど 61%)。字の高さの半分が 3% ほどな
              ので、上辺と水平線の間はまだ空く。ポインタ追従で pitch は ±0.12
              振れ、上を向ききると水平線が 67% まで下がって字を越すが、それは
              見回している間だけの一瞬で、据わりの良さを取った。
              sceneConfig の CAMERA か POINTER_LOOK を触ったらここも計算し直す。

              色はテーマによらず白。昼は海面に日のギラつきの帯が出て白と
              白がぶつかるので、輪郭を拾わせる影は残す。ただし下向きの
              オフセットを持たせると字だけが絵から浮いて「貼り付けた」ように
              見えるので、中心対称の淡いハロー 1 本だけにする。
              狭い幅ではブロックも小さいので、字を一回り落として左右に逃げを作り、
              横向きの端末 (short) も絵が 256px まで縮むので、幅が md 以上でも
              小さい字のままにする (2 行になると水平線に掛かる)。
              それでも入らなければ折り返させる (中央揃えなので 2 行でも崩れない)。

              ここに来る文はロケールによらず英語 (page.tsx の labels を参照)。
              30 字を超えて狭い画面では折り返すが、単語のまとまりで折れるので
              読める (WORD の説明を参照)。日本語を出していた頃は 17 字ぶんが
              1 行に載るかどうかの瀬戸際で、字 (1em) と字間 (0.2em) の 1 字 1.2em
              から text-xs (このサイトでは 13px) で 265px、使える幅 (画面幅 -
              ページの px-6 と h1 の px-4 で 80px) から 345px 以上なら 1 行、と
              見積もっていた ── ja に戻すならこの計算に戻ること。
              pointer-events-none にして、文字の上でもブロックを押せるようにする。

              lang は文書 (ja) とずれるので h1 で立て直す。読み上げに日本語の音で
              英文を読ませないため。t() に戻すときは対で外すこと。 */}
          {!isExpanded && (
            <h1
              lang="en"
              className="pointer-events-none absolute inset-x-0 bottom-0 top-[22%] z-10 grid place-items-center px-4 text-center text-xs font-medium tracking-[0.2em] text-white [text-shadow:0_0_12px_rgb(0_0_0/0.3)] md:not-short:text-sm"
            >
              <Welcome text={labels.welcome} shown={shown} />
            </h1>
          )}
          {!isExpanded && (
            <HeroBlock
              onClick={prefersReducedMotion || !shown ? undefined : expand}
              disabled={!shown}
              ariaLabel={labels.expand}
              mode={mode}
              live={live}
              still={still}
              underlay={snapshot}
              returning={returning}
              inviting={dwelled && canExpand}
              onCapture={onCapture}
              onRevealed={onRevealed}
              onFailed={onFailed}
            />
          )}
          {/* 全画面への誘い。ブロックの中、海の上に置く ── 枠も背景も付けない。
              囲った瞬間にボタンという UI 部品になって、世界の中の言葉ではなく
              なる。行き先は「全画面表示」ではなく「近づく」で言う。

              出す条件は 2 つで、どちらでも同じ言葉が同じ尺で出る。
                ・ホバー (group-hover) ── カーソルが近づいたら言葉が現れる、で
                  所作と意味が一致する。タッチでは :hover が付かないので、
                  デバイスを見て分岐する必要がない
                ・滞在 (data-near) ── ホバーの無い端末でも案内が届くように

              尺と曲線は revealTransition が 1 箇所で持つ。あとで足すナビの
              ホバーと完全に揃っている必要があるので、クラス名で書かない。
              押せるのはブロック自身なので pointer-events-none で通す
              (この span がホバーを奪うと、出た瞬間に消えて明滅する)。

              出すのは空が開ききってから、かつ押せば開く回だけ。読み込みの
              最中はまだ押せないし、押しても開かない回 (動きを減らす設定) も
              あって、どちらも近づけないのに誘うことになる。 */}
          {!isExpanded && shown && canExpand && (
            <span
              aria-hidden
              data-near={dwelled ? "" : undefined}
              style={revealTransition}
              // 12px は @theme のスケールに無い値。挨拶文 (text-xs = 13px) より
              // さらに一段落としたいが、下にもう段が無いので直に書く。
              className="pointer-events-none absolute inset-x-0 bottom-[7%] z-10 px-4 text-center text-[0.75rem] tracking-[0.2em] text-white/85 opacity-0 transition-opacity [text-shadow:0_0_12px_rgb(0_0_0/0.3)] group-hover:opacity-100 motion-reduce:transition-none data-[near]:opacity-100"
            >
              {labels.closer}
            </span>
          )}
        </div>
      </div>
      {/* ブロックのラッパーの外 = page のセクションに対して置く (LayoutGroup は
          DOM を持たない)。セクションの右下に吊るす。 */}
      {!isExpanded && shown && <ScrollCue />}
      <AnimatePresence>
        {isExpanded && (
          <HeroFullscreen
            mode={mode}
            still={still}
            snapshot={snapshot}
            onClose={close}
            closeLabel={labels.close}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
