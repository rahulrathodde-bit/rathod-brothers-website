import { notFound } from 'next/navigation';
import { LinkList } from '@/components/blocks';
import { EnquiryForm } from '@/components/EnquiryForm';
import { WhatsAppIcon } from '@/components/icons';
import { PageHead, Points, RichText } from '@/components/ui';
import type { Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { formChoices } from '@/lib/choices';
import { getEntries, getEntry, getSettings, waLink, slugs } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const generateStaticParams = () => slugs('course');
export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const e = await getEntry('course', slug, locale);
  return e ? entryMeta(locale, `/education/${slug}`, e, 'Trade Wings Institute, Vijayapura') : {};
}
export default async function Course({ params }: P) {
  const { locale, slug } = await params;
  const t = ui(locale);
  const e = await getEntry('course', slug, locale);
  if (!e) notFound();
  const [all, english, choices, s] = await Promise.all([getEntries('course', locale), getEntry('course', slug, 'en'), formChoices('admission', locale), getSettings()]);
  const texts = (['eligibility', 'duration'] as const).filter((k) => e.text(k));
  const lists = (['curriculum', 'outcomes', 'careers'] as const).filter((k) => e.list(k).length);
  const missing = [...(['eligibility', 'duration'] as const).filter((k) => !e.text(k)), ...(['curriculum', 'outcomes'] as const).filter((k) => !e.list(k).length)];
  return (
    <>
      <PageHead locale={locale} title={e.name} lead={e.summary} image={e.image} crumbs={[{ name: t('education'), path: '/education' }, { name: e.name, path: `/education/${slug}` }]}>
        <a className="btn-gold" href="#enquiry">{t('admissionEnquiry')}</a>
        <a className="btn-line-light" href={waLink(s.whatsapp, `${t('whatsappHello')} (${e.name})`)}><WhatsAppIcon />{t('whatsappEnquiry')}</a>
      </PageHead>
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-12">
            <div><h2 className="mb-5 text-2xl">{t('overview')}</h2><RichText text={e.body} className="text-lg" /></div>
            {texts.map((k) => <div key={k}><h2 className="mb-3 text-2xl">{t(k)}</h2><RichText text={e.text(k)} /></div>)}
            {missing.length > 0 && (
              <div className="border-l-[5px] border-gold bg-mist p-6">
                <h2 className="text-xl">{t('toConfirm')}</h2>
                <p className="mt-2">{t('toConfirmText')} {missing.map((k) => t(k)).join(', ')}.</p>
              </div>
            )}
          </div>
          <div className="space-y-12">
            {lists.map((k) => <div key={k}><h2 className="mb-5 text-2xl">{t(k)}</h2><Points items={e.list(k)} />{k === 'careers' && <p className="mt-4 text-[0.95rem]">{t('careersNote')}</p>}</div>)}
          </div>
        </div>
      </section>
      <section id="enquiry" className="band bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div><h2>{t('admissionEnquiry')}</h2><p className="mt-5">{e.name}</p></div>
          <div className="card p-6 sm:p-9"><EnquiryForm locale={locale} form="admission" choices={choices} preset={{ course: english!.name }} /></div>
        </div>
      </section>
      <section className="band"><div className="wrap"><h2 className="mb-8">{t('otherCourses')}</h2><LinkList locale={locale} items={all.filter((x) => x.slug !== slug)} base="/education" /></div></section>
    </>
  );
}
