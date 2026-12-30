import { content } from '@/content';
import { images } from '@/content/images';
import sizes from '@/content/photo-sizes.json';
import { settings } from '@/content/settings';
import type { SeedEntry } from '@/content/types';
import type { Locale } from '@/i18n/routes';

/** `id` is the file name in public/media. */
export type Img = { id: string; width: number; height: number; alt: string; credit: string; sourceUrl: string; placeholder: boolean };

/** An entry in one language. Empty translations fall back to English. */
export type Entry = {
  id: string; type: string; slug: string; image: Img | null;
  shared: Record<string, string>;
  name: string; summary: string; body: string;
  text: (key: string) => string;
  list: (key: string) => string[];
};

const at = { en: 0, hi: 1, kn: 2 } as const;
const photos = new Map(images.map((i) => [i.file, i]));

function photo(file: string, locale: Locale): Img {
  const p = photos.get(file);
  const size = (sizes as unknown as Record<string, [number, number]>)[file];
  if (!p || !size) throw new Error(`Photo ${file} is missing from src/content/images.ts or public/media. Run npm run photos.`);
  return { id: `${file}.webp`, width: size[0], height: size[1], alt: p.alt[at[locale]] || p.alt[0], credit: p.by, sourceUrl: p.page, placeholder: Boolean(p.page) };
}

function localise(type: string, e: SeedEntry, locale: Locale): Entry {
  const text = (key: string) => {
    const v = e[key];
    return Array.isArray(v) && typeof v[0] === 'string' ? (v[at[locale]] as string) || v[0] : '';
  };
  return {
    id: `${type}-${e.slug}`, type, slug: e.slug, shared: e.shared ?? {}, image: e.image ? photo(e.image, locale) : null,
    name: text('name'), summary: text('summary'), body: text('body'),
    text,
    list: (key) => {
      const v = e[key];
      return Array.isArray(v) && Array.isArray(v[0]) ? (v as string[][]).map((t) => t[at[locale]] || t[0]).filter(Boolean) : [];
    },
  };
}

const made = new Map<string, Entry[]>();
export async function getEntries(type: string, locale: Locale) {
  const key = `${type} ${locale}`;
  if (!made.has(key)) made.set(key, (content[type] ?? []).filter((e) => !e.draft).map((e) => localise(type, e, locale)));
  return [...made.get(key)!];
}
export async function getEntry(type: string, slug: string, locale: Locale) {
  return (await getEntries(type, locale)).find((e) => e.slug === slug) ?? null;
}
export async function getAllEntries(locale: Locale) {
  return (await Promise.all(Object.keys(content).sort().map((type) => getEntries(type, locale)))).flat();
}
export async function getNews(locale: Locale) {
  return (await getEntries('news', locale)).sort((a, b) => (b.shared.date ?? '').localeCompare(a.shared.date ?? ''));
}
/** For generateStaticParams: every page of a type is built in advance. */
export const slugs = (type: string) => (content[type] ?? []).filter((e) => !e.draft).map((e) => ({ slug: e.slug }));

export const getSettings = async (): Promise<Record<string, string>> => settings;

// On Vercel the address comes from the project itself until SITE_URL is set.
const vercelUrl = () => (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
export const siteUrl = () => (process.env.SITE_URL || vercelUrl() || 'http://localhost:3000').replace(/\/$/, '');
export const digits = (phone = '') => phone.replace(/\D/g, '');
export const waLink = (number: string | undefined, text: string) => `https://wa.me/${digits(number)}?text=${encodeURIComponent(text)}`;
