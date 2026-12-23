// トップページのページネーション設定（Phase 2: 2026-12-23）
// 1ページ目: 特集1本 + グリッド19本 = 20本
// 2ページ目以降: グリッド20本ずつ
export const PAGE_SIZE = 20;

export function totalPages(count: number): number {
  if (count <= PAGE_SIZE) return 1;
  return 1 + Math.ceil((count - PAGE_SIZE) / PAGE_SIZE);
}

/** nページ目（1始まり）に表示する記事を切り出す */
export function pagePosts<T>(posts: T[], page: number): T[] {
  const start = (page - 1) * PAGE_SIZE;
  return posts.slice(start, start + PAGE_SIZE);
}
