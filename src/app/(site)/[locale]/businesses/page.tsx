import Link from 'next/link';
import { BusinessCards } from '@/components/BusinessCards';
import { TravelDesk } from '@/components/TravelDesk';
import { PageHead, Photo } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getBusinesses } from '@/lib/businesses';
import { getEntry } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/businesses', (await getEntry('page', 'businesses', locale))!, 'Rathod Brothers');
}
export default async function Businesses({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const page = (await getEntry('page', 'businesses', locale))!;
  const parts = await getBusinesses(locale);
  return (
    <>
      <PageHead locale={locale} title={page.name} lead={page.summary} image={page.image} crumbs={[{ name: t('businesses'), path: '/businesses' }]} />
      <section className="border-b border-line bg-mist"><BusinessCards locale={locale} businesses={parts} href={(b) => `#${b.block.slug}`} /></section>
      {parts.map((p, i) => (
        <section key={p.path} id={p.block.slug} className={`band ${i % 2 ? 'bg-mist' : ''}`}>
          <div className={`wrap grid items-center gap-10 lg:gap-20 ${i % 2 ? 'lg:grid-cols-[1fr_1.1fr]' : 'lg:grid-cols-[1.1fr_1fr]'}`}>
            {p.block.image && <div className={`aspect-[4/3] frame ${i % 2 ? 'lg:order-2' : ''}`}><Photo image={p.block.image} sizes="(min-width:1024px) 40rem, 100vw" /></div>}
            <div>
              <h2>{p.block.name}</h2>
              <p className="mt-5 text-lg">{p.block.body}</p>
              <p className="mt-6">
                {p.items.map((x, n) => <span key={x.id}>{n > 0 && ', '}<Link className="text-navy underline decoration-gold underline-offset-4 hover:decoration-navy" href={localPath(locale, `${p.base}/${x.slug}`)}>{x.name}</Link></span>)}
              </p>
              <Link className="btn-navy mt-8" href={localPath(locale, p.path)}>{t(p.cta)}</Link>
            </div>
          </div>
          {p.block.slug === 'division-travel' && <TravelDesk locale={locale} />}
        </section>
      ))}
    </>
  );
}
