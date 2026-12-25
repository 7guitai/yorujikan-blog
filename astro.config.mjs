// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { readPostMeta } from './scripts/post-meta.mjs';

const posts = readPostMeta('./src/content/ripigai');
const postOf = (url) => posts.get(url.match(/\/blog\/([^/]+)\/$/)?.[1] ?? '');

// https://astro.new/config
// 終了したセール記事（frontmatter noindex: true と連動。次回セール時に外す）
// Amazonブラックフライデー2026（11/30〜12/7）終了、楽天スーパーSALE（12/4〜11）終了
const NOINDEX_SLUGS = [
  'amazon-bf-cosme-skincare-best5',
  'amazon-bf-food-best5',
  'amazon-bf-pet-best5',
  'amazon-black-friday-best5',
  'super-sale-cosme-checklist',
  'super-sale-food-case-checklist',
  'super-sale-nichiyohin-case-checklist',
  'super-sale-pet-bulk-best5',
  'rakuten-daikanshasai-food-stock-best5',
  'rakuten-daikanshasai-nichiyo-best5',
  'rakuten-daikanshasai-pet-best5',
  'rakuten-daikanshasai-cosme-best5',
  'rakuten-daikanshasai-baby-best5',
];

export default defineConfig({
  site: 'https://ripigai-zukan.pages.dev',
  integrations: [
    sitemap({
      // タグ一覧ページは薄い一覧ページのため noindex 化し、サイトマップからも除外する
      // 終了セール記事もサイトマップから除外する（noindex メタと併用）
      filter: (page) =>
        !page.includes('/tags/') &&
        !NOINDEX_SLUGS.some((slug) => page.includes(`/blog/${slug}/`)) &&
        !postOf(page)?.noindex,
      // 記事の更新日（updatedDate、なければpubDate）を lastmod として出力する
      serialize: (item) => ({ ...item, lastmod: postOf(item.url)?.lastmod }),
    }),
    mdx(),
  ],
});
