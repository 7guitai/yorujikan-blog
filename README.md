# テック図鑑（ガジェット比較＋AIニュース）

「テック図鑑｜ガジェット比較とAIニュース」。Astro製の静的サイトです。
スペック・価格・レビュー件数などの数字をもとに、ワイヤレスイヤホンやモバイルバッテリーなどのガジェットを比較します。あわせて、AIモデルの発表やアップデートなどのAIニュースを解説します。記事は体験談ではなく、スペック・価格・レビュー傾向の比較が中心です。

- サイトのURL: https://tech-zukan.pages.dev （`astro.config.mjs` の `site` で管理）
- ガジェット比較記事は `src/content/tech/` の Markdown/MDX ファイル
- AIニュース記事は `src/content/ai-news/` の Markdown/MDX ファイル
- フッターと運営者情報に、Amazonアソシエイト・楽天アフィリエイト参加の表記を入れています
- 記事ページのタイトル直下に、PR・生成AI活用の開示文が自動表示されます（`src/pages/blog/[slug].astro`・`src/pages/news/[slug].astro`）

## 運用手順（記事の公開まで）

1. `src/content/tech/` または `src/content/ai-news/` に Markdown/MDX ファイルを新規作成する（ファイル名がそのまま URL の slug になります。英小文字とハイフン推奨）
2. 下記の frontmatter を付ける
3. GitHub リポジトリへ push する（ブランチ `tech`）
4. ホスティング側（Cloudflare Pages プロジェクト `tech-zukan`）が自動でビルド・デプロイする

公開前のローカル確認:

```bash
npm install   # 初回のみ
npm run dev   # 開発サーバー
npm run build # 本番ビルド（dist/ に出力）
```

## frontmatter の書き方

```markdown
---
title: "記事タイトル"
description: "検索結果に表示される要約。100〜120字程度"
pubDate: 2026-12-18
category: "ワイヤレスイヤホン"
tags: ["ノイズキャンセリング", "1万円以下"]
draft: false
---
```

| 項目 | 必須 | 説明 |
| --- | --- | --- |
| title | ○ | 記事タイトル |
| description | ○ | メタディスクリプション兼一覧ページの要約 |
| pubDate | ○ | 公開日（YYYY-MM-DD） |
| updatedDate | - | 更新日（任意） |
| category | ○ | カテゴリー（ガジェット記事は「ワイヤレスイヤホン」「モバイルバッテリー」など、AIニュース記事は「AIニュース」） |
| tags | - | タグの配列。省略時は空 |
| draft | - | `true` にするとビルド対象から外れる（下書き）。省略時は `false` |

## 商品リンクのルール

- Amazonリンクは `https://www.amazon.co.jp/dp/<ASIN>?tag=kobebooka1-22` の形式で統一する（`ProductCard` / `ProductBanner` に `asin` を渡すと自動生成される）
- 楽天リンクは `https://hb.afl.rakuten.co.jp/ichiba/59858a7e.4d99bd68.59858a7f.8f519b2d/?pc=<URLエンコードした商品URL>` の形式で統一する
- 価格を書く場合は「執筆時点の目安」である旨と、変動する旨を記事内に注記する
- 価格・スペック・レビュー件数は出典で確認できた値だけを使い、捏造しないこと
- 公開前に全アフィリエイトリンクの着地確認をすること
- 医療効果の断定や誇大表現は書かない

## ディレクトリ構成

```
.
├── astro.config.mjs        # site URL 等の設定
├── public/                 # 静的ファイル（robots.txt, favicon 等）
├── src/
│   ├── content.config.ts   # コンテンツコレクション定義（blog=tech, news=ai-news）
│   ├── content/tech/       # ガジェット比較記事
│   ├── content/ai-news/    # AIニュース記事
│   ├── layouts/Base.astro  # 共通レイアウト（SEOメタ・ヘッダー・フッター）
│   └── pages/
│       ├── index.astro         # トップページ（カテゴリー一覧＋最新記事＋AIニュース）
│       ├── about.astro         # 運営者情報
│       ├── privacy.astro       # プライバシーポリシー
│       ├── disclaimer.astro    # 免責事項
│       ├── categories/[category].astro # カテゴリー別記事一覧
│       ├── blog/[slug].astro   # ガジェット比較記事ページ
│       └── news/               # AIニュース一覧＋記事ページ
└── package.json
```
