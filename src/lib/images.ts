// 縮小版WebP画像のパスを返す。
// 実体は prebuild（scripts/decode-images.mjs）が public/images/w<幅>/ に生成する。
// 生成されていない場合（sharpが使えない環境など）は元の画像パスをそのまま返す。
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export type ImageWidth = 320 | 640 | 1200;

export function resized(path: string | undefined, width: ImageWidth): string | undefined {
  const match = path?.match(/^\/images\/(hero-[^/]+)\.jpg$/);
  if (!match) return path;
  const candidate = `/images/w${width}/${match[1]}.webp`;
  return existsSync(join(process.cwd(), 'public', candidate)) ? candidate : path;
}

/** 記事冒頭のアイキャッチ用 srcset。縮小版がなければ undefined */
export function heroSrcset(path: string | undefined, base: string): string | undefined {
  const widths: ImageWidth[] = [640, 1200];
  const entries = widths
    .map((width) => ({ width, url: resized(path, width) }))
    .filter(({ url }) => url && url !== path)
    .map(({ width, url }) => `${base}${(url as string).slice(1)} ${width}w`);
  return entries.length === widths.length ? entries.join(', ') : undefined;
}
