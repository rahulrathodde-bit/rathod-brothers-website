import Link from 'next/link';
import { Cards } from '@/components/blocks';
import { EnquiryForm } from '@/components/EnquiryForm';
import { PageHead, Photo } from '@/components/ui';
import { WhatsAppIcon } from '@/components/icons';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { formChoices } from '@/lib/choices';
import { getEntries, getEntry, getSettings, waLink } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/education', (await getEntry('page', 'education', locale))!, 'Trade Wings Institute');
}
export default async function Education({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, block, courses, facilities, s, choices] = await Promise.all([getEntry('page', 'education', locale), getEntry('block', 'division-education', locale), getEntries('course', locale), getEntries('facility', locale), getSettings(), formChoices('admission', locale)]);
  const shown = facilities.filter((f) => f.image).slice(0, 2);
  return (
    <>
      <PageHead locale={locale} over={block!.name} title={page!.name} lead={page!.summary} image={page!.image} crumbs={[{ name: t('education'), path: '/education' }]}>
        <a className="btn-gold" href="#enquiry">{t('admissionEnquiry')}</a>
        <a className="btn-line-light" href={waLink(s.whatsapp, `${t('whatsappHello')} (${t('admissionEnquiry')})`)}><WhatsAppIcon />{t('whatsappEnquiry')}</a>
      </PageHead>
      {(['diploma', 'certificate'] as const).map((g) => (
        <section key={g} className="wrap pt-16 last-of-type:pb-24 md:pt-24">
          <h2 className="mb-10">{t(`g_${g}` as UiKey)}</h2>
          <Cards locale={locale} items={courses.filter((c) => (c.shared.group || 'certificate') === g)} base="/education" />
        </section>
      ))}
      <p className="wrap pb-16 pt-10 md:pb-24">{t('morePlanned')}</p>
      <section className="band bg-navy text-white">
        <div className="wrap">
          <h2 className="text-white">{t('facilities')}</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">{shown.map((f) => <div key={f.id} className="aspect-[4/3] frame"><Photo image={f.image!} sizes="(min-width:1024px) 32rem, 50vw" /></div>)}</div>
            <dl className="border-t border-white/25">
              {facilities.map((f) => <div key={f.id} className="border-b border-white/25 py-4"><dt className="font-bold text-xl">{f.name}</dt><dd className="mt-1 text-white/85">{f.summary}</dd></div>)}
            </dl>
          </div>
          <p className="mt-8 text-[0.95rem] text-white/75">{t('representative')}</p>
        </div>
      </section>
      <section id="enquiry" className="band bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div><h2>{t('admissionEnquiry')}</h2><p className="mt-5">{block!.name}</p><Link className="link mt-6 inline-block" href={localPath(locale, '/contact')}>{t('contactUs')}</Link></div>
          <div className="card p-6 sm:p-9"><EnquiryForm locale={locale} form="admission" choices={choices} /></div>
        </div>
      </section>
    </>
  );
}
