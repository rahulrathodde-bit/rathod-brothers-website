// Loads the starting content once. After that it does nothing, so items deleted in the dashboard stay deleted.
// To add back starting items that are missing: npm run db:seed -- --add-missing
import { readFileSync } from 'node:fs';
import pg from 'pg';
import sharp from 'sharp';
import { services } from '../seed/content/services.ts';
import { courses, facilities } from '../seed/content/courses.ts';
import { ventures, products } from '../seed/content/enterprises.ts';
import { pages, blocks, leaders, offices, gallery, news } from '../seed/content/pages.ts';
import { destinations, faqs } from '../seed/content/destinations.ts';
import { buildPackages, stays } from '../seed/content/packages.ts';
import { guides } from '../seed/content/guides.ts';
import { legal } from '../seed/content/legal.ts';
import { images } from '../seed/content/images.ts';
import type { SeedEntry } from '../seed/content/types.ts';

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
if (!process.argv.includes('--add-missing') && (await client.query("select 1 from settings where key = 'seeded'")).rowCount) {
  console.log('Starting content was already loaded. Nothing changed.');
  await client.end();
  process.exit(0);
}

const imageIds: Record<string, string> = {};
for (const im of images) {
  const filename = `${im.file}.jpg`;
  const found = await client.query('select id from media where filename = $1 and source_url = $2', [filename, im.page]);
  if (found.rows[0]) {
    imageIds[im.file] = found.rows[0].id;
    continue;
  }
  const { data, info } = await sharp(readFileSync(new URL(`../seed/images/${filename}`, import.meta.url))).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
  const { rows } = await client.query(
    `insert into media (filename, mime, bytes, width, height, alt, credit, licence, source_url, placeholder)
     values ($1, 'image/webp', $2, $3, $4, $5, $6, $8, $7, $9) returning id`,
    [filename, data, info.width, info.height, { en: im.alt[0], hi: im.alt[1], kn: im.alt[2] }, im.by, im.page, im.page ? 'Unsplash licence' : 'Supplied by the owner', Boolean(im.page)],
  );
  imageIds[im.file] = rows[0].id;
}

const isText = (v: unknown): v is string[] => Array.isArray(v) && typeof v[0] === 'string';

function toData(e: SeedEntry) {
  const data: Record<string, Record<string, unknown>> = { en: {}, hi: {}, kn: {}, shared: { ...e.shared } };
  for (const [key, v] of Object.entries(e)) {
    if (!Array.isArray(v)) continue;
    (['en', 'hi', 'kn'] as const).forEach((l, i) => {
      data[l][key] = isText(v) ? v[i] : (v as unknown as string[][]).map((t) => t[i]);
    });
  }
  return data;
}

const today = new Date().toISOString().slice(0, 10);
const sets: Record<string, SeedEntry[]> = {
  page: pages, block: blocks, destination: destinations, faq: faqs, guide: guides, package: buildPackages(destinations), stay: stays, service: services, course: courses, facility: facilities, venture: ventures,
  product: products, leader: leaders, office: offices, gallery, legal,
  news: news.map((n) => ({ ...n, shared: { date: today } })),
};
let added = 0;
for (const [type, entries] of Object.entries(sets)) {
  for (const [position, e] of entries.entries()) {
    if (e.image && !imageIds[e.image]) throw new Error(`Unknown image ${e.image} in ${type}/${e.slug}`);
    const r = await client.query(
      `insert into entries (type, slug, position, status, image_id, data) values ($1, $2, $3, $4, $5, $6) on conflict (type, slug) do nothing`,
      [type, e.slug, position, e.draft ? 'draft' : 'published', e.image ? imageIds[e.image] : null, toData(e)],
    );
    added += r.rowCount ?? 0;
  }
}

const mail = 'Kumar@rathodbrothers.com';
const settings: Record<string, string> = {
  phone: '+91 98673 39454', whatsapp: '+91 98673 39454', email: mail,
  mail_general: mail, mail_travel: mail, mail_admission: mail, mail_partnership: mail, mail_distribution: mail,
};
for (const [k, v] of Object.entries(settings)) await client.query('insert into settings (key, value) values ($1, $2) on conflict (key) do nothing', [k, v]);
await client.query("insert into settings (key, value) values ('seeded', now()::text) on conflict do nothing");
await client.end();
console.log(`Seed complete: ${added} entries added.`);
