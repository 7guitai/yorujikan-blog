// サイドバー検索のサジェスト用データ。検索欄にフォーカスしたときに site.js が読み込む。
// （全ページのHTMLに全記事のタイトルを埋め込むと、記事が増えるほど全ページが重くなるため分離）
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
    .map((post) => ({ title: post.data.title, url: `${base}blog/${post.id}/` }));
  const news = (await getCollection('news', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
    .map((post) => ({ title: post.data.title, url: `${base}news/${post.id}/` }));
  return new Response(JSON.stringify([...posts, ...news]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
