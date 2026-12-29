import { Cards } from '@/components/blocks';
import { EnquiryForm } from '@/components/EnquiryForm';
import { WhatsAppIcon } from '@/components/icons';
import { TravelGuide } from '@/components/TravelGuide';
import { JsonLd, PageHead } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { getEntries, getEntry, getSettings, siteUrl, waLink } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/travel', (await getEntry('page', 'travel', locale))!, 'Rathod Brothers');
}
export default async function Travel({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, block, services, offices, s] = await Promise.all([getEntry('page', 'travel', locale), getEntry('block', 'division-travel', locale), getEntries('service', locale), getEntries('office', 'en'), getSettings()]);
  const groups = [...new Set(services.map((x) => x.shared.group))];
  return (
    <>
      <PageHead locale={locale} over={block!.name} title={page!.name} lead={page!.summary} image={page!.image} crumbs={[{ name: t('travel'), path: '/travel' }]}>
        <a className="btn-gold" href="#enquiry">{t('sendEnquiry')}</a>
        <a className="btn-line-light" href={waLink(s.whatsapp, t('whatsappHello'))}><WhatsAppIcon />{t('whatsappEnquiry')}</a>
      </PageHead>
      <section className="band">
        <div className="wrap space-y-14">
          <h2 className="sr-only">{t('travelServices')}</h2>
          {groups.map((g) => (
            <div key={g} id={g}>
              <h3 className="mb-6 text-[1.7rem]">{t(`g_${g}` as UiKey)}</h3>
              <Cards locale={locale} items={services.filter((x) => x.shared.group === g)} base="/travel" />
            </div>
          ))}
        </div>
      </section>
      <TravelGuide locale={locale} />
      <section id="enquiry" className="band bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div><h2>{t('planJourney')}</h2><p className="mt-5">{t('travelModel')}</p></div>
          <div className="card p-6 sm:p-9"><EnquiryForm locale={locale} form="travel" /></div>
        </div>
      </section>
      {offices.map((o) => (
        <JsonLd key={o.id} data={{
          '@context': 'https://schema.org', '@type': 'TravelAgency', '@id': `${siteUrl()}/#${o.slug}`, name: `Rathod Brothers Innovative Travel Management, ${o.shared.locality}`, url: siteUrl() + localPath(locale, '/travel'),
          telephone: s.phone, email: s.email, image: page!.image ? `${siteUrl()}/media/${page!.image.id}` : undefined, parentOrganization: { '@id': `${siteUrl()}/#organization` },
          address: { '@type': 'PostalAddress', streetAddress: o.body.split(`, ${o.shared.locality} –`)[0], addressLocality: o.shared.locality, addressRegion: o.shared.region, postalCode: o.shared.postalCode, addressCountry: 'IN' },
        }} />
      ))}
    </>
  );
}
