import Link from 'next/link';
import { BusinessCards } from '@/components/BusinessCards';
import { TabbedRails } from '@/components/CityRail';
import { placePath } from '@/components/holidays';
import { HomeScript } from '@/components/HomeScript';
import { Assurances, Attractions, BaliPanel, type Plan, PlanCards, QuoteSection, ThailandPanel, TopDestinations, TripHelp, VisaSupport, WelcomeBand } from '@/components/HomeSections';
import { ArrowIcon } from '@/components/icons';
import { WorldHero } from '@/components/WorldHero';
import { JsonLd, Photo } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getBusinesses } from '@/lib/businesses';
import { getEntries, getEntry, getSettings, siteUrl, type Entry } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  const e = await getEntry('page', 'home', locale);
  return pageMeta(locale, '/', { title: e?.text('seoTitle') || 'Rathod Brothers', description: e?.text('seoDescription'), image: e?.image });
}

function PlaceCard({ entry, href, action }: { entry: Entry; href: string; action: string }) {
  return (
    <li className="reveal w-[15.500rem] shrink-0 snap-start sm:w-[20rem]">
      <Link href={href} className="zoom frame group relative isolate flex h-[23rem] flex-col justify-end bg-navy-deep text-white sm:h-[28rem]">
        <span className="absolute inset-0 -z-10"><Photo image={{ ...entry.image!, alt: '' }} sizes="22rem" /></span>
        <span className="bg-[linear-gradient(0deg,rgb(9_24_47/0.94),rgb(9_24_47/0.62)_62%,transparent)] px-6 pb-6 pt-24">
          <strong className="block font-display text-[1.9rem] font-normal leading-tight">{entry.name}</strong>
          <span className="mt-1 block">{entry.summary}</span>
          <span className="mt-4 flex items-center gap-2 border-t border-white/30 pt-4 font-semibold text-[#f0cf8a]">{action}<ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-2" /></span>
        </span>
      </Link>
    </li>
  );
}

/** What each part shows, by the slug of the place or of its plan. A place that is not in the content files drops out. */
const sights = ['kenya', 'singapore', 'dubai', 'mauritius', 'vietnam', 'maldives', 'cairo', 'sri-lanka', 'cape-town', 'abu-dhabi', 'china', 'brazil', 'istanbul', 'agra', 'hampi'];
const europe = ['vienna-classic', 'athens-classic', 'switzerland-classic', 'krakow-classic'];
const india = ['kashmir-classic', 'jaipur-classic', 'kerala-classic', 'andaman-classic'];
const bali = ['bali-classic', 'bali-gili', 'bali-yoga', 'bali-batur', 'bali-short'];
const thailand = ['bangkok', 'phuket', 'chiang-mai', 'krabi', 'pattaya'];

export default async function Home({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, explore, welcome, baliBlock, baliPlan, thaiBlock] = (await Promise.all([
    getEntry('page', 'home', locale), ...['explore', 'welcome', 'home-bali', 'home-bali-plan', 'home-thailand'].map((b) => getEntry('block', b, locale)),
  ])) as Entry[];
  const [destinations, packages, businesses, s] = await Promise.all([getEntries('destination', locale), getEntries('package', locale), getBusinesses(locale), getSettings()]);
  const shown = (...groups: string[]) => groups.flatMap((g) => destinations.filter((d) => d.shared.group === g && d.image));
  const plan = (d: Entry) => localPath(locale, `/enquiry/travel?category=holiday&to=${encodeURIComponent(d.name)}`);
  const places = new Map(destinations.filter((d) => d.image && d.shared.region).map((d) => [d.slug, d]));
  const find = <T,>(slugs: string[], get: (slug: string) => T | undefined) => slugs.map(get).filter((x) => x !== undefined);
  const getPlan = (slug: string): Plan | undefined => { const p = packages.find((x) => x.slug === slug), place = p && places.get(p.shared.place); return place && { plan: p, place }; };
  const cities = (region: string, first: Entry[]) => [...shown('city'), ...first].filter((d) => d.shared.region === region).map((d) => <PlaceCard key={d.id} entry={d} href={placePath(locale, d.slug)} action={t('viewPackages')} />);
  const country = (code: string) => new Intl.DisplayNames([locale], { type: 'region' }).of(code)!;
  const top = ([['bali', '', 'hm_tag1'], ['phuket', 'TH', 'hm_tag2'], ['vietnam', '', 'hm_tag3'], ['kyoto', 'JP', 'hm_tag4']] as const).flatMap(([slug, code, tag]) => { const place = places.get(slug); return place ? [{ place, name: code ? country(code) : place.name, tag }] : []; });
  const honeymoon = getPlan('bali-honeymoon'), islands = getPlan('bangkok-islands');

  return (
    <>
      <WorldHero locale={locale} tagline={page.name} title={explore.name} text={explore.body} plan={plan} ideas={shown('hero')} />

      <HomeScript>
        <TopDestinations locale={locale} cards={top} />
        <Attractions locale={locale} items={find(sights, (x) => getPlan(`${x}-classic`))} />
        <PlanCards locale={locale} over={t('hm_europeOver')} title={t('hm_europe')} tag={t('hm_europeTag')} items={find(europe, getPlan)} className="bg-mist pb-10 pt-14 md:pt-20" />
        <PlanCards locale={locale} over={t('hm_indiaOver')} title={t('hm_india')} items={find(india, getPlan)} className="bg-mist pb-14 pt-6 md:pb-20" />
        {baliBlock && baliPlan && honeymoon && <BaliPanel locale={locale} block={baliBlock} feature={baliPlan} main={honeymoon} others={find(bali, getPlan)} />}
        <section className="overflow-x-clip py-10 md:py-14" data-cities>
          <div className="wrap">
            <p className="mb-2 flex items-center gap-3 font-semibold text-gold-dark"><span className="h-0.5 w-9 bg-gold" />{t('hm_citiesOver')}</p>
            <h2>{t('hm_cities')}</h2>
            <p className="mb-6 mt-2 text-lg">{t('hm_citiesText')}</p>
            <TabbedRails previous={t('prevCities')} next={t('nextCities')} tabs={[{ label: t('tabWorld'), cards: cities('world', shown('hero', 'world')) }, { label: t('tabIndia'), cards: cities('india', shown('india')) }]} />
          </div>
        </section>
        <WelcomeBand locale={locale} block={welcome} />
        <section className="pt-12 md:pt-16">
          <h2 className="wrap text-center">{t('fourDivisions')}</h2>
          <BusinessCards locale={locale} businesses={businesses} />
        </section>
        {thaiBlock && islands && <ThailandPanel locale={locale} block={thaiBlock} main={islands} places={find(thailand, (x) => places.get(x))} photos={find(['bangkok', 'phuket', 'chiang-mai'], (x) => places.get(x))} />}
        <Assurances locale={locale} />
        <TripHelp locale={locale} phone={s.phone} whatsapp={s.whatsapp} />
        <VisaSupport locale={locale} />
        <QuoteSection locale={locale} />
      </HomeScript>

      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Organization', '@id': `${siteUrl()}/#organization`, name: 'Rathod Brothers', url: siteUrl(), logo: `${siteUrl()}/logo.png`,
        description: page.text('seoDescription'), email: s.email, telephone: s.phone, slogan: page.name,
        sameAs: ['facebook', 'instagram', 'linkedin', 'youtube'].map((k) => s[k]).filter(Boolean),
      }} />
    </>
  );
}
