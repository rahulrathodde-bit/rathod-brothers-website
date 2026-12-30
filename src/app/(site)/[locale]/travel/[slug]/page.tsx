import { notFound } from 'next/navigation';
import { LinkList } from '@/components/blocks';
import { EnquiryForm } from '@/components/EnquiryForm';
import { WhatsAppIcon } from '@/components/icons';
import { PageHead, Points, RichText } from '@/components/ui';
import type { Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getEntries, getEntry, getSettings, waLink, slugs } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const generateStaticParams = () => slugs('service');
export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const e = await getEntry('service', slug, locale);
  return e ? entryMeta(locale, `/travel/${slug}`, e, ui(locale)('brand')) : {};
}
export default async function Service({ params }: P) {
  const { locale, slug } = await params;
  const t = ui(locale);
  const e = await getEntry('service', slug, locale);
  if (!e) notFound();
  const [all, s] = await Promise.all([getEntries('service', locale), getSettings()]);
  return (
    <>
      <PageHead locale={locale} title={e.name} lead={e.summary} image={e.image} crumbs={[{ name: t('travel'), path: '/travel' }, { name: e.name, path: `/travel/${slug}` }]}>
        <a className="btn-gold" href="#enquiry">{t('sendEnquiry')}</a>
        <a className="btn-line-light" href={waLink(s.whatsapp, `${t('whatsappHello')} (${e.name})`)}><WhatsAppIcon />{t('whatsappEnquiry')}</a>
      </PageHead>
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <RichText text={e.body} className="text-lg" />
          {e.list('helps').length > 0 && <div><h2 className="mb-5 text-2xl">{t('howWeHelp')}</h2><Points items={e.list('helps')} /></div>}
        </div>
      </section>
      <section id="enquiry" className="band bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div><h2>{t('planJourney')}</h2><p className="mt-5">{t('travelModel')}</p></div>
          <div className="card p-6 sm:p-9"><EnquiryForm locale={locale} form="travel" preset={{ category: e.shared.category ?? '' }} /></div>
        </div>
      </section>
      <section className="band"><div className="wrap"><h2 className="mb-8">{t('otherServices')}</h2><LinkList locale={locale} items={all.filter((x) => x.slug !== slug)} base="/travel" /></div></section>
    </>
  );
}
