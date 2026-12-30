import type { MetadataRoute } from 'next';
import { locales, localPath } from '@/i18n/routes';
import { getAllEntries, siteUrl } from '@/lib/content';
import { pathOf } from '@/lib/paths';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = (await getAllEntries('en')).flatMap((e) => pathOf(e.type, e.slug, e.shared) ?? []);
  return paths.flatMap((path) => locales.map((l) => ({
    url: siteUrl() + localPath(l, path),
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, siteUrl() + localPath(x, path)])) },
  })));
}
