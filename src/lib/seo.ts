import type { Metadata } from 'next';
import { localPath, locales, type Locale } from '@/i18n/routes';
import { siteUrl, type Entry, type Img } from './content';

export function pageMeta(locale: Locale, path: string, o: { title: string; description?: string; image?: Img | null; article?: boolean }): Metadata {
  const url = siteUrl() + localPath(locale, path);
  const images = o.image ? [{ url: `${siteUrl()}/media/${o.image.id}`, width: o.image.width, height: o.image.height, alt: o.image.alt }] : [`${siteUrl()}/og.png`];
  return {
    title: o.title,
    description: o.description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [l, siteUrl() + localPath(l, path)])), 'x-default': siteUrl() + path },
    },
    openGraph: { title: o.title, description: o.description, url, siteName: 'Rathod Brothers', locale: { en: 'en_IN', hi: 'hi_IN', kn: 'kn_IN' }[locale], type: o.article ? 'article' : 'website', images },
    twitter: { card: 'summary_large_image' },
  };
}

/** A one-line summary is too short for search results, so the start of the main text is added. */
function describe(e: Entry) {
  if (e.summary.length >= 60 || !e.body) return e.summary;
  const text = `${e.summary} ${e.body.replace(/^(## |- )/gm, '').replace(/\s+/g, ' ')}`;
  return text.length <= 160 ? text : text.slice(0, 157).replace(/\s\S*$/, '') + '…';
}

export const entryMeta = (locale: Locale, path: string, e: Entry, suffix: string) =>
  pageMeta(locale, path, { title: e.text('seoTitle') || `${e.name} | ${suffix}`, description: e.text('seoDescription') || describe(e), image: e.image });
