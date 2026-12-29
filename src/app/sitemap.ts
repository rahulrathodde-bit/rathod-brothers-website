import type { MetadataRoute } from 'next';
import { contentTypes } from '@/cms/schema';
import { locales, localPath } from '@/i18n/routes';
import { getAllEntries, siteUrl } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await getAllEntries('en');
  const paths = entries.flatMap((e) => {
    const path = e.type === 'page' ? (e.slug === 'home' ? '/' : e.slug.startsWith('enquiry-') ? `/enquiry/${e.slug.slice(8)}` : `/${e.slug}`) : contentTypes[e.type]?.path?.(e.slug, e.shared);
    return path ? [{ path, at: e.updatedAt }] : [];
  });
  return paths.flatMap(({ path, at }) => locales.map((l) => ({
    url: siteUrl() + localPath(l, path), lastModified: at,
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, siteUrl() + localPath(x, path)])) },
  })));
}
