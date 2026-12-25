// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { readPostMeta } from './scripts/post-meta.mjs';

const blog = readPostMeta('./src/content/tech');
const news = readPostMeta('./src/content/ai-news');
const postOf = (url) => {
  const [, section, slug] = url.match(/\/(blog|news)\/([^/]+)\/$/) ?? [];
  return (section === 'news' ? news : blog).get(slug ?? '');
};

// https://astro.new/config
export default defineConfig({
  site: 'https://tech-zukan.pages.dev',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/tags/'),
      // 記事の更新日（updatedDate、なければpubDate）を lastmod として出力する
      serialize: (item) => ({ ...item, lastmod: postOf(item.url)?.lastmod }),
    }),
    mdx(),
  ],
});
