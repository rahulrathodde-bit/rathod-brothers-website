import { cache } from 'react';
import { q } from './db';
import type { Locale } from '@/i18n/routes';

export type Img = { id: string; width: number; height: number; alt: string; credit: string; sourceUrl: string; placeholder: boolean };
type Values = Record<string, string | string[]>;
type Row = {
  id: string; type: string; slug: string; position: number; image_id: string | null; updated_at: Date;
  data: Partial<Record<Locale, Values>> & { shared?: Record<string, string> };
  width: number; height: number; alt: Partial<Record<Locale, string>>; credit: string; source_url: string; placeholder: boolean;
};

/** An entry in one language. Empty translations fall back to English. */
export type Entry = {
  id: string; type: string; slug: string; updatedAt: Date; image: Img | null;
  shared: Record<string, string>;
  name: string; summary: string; body: string;
  text: (key: string) => string;
  list: (key: string) => string[];
};

const load = cache(() =>
  q<Row>(`select e.id, e.type, e.slug, e.position, e.image_id, e.data, e.updated_at,
                 m.width, m.height, m.alt, m.credit, m.source_url, m.placeholder
          from entries e left join media m on m.id = e.image_id
          where e.status = 'published' order by e.type, e.position, e.created_at`),
);

function localise(r: Row, locale: Locale): Entry {
  const pick = (key: string) => {
    const v = r.data[locale]?.[key];
    return v && v.length ? v : r.data.en?.[key];
  };
  const text = (key: string) => {
    const v = pick(key);
    return typeof v === 'string' ? v : '';
  };
  return {
    id: r.id, type: r.type, slug: r.slug, updatedAt: r.updated_at, shared: r.data.shared ?? {},
    image: r.image_id
      ? { id: r.image_id, width: r.width, height: r.height, alt: r.alt[locale] || r.alt.en || '', credit: r.credit, sourceUrl: r.source_url, placeholder: r.placeholder }
      : null,
    name: text('name'), summary: text('summary'), body: text('body'),
    text,
    list: (key) => {
      const v = pick(key);
      return Array.isArray(v) ? v.filter(Boolean) : [];
    },
  };
}

export async function getEntries(type: string, locale: Locale) {
  return (await load()).filter((r) => r.type === type).map((r) => localise(r, locale));
}
export async function getEntry(type: string, slug: string, locale: Locale) {
  const r = (await load()).find((x) => x.type === type && x.slug === slug);
  return r ? localise(r, locale) : null;
}
export async function getAllEntries(locale: Locale) {
  return (await load()).map((r) => localise(r, locale));
}
export async function getNews(locale: Locale) {
  return (await getEntries('news', locale)).sort((a, b) => (b.shared.date ?? '').localeCompare(a.shared.date ?? ''));
}

export const getSettings = cache(async (): Promise<Record<string, string>> => {
  const rows = await q<{ key: string; value: string }>('select key, value from settings');
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
});

// On Vercel the address comes from the project itself until SITE_URL is set.
const vercelUrl = () => (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
export const siteUrl = () => (process.env.SITE_URL || vercelUrl() || 'http://localhost:3000').replace(/\/$/, '');
export const digits = (phone = '') => phone.replace(/\D/g, '');
export const waLink = (number: string | undefined, text: string) => `https://wa.me/${digits(number)}?text=${encodeURIComponent(text)}`;
