/**
 * 記事のカードの寸法と星。OG 画像 (lib/og.tsx) と、記事ページの冒頭のカード
 * (components/blog/ArticleHeroCard) が同じ値を使う。一覧のサムネイル (= OG 画像)
 * から冒頭のカードへモーフするので、2 つがずれると中身が跳ねて見える。
 *
 * 単位は 1200x630 の画像の px。
 */
export const ogSize = { width: 1200, height: 630 };

/** 名乗りの前に置く顔写真の直径。 */
export const AVATAR_SIZE = 80;

/** 枠 (星空が見える帯) の太さ。 */
export const FRAME = 40;
/** カードの内側の余白。 */
export const CARD_PADDING = 48;
/** 見出しの最終行と名乗りの間に残す隙間。 */
export const FOOTER_GAP = 16;

type Star = {
  x: number;
  y: number;
  size: number;
  opacity: number;
};

/**
 * 枠に撒く星。
 *
 * ダークモードのヒーローが星空なので、記事の OG でも同じ題材を出す。
 * 乱数は決定的 (mulberry32 を固定の種で回す) にしてある ── ビルドのたびに
 * 星の配置が変わると、記事ごとに違う空になって「同じサイトのカード」に
 * 見えなくなるため。
 *
 * カードに隠れる内側の座標は捨てて、帯の中にだけ置く。角が丸いぶん四隅は
 * カードが覆わないので、そこだけ自然に星が濃くなる。
 */
function generateStars(count: number): Star[] {
  let seed = 0x9e3779b9;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const stars: Star[] = [];
  // 帯の外に落ちるまで引き直すので、試行回数に上限を置いて止まらないようにする。
  for (let i = 0; stars.length < count && i < count * 20; i += 1) {
    const x = random() * ogSize.width;
    const y = random() * ogSize.height;
    const hidden =
      x > FRAME &&
      x < ogSize.width - FRAME &&
      y > FRAME &&
      y < ogSize.height - FRAME;
    if (hidden) continue;

    stars.push({
      x,
      y,
      // 大半は小さな点。たまに大きいものが混ざると空に奥行きが出る。
      size: random() < 0.15 ? 3 : random() < 0.5 ? 2 : 1.5,
      opacity: 0.35 + random() * 0.55,
    });
  }
  return stars;
}

/** 星は毎回同じでよいので、モジュールを読んだときに 1 度だけ作る。 */
export const STARS = generateStars(160);

export const TITLE_FONT_SIZE = 68;
export const TITLE_LINE_HEIGHT = 1.3;
