import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd, PageHead, RichText } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getEntry, siteUrl, slugs } from '@/lib/content';
import { formatDate } from '@/lib/date';
import { pageMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const generateStaticParams = () => slugs('news');
export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const e = await getEntry('news', slug, locale);
  return e ? pageMeta(locale, `/news/${slug}`, { title: e.text('seoTitle') || `${e.name} | ${ui(locale)('brand')}`, description: e.text('seoDescription') || e.summary, image: e.image, article: true }) : {};
}
export default async function Article({ params }: P) {
  const { locale, slug } = await params;
  const t = ui(locale);
  const e = await getEntry('news', slug, locale);
  if (!e) notFound();
  return (
    <>
      <PageHead locale={locale} title={e.name} lead={e.summary} image={e.image} crumbs={[{ name: t('news'), path: '/news' }, { name: e.name, path: `/news/${slug}` }]} />
      <article className="band"><div className="wrap"><p className="mb-6"><time dateTime={e.shared.date}>{formatDate(e.shared.date, locale)}</time></p><RichText text={e.body} className="text-lg" /><Link className="link mt-10 inline-block" href={localPath(locale, '/news')}>{t('allNews')}</Link></div></article>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'NewsArticle', headline: e.name, datePublished: e.shared.date, dateModified: e.shared.date, image: e.image ? [`${siteUrl()}/media/${e.image.id}`] : undefined, author: { '@id': `${siteUrl()}/#organization` }, publisher: { '@type': 'Organization', '@id': `${siteUrl()}/#organization`, name: 'Rathod Brothers' }, mainEntityOfPage: siteUrl() + localPath(locale, `/news/${slug}`) }} />
    </>
  );
}
