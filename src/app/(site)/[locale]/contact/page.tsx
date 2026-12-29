import Link from 'next/link';
import { EnquiryForm } from '@/components/EnquiryForm';
import { OfficeCard } from '@/components/OfficeCard';
import { WhatsAppIcon } from '@/components/icons';
import { PageHead } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { digits, getEntries, getEntry, getSettings, waLink } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/contact', (await getEntry('page', 'contact', locale))!, 'Rathod Brothers');
}
export default async function Contact({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, pages, offices, s] = await Promise.all([getEntry('page', 'contact', locale), getEntries('page', locale), getEntries('office', locale), getSettings()]);
  const forms = pages.filter((p) => p.slug.startsWith('enquiry-') && p.slug !== 'enquiry-general');
  const general = pages.find((p) => p.slug === 'enquiry-general')!;
  return (
    <>
      <PageHead locale={locale} title={page!.name} lead={page!.summary} crumbs={[{ name: page!.name, path: '/contact' }]}>
        <a className="btn-gold" href={waLink(s.whatsapp, t('whatsappHello'))}><WhatsAppIcon />{t('whatsappEnquiry')}</a>
        <a className="btn-line-light" href={`tel:+${digits(s.phone)}`}>{s.phone}</a>
        <a className="btn-line-light" href={`mailto:${s.email}`}>{s.email}</a>
      </PageHead>
      <section className="band">
        <div className="wrap">
          <h2>{t('chooseForm')}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12 md:max-lg:[&>li:last-child:nth-child(odd)]:col-span-2">
            {forms.map((f, i) => <li key={f.id} className={i < 4 ? 'lg:col-span-3' : 'lg:col-span-4'}><Link className="card group block h-full p-6" href={localPath(locale, `/enquiry/${f.slug.slice(8)}`)}><span className="font-bold text-xl text-navy decoration-gold decoration-2 underline-offset-[6px] group-hover:underline">{f.name}</span><span className="mt-1 block">{f.summary}</span></Link></li>)}
          </ul>
        </div>
      </section>
      <section id="enquiry" className="band bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div><h2>{general.name}</h2><p className="mt-5">{general.summary}</p></div>
          <div className="card p-6 sm:p-9"><EnquiryForm locale={locale} form="general" /></div>
        </div>
      </section>
      <section className="band"><div className="wrap"><h2>{t('ourOffices')}</h2><div className="mt-10 grid gap-6 md:grid-cols-2">{offices.map((o) => <OfficeCard key={o.id} name={o.name} address={o.body} query={o.shared.mapQuery} link={o.shared.mapLink} labels={{ directions: t('directions'), showMap: t('showMap'), mapNote: t('mapNote') }} />)}</div></div></section>
    </>
  );
}
