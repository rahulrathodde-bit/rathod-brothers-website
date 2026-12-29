import Link from 'next/link';
import { PageHead, Photo } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getEntry, getNews } from '@/lib/content';
import { formatDate } from '@/lib/date';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/news', (await getEntry('page', 'news', locale))!, 'Rathod Brothers');
}
export default async function News({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, news] = await Promise.all([getEntry('page', 'news', locale), getNews(locale)]);
  return (
    <>
      <PageHead locale={locale} title={page!.name} lead={page!.summary} crumbs={[{ name: t('news'), path: '/news' }]} />
      <section className="band">
        <div className="wrap">
          {news.length === 0 && <p className="text-lg">{t('noNews')}</p>}
          <ul className="space-y-14">
            {news.map((n) => (
              <li key={n.id} className="grid items-center gap-8 md:grid-cols-[minmax(0,2fr)_3fr] md:gap-14">
                {n.image && <Link href={localPath(locale, `/news/${n.slug}`)} tabIndex={-1} aria-hidden="true" className="zoom block aspect-[3/2] frame"><Photo image={n.image} sizes="(min-width:768px) 40vw, 100vw" /></Link>}
                <div><p><time dateTime={n.shared.date}>{formatDate(n.shared.date, locale)}</time></p><h2 className="mt-2 text-3xl"><Link className="decoration-gold decoration-2 underline-offset-[6px] hover:underline" href={localPath(locale, `/news/${n.slug}`)}>{n.name}</Link></h2><p className="mt-3 text-lg">{n.summary}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
