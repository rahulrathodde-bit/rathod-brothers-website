// Prepares photos for the website: npm run photos
// Put .jpg or .png files in public/media first. They become .webp, and every size is written to src/content/photo-sizes.json.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const dir = new URL('../public/media/', import.meta.url);
for (const f of readdirSync(dir).filter((x) => /\.(jpe?g|png)$/i.test(x))) {
  const to = f.replace(/\.\w+$/, '.webp');
  writeFileSync(new URL(to, dir), await sharp(readFileSync(new URL(f, dir))).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer());
  rmSync(new URL(f, dir));
}
const sizes: Record<string, [number, number]> = {};
for (const f of readdirSync(dir).filter((x) => x.endsWith('.webp')).sort()) {
  const { width, height } = await sharp(readFileSync(new URL(f, dir))).metadata();
  sizes[f.slice(0, -5)] = [width!, height!];
}
writeFileSync(new URL('../src/content/photo-sizes.json', import.meta.url), JSON.stringify(sizes).replace(/\],/g, '],\n') + '\n');
console.log(`${Object.keys(sizes).length} photos ready.`);
