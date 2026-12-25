// トップページとカテゴリーページの上部に固定表示する記事（新着に流されないようにする）。
// 検索での表示回数が多い記事を中心に選ぶ。入れ替えるときはこの配列だけを編集する。
// 参考: 2026-12-23時点のSearch Consoleの表示回数上位（靴下・おむつ・クレンジング・キッチンマット・シートマスク）
export const PICKUP_SLUGS = [
  'warm-socks-best5',
  'diaper-price-per-piece',
  'cleansing-under-2000yen',
  'kitchen-mat-best5',
  'sheet-mask-best5',
  'winter-warm-slippers-best5',
  'cleansing-oil-best5',
  'diaper-best5',
  'cat-litter-best5',
  'pet-food-bulk-vs-teiki',
  'protein-best5',
  'water-sparkling-case-best5',
];

/** PICKUP_SLUGS の順に、posts に含まれる公開記事だけを返す */
export function pickupPosts<T extends { id: string }>(posts: T[], limit: number): T[] {
  const byId = new Map(posts.map((post) => [post.id, post]));
  return PICKUP_SLUGS.flatMap((slug) => byId.get(slug) ?? []).slice(0, limit);
}
