import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'images-src');
const outImages = join(root, 'public', 'images');
mkdirSync(outImages, { recursive: true });

if (!existsSync(srcDir)) {
  console.log('images-src not found, skipping image decode');
} else {
  // manifest.txt があれば、そこに列挙されたファイルだけを復元する
  // （ブランチ運用時に他サイトの画像を復元しないため）。
  const manifestPath = join(srcDir, 'manifest.txt');
  let targets = null;
  if (existsSync(manifestPath)) {
    targets = new Set(
      readFileSync(manifestPath, 'utf8')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((name) => `${name}.b64`)
    );
  }
  for (const name of readdirSync(srcDir)) {
    if (!name.endsWith('.b64')) continue;
    if (targets && !targets.has(name)) continue;
    const target = name.slice(0, -4); // strip .b64
    const buf = Buffer.from(readFileSync(join(srcDir, name), 'utf8').trim(), 'base64');
    const out = target === 'ogp.png' ? join(root, 'public', 'ogp.png') : join(outImages, target);
    writeFileSync(out, buf);
    console.log(`decoded ${name} -> ${out} (${buf.length} bytes)`);
  }
}

// アイキャッチ画像（hero-*.jpg）の縮小版WebPを public/images/w<幅>/ に作る。
// 一覧のサムネイルや記事冒頭で原寸（1600px）のJPEGを読み込ませないため。
const HERO_WIDTHS = [320, 640, 1200];

async function resizeHeroes() {
  let sharp;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    console.log('sharp not available, skipping hero resize (original images are used)');
    return;
  }
  const heroes = readdirSync(outImages).filter((name) => /^hero-.+\.jpg$/.test(name));
  for (const width of HERO_WIDTHS) mkdirSync(join(outImages, `w${width}`), { recursive: true });

  let made = 0;
  for (const name of heroes) {
    const source = join(outImages, name);
    for (const width of HERO_WIDTHS) {
      const out = join(outImages, `w${width}`, name.replace(/\.jpg$/, '.webp'));
      if (existsSync(out) && statSync(out).mtimeMs >= statSync(source).mtimeMs) continue;
      try {
        await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 76 }).toFile(out);
        made += 1;
      } catch (error) {
        console.warn(`resize failed: ${name} (${width}px): ${error.message}`);
      }
    }
  }
  console.log(`resized ${heroes.length} hero images (${made} files written)`);
}

await resizeHeroes();
