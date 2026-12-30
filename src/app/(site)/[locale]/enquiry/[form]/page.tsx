import { notFound } from 'next/navigation';
import { EnquiryForm } from '@/components/EnquiryForm';
import { PageHead } from '@/components/ui';
import type { Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { formChoices } from '@/lib/choices';
import { digits, getEntry, getSettings } from '@/lib/content';
import { formNames, isFormName } from '@/lib/forms';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale; form: string }> };
export const generateStaticParams = () => formNames.map((form) => ({ form }));
export async function generateMetadata({ params }: P) {
  const { locale, form } = await params;
  const e = await getEntry('page', `enquiry-${form}`, locale);
  return e ? entryMeta(locale, `/enquiry/${form}`, e, ui(locale)('brand')) : {};
}
export default async function Enquiry({ params }: P) {
  const { locale, form } = await params;
  const t = ui(locale);
  const e = await getEntry('page', `enquiry-${form}`, locale);
  if (!e || !isFormName(form)) notFound();
  const [choices, s] = await Promise.all([formChoices(form, locale), getSettings()]);
  return (
    <>
      <PageHead locale={locale} title={e.name} lead={e.summary} crumbs={[{ name: t('contact'), path: '/contact' }, { name: e.name, path: `/enquiry/${form}` }]} />
      <section className="band bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="card p-6 sm:p-9"><h2 className="sr-only">{t('sendEnquiry')}</h2><EnquiryForm locale={locale} form={form} choices={choices} /></div>
          <dl className="space-y-6 lg:pt-9">
            <div><dt className="font-semibold text-navy">{t('phone')}</dt><dd><a className="link" href={`tel:+${digits(s.phone)}`}>{s.phone}</a></dd></div>
            <div><dt className="font-semibold text-navy">{t('email')}</dt><dd><a className="link break-all" href={`mailto:${s.email}`}>{s.email}</a></dd></div>
            {form === 'travel' && <div className="border-t border-line pt-6"><dd>{t('travelModel')}</dd></div>}
          </dl>
        </div>
      </section>
    </>
  );
}
