// 関連記事の選定。
// 共通タグを「珍しさ」で重み付けして足し合わせる。「冬」「売れ筋」のように多くの記事に
// 付いているタグより、「靴下」「紙おむつ」のように少数の記事だけが持つタグの一致を優先する。
// 同じカテゴリーは加点し、同点なら新しい記事を優先する。
interface RelatedEntry {
  id: string;
  data: { category: string; tags: string[]; pubDate: Date };
}

const SAME_CATEGORY_BONUS = 1.5;

export function relatedPosts<T extends RelatedEntry>(current: T, candidates: T[], limit: number): T[] {
  const tagCounts = new Map<string, number>();
  for (const post of candidates) {
    for (const tag of new Set(post.data.tags)) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  const tagWeight = (tag: string) => Math.log((candidates.length + 1) / (tagCounts.get(tag) ?? 1));

  const currentTags = new Set(current.data.tags);
  return candidates
    .filter((post) => post.id !== current.id)
    .map((post) => ({
      post,
      score:
        [...new Set(post.data.tags)]
          .filter((tag) => currentTags.has(tag))
          .reduce((sum, tag) => sum + tagWeight(tag), 0) +
        (post.data.category === current.data.category ? SAME_CATEGORY_BONUS : 0),
    }))
    .sort((a, b) => b.score - a.score || b.post.data.pubDate.getTime() - a.post.data.pubDate.getTime())
    .slice(0, limit)
    .map(({ post }) => post);
}
