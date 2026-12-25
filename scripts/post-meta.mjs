// 記事ファイルのfrontmatterから、サイトマップ生成に必要な情報だけを読む
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * @param {string} dir 記事ディレクトリ
 * @returns {Map<string, { lastmod: string | undefined, noindex: boolean }>} slug → 情報
 */
export function readPostMeta(dir) {
  const meta = new Map();
  for (const name of readdirSync(dir)) {
    const slug = name.match(/^(.+)\.mdx?$/)?.[1];
    if (!slug) continue;
    const frontmatter = readFileSync(join(dir, name), 'utf8').split(/^---\s*$/m)[1] ?? '';
    const field = (key) => frontmatter.match(new RegExp(`^${key}:\\s*["']?([^"'\\s]+)`, 'm'))?.[1];
    const date = field('updatedDate') ?? field('pubDate');
    meta.set(slug, {
      lastmod: date ? new Date(date).toISOString() : undefined,
      noindex: field('noindex') === 'true',
    });
  }
  return meta;
}
