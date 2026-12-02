/**
 * seed から決定的に 0..1 を返す乱数。mulberry32(周期も分布も素直な整数 PRNG)。
 *
 * ヒーローの形や星の配置は Math.random ではなくこれで作る。静止画キャプチャと
 * 実シーンで絵が食い違うと、ポスターと Canvas を差し替えた瞬間に絵が飛ぶ。
 * 描画のたびに結果が変わらないので、React の描画が純粋なままにもなる。
 */
export function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
