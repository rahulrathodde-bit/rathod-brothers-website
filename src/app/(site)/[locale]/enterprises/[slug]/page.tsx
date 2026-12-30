import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cards, LinkList } from '@/components/blocks';
import { EnquiryForm } from '@/components/EnquiryForm';
import { PageHead, Points, RichText } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { formChoices } from '@/lib/choices';
import { getEntries, getEntry, slugs } from '@/lib/content';
import type { FormName } from '@/lib/forms';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const generateStaticParams = () => slugs('venture');
export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const e = await getEntry('venture', slug, locale);
  return e ? entryMeta(locale, `/enterprises/${slug}`, e, 'Rathod Brothers Enterprises') : {};
}
const interests: Record<string, string> = { 'premacha-chaha': 'tea', 'retail-business': 'retail', 'corporate-services': 'strategic', 'import-export': 'trade', 'business-development': 'strategic' };

export default async function Venture({ params }: P) {
  const { locale, slug } = await params;
  const t = ui(locale);
  const e = await getEntry('venture', slug, locale);
  if (!e) notFound();
  const form: FormName = e.shared.form === 'distribution' ? 'distribution' : 'partnership';
  const [all, products, choices] = await Promise.all([getEntries('venture', locale), getEntries('product', locale), formChoices(form, locale)]);
  const own = products.filter((p) => p.shared.group === slug);
  const title = t(form === 'distribution' ? 'productEnquiry' : 'partnerEnquiry');
  return (
    <>
      <PageHead locale={locale} title={e.name} lead={e.summary} image={e.image} crumbs={[{ name: t('enterprises'), path: '/enterprises' }, { name: e.name, path: `/enterprises/${slug}` }]}>
        <a className="btn-gold" href="#enquiry">{title}</a>
      </PageHead>
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <RichText text={e.body} className="text-lg" />
          {e.list('points').length > 0 && <div><h2 className="mb-5 text-2xl">{t('whatWeDo')}</h2><Points items={e.list('points')} /></div>}
        </div>
      </section>
      {own.length > 0 && <section className="pb-16 md:pb-24"><div className="wrap"><h2 className="mb-10">{t('products')}</h2><Cards locale={locale} items={own} columns={own.length > 4 ? 5 : 4} /><p className="mt-8 text-[0.95rem]">{t('representative')}</p></div></section>}
      <section id="enquiry" className="band bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div><h2>{title}</h2><p className="mt-5">{e.name}</p>{form === 'distribution' && <Link className="link mt-6 inline-block" href={localPath(locale, '/enquiry/partnership')}>{t('supplier')}</Link>}</div>
          <div className="card p-6 sm:p-9"><EnquiryForm locale={locale} form={form} choices={choices} preset={interests[slug] ? { interest: interests[slug] } : {}} /></div>
        </div>
      </section>
      <section className="band"><div className="wrap"><h2 className="mb-8">{t('otherVentures')}</h2><LinkList locale={locale} items={all.filter((x) => x.slug !== slug)} base="/enterprises" /></div></section>
    </>
  );
}
