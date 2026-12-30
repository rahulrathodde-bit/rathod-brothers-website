import { notFound } from 'next/navigation';
import { PageHead, RichText } from '@/components/ui';
import { heroCredits } from '@/lib/heroCredits';
import type { Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getAllEntries, getEntry, slugs, type Img } from '@/lib/content';
import { entryMeta, pageMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const generateStaticParams = () => [...slugs('legal'), { slug: 'image-credits' }];
export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const t = ui(locale);
  if (slug === 'image-credits') return pageMeta(locale, '/legal/image-credits', { title: `${t('credits')} | ${t('brand')}`, description: t('creditsText') });
  const e = await getEntry('legal', slug, locale);
  return e ? entryMeta(locale, `/legal/${slug}`, e, t('brand')) : {};
}
export default async function Legal({ params }: P) {
  const { locale, slug } = await params;
  const t = ui(locale);
  if (slug === 'image-credits') {
    const images = [...new Map((await getAllEntries(locale)).flatMap((e) => (e.image?.credit ? [[e.image.id, e.image] as [string, Img]] : []))).values()];
    return (
      <>
        <PageHead locale={locale} title={t('credits')} lead={t('creditsText')} crumbs={[{ name: t('credits'), path: '/legal/image-credits' }]} />
        <section className="band"><div className="wrap"><ul className="grid gap-x-10 border-t border-line md:grid-cols-2">{images.map((i) => <li key={i.id} className="border-b border-line py-3">{i.alt}: {i.sourceUrl ? <a className="link" href={i.sourceUrl} rel="noopener">{i.credit}{i.sourceUrl.includes('unsplash.com') && ', Unsplash'}</a> : i.credit}</li>)}</ul>
          <p className="mt-8 max-w-[48rem]">{t('heroCredits')} {heroCredits.map(([name, photo], i) => <span key={photo}>{i > 0 && ', '}<a className="link" href={`https://unsplash.com/photos/${photo}`} rel="noopener">{name}</a></span>)}, Unsplash.</p>
        </div></section>
      </>
    );
  }
  const e = await getEntry('legal', slug, locale);
  if (!e) notFound();
  return (
    <>
      <PageHead locale={locale} title={e.name} lead={e.summary} crumbs={[{ name: e.name, path: `/legal/${slug}` }]} />
      <section className="band"><div className="wrap"><RichText text={e.body} /></div></section>
    </>
  );
}
