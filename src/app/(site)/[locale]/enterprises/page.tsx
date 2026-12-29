import Link from 'next/link';
import { PageHead, Photo, Points } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getEntries, getEntry } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/enterprises', (await getEntry('page', 'enterprises', locale))!, 'Rathod Brothers');
}
export default async function Enterprises({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, block, ventures] = await Promise.all([getEntry('page', 'enterprises', locale), getEntry('block', 'division-enterprises', locale), getEntries('venture', locale)]);
  return (
    <>
      <PageHead locale={locale} over={block!.name} title={page!.name} lead={page!.summary} image={page!.image} crumbs={[{ name: t('enterprises'), path: '/enterprises' }]}>
        <Link className="btn-gold" href={localPath(locale, '/enquiry/partnership')}>{t('partnerEnquiry')}</Link>
        <Link className="btn-line-light" href={localPath(locale, '/enquiry/distribution')}>{t('productEnquiry')}</Link>
      </PageHead>
      <section className="band">
        <ul className="wrap grid gap-6">
          {ventures.map((v, i) => (
            <li key={v.id} className="card grid overflow-hidden lg:grid-cols-2">
              {v.image && <div className={`relative h-64 overflow-hidden sm:h-80 lg:h-auto ${i % 2 ? 'lg:order-2' : ''}`}><Photo image={v.image} sizes="(min-width:1024px) 40rem, 100vw" className="drift lg:absolute lg:inset-0" /></div>}
              <div className="p-6 sm:p-10 lg:py-14">
                <h2>{v.name}</h2>
                <p className="mt-3 text-lg">{v.summary}</p>
                <Points items={v.list('points')} className="mt-6" />
                <Link className="btn-navy mt-8" href={localPath(locale, `/enterprises/${v.slug}`)}>{t('readMore')}<span className="sr-only">: {v.name}</span></Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <p className="wrap pb-12 text-[0.95rem]">{t('representative')}</p>
    </>
  );
}
