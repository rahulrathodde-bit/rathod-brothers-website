import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DeskScript } from '@/components/DeskScript';
import { amount, askPath, getOffer, kindIcons, label, OfferBanner, PackageList, placePath, rupees, words } from '@/components/holidays';
import { ArrowIcon, CheckIcon, ClockIcon, PhoneIcon, PinIcon, TagIcon, WhatsAppIcon } from '@/components/icons';
import { PageHead, Photo } from '@/components/ui';
import type { Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { content } from '@/content';
import { digits, getEntries, getEntry, getSettings, waLink } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale; slug: string }> };
export const generateStaticParams = () => content.destination.filter((d) => d.shared?.region).map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params;
  const d = await getEntry('destination', slug, locale);
  if (!d?.shared.region) return {};
  const t = ui(locale);
  return pageMeta(locale, `/businesses/holidays/${slug}`, { title: `${d.name} ${t('tourOf')} | ${t('brand')}`, description: `${d.name}: ${d.summary}. ${t('placesToSee')}: ${d.list('see').join(', ')}. ${t('sampleNote')}`, image: d.image });
}

/** One destination: its packages with filters, then its offer, ways to see it, day plan and other places. */
export default async function Destination({ params }: P) {
  const { locale, slug } = await params;
  const t = ui(locale);
  const [destinations, packages, s, offer] = await Promise.all([getEntries('destination', locale), getEntries('package', locale), getSettings(), getOffer(locale, slug)]);
  const listed = destinations.filter((d) => d.image && d.shared.region);
  const place = listed.find((d) => d.slug === slug);
  if (!place) notFound();
  const own = packages.filter((p) => p.shared.place === slug);
  const from = Math.min(...own.map((p) => amount(p.shared.price)).filter(Boolean));
  const months = label(locale, 'season', place.shared.season);
  const chips = [...new Set(own.flatMap((p) => p.list('highlights')))];
  const model = own[0];
  const near = listed.filter((d) => d.shared.region === place.shared.region && d.slug !== slug)
    .sort((a, b) => words(b.shared.kinds).filter((k) => place.shared.kinds?.includes(k)).length - words(a.shared.kinds).filter((k) => place.shared.kinds?.includes(k)).length).slice(0, 6);
  const strip = [
    [TagIcon, String(own.length), t('packagesWord')], [ClockIcon, months, t('bestMonths')],
    [PinIcon, String(chips.length), t('placesToSee')], [CheckIcon, Number.isFinite(from) ? rupees(from) : t('onRequest'), t(Number.isFinite(from) ? 'startingFrom' : 'budget')],
  ] as const;
  const quote = askPath(locale, { category: 'holiday', to: place.name });
  const title = 'font-display text-[clamp(1.8rem,3vw,2.6rem)] font-normal';
  return (
    <DeskScript>
      <PageHead locale={locale} over={t('holidayPackages')} title={`${place.name} ${t('tourOf')}`} lead={place.summary} image={own[1]?.image ?? place.image} crumbs={[{ name: t('businesses'), path: '/businesses' }, { name: place.name, path: `/businesses/holidays/${slug}` }]}>
        <a className="btn-gold" href="#packages">{t('viewPackages')}</a><Link className="btn-line-light" href={quote}>{t('getQuote')}</Link>
      </PageHead>
      <div className="wrap"><ul className="card relative z-10 -mt-6 grid grid-cols-2 gap-5 p-6 lg:grid-cols-4">{strip.map(([I, v, k]) => <li key={k} className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-gold-dark max-sm:hidden"><I /></span><span className="min-w-0 leading-tight"><strong className="block text-lg text-navy">{v}</strong>{k}</span></li>)}</ul></div>

      <section id="packages" className="wrap py-14">
        <h2 className={title}>{place.name}: {t('holidayPackages')}</h2>
        <p className="mt-2 max-w-[46rem]">{t('sampleNote')}</p>
        <PackageList locale={locale} packages={own} places={new Map([[slug, place]])} look="place" />
        <OfferBanner locale={locale} offer={offer} place={place.name} />
      </section>

      <section className="wrap">
        <div className="frame grid items-center gap-10 bg-navy p-6 text-white sm:p-12 lg:grid-cols-2">
          <div><h2 className="text-white">{place.name}: {t('readyFor')}</h2><p className="mt-4 text-lg">{t('customText')}</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link className="btn-gold" href={quote}>{t('getQuote')}<ArrowIcon /></Link><a className="btn-line-light" href={`tel:+${digits(s.phone)}`}><PhoneIcon />{t('talkExpert')}</a><a className="btn-line-light" href={waLink(s.whatsapp, `${t('whatsappHello')} ${place.name}`)}><WhatsAppIcon />{t('whatsappEnquiry')}</a></div></div>
          <div className="relative"><div className="frame aspect-[16/11]"><Photo image={{ ...(own[2]?.image ?? place.image!), alt: '' }} sizes="(min-width:1024px) 36rem, 100vw" /></div>
            <ul className="mt-4 flex flex-wrap gap-2 lg:absolute lg:inset-x-4 lg:bottom-4 lg:mt-0">{chips.slice(0, 5).map((c) => <li key={c} className="rounded-full border border-white/40 bg-navy-deep/85 px-4 py-1.5 font-semibold">{c}</li>)}</ul></div>
        </div>
      </section>

      <section className="wrap py-16">
        <p className="text-center font-bold text-gold-dark">{t('discover')} {place.name}</p><h2 className={`text-center ${title}`}>{t('whyPlace')}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {own.slice(0, 6).map((p) => { const I = kindIcons[words(p.shared.kinds)[0]] ?? kindIcons['']; return (
            <li key={p.id}><button type="button" data-open={`package-${p.slug}`} className="card zoom group relative isolate flex h-full min-h-48 w-full flex-col items-start overflow-hidden p-6 text-left">
              {p.image && <span className="absolute inset-y-0 right-0 -z-10 w-1/2 [mask-image:linear-gradient(90deg,transparent,black_65%)]"><Photo image={{ ...p.image, alt: '' }} sizes="14rem" /></span>}
              <span className="grid h-12 w-12 place-items-center rounded-full bg-mist text-gold-dark"><I className="h-6 w-6" /></span><strong className="mt-4 max-w-[60%] text-lg leading-snug text-navy">{p.name}</strong><span className="mt-1 max-w-[55%]">{p.list('highlights').slice(0, 2).join(', ')}</span><span className="mt-auto flex items-center gap-2 pt-4 font-bold text-gold-dark">{t('explore')}<ArrowIcon /></span>
            </button></li>
          ); })}
        </ul>
      </section>

      {model && (
        <section className="bg-mist py-16"><div className="wrap">
          <p className="text-center font-bold text-gold-dark">{t('yourJourney')}</p><h2 className={`text-center ${title}`}>{t('journeyStarts')}</h2><p className="mt-2 text-center">{model.name}</p>
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">{model.list('days').map((d, i, a) => <li key={i} className="card border-t-4 border-gold p-5"><span className="flex justify-between text-gold-dark"><b className="font-display text-3xl font-normal">{String(i + 1).padStart(2, '0')}</b><span>{i + 1} / {a.length}</span></span><strong className="mt-2 block text-lg text-navy">{t('dayWord')} {i + 1}</strong>{d}</li>)}</ol>
          <p className="mt-9 text-center"><Link className="btn-navy" href={quote}>{t('startPlanning')}<ArrowIcon /></Link></p>
        </div></section>
      )}

      <section className="wrap py-16">
        <h2 className={title}>{t('morePlaces')}</h2>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{near.map((d) => <li key={d.id}><Link href={placePath(locale, d.slug)} className="zoom frame relative isolate flex h-60 flex-col justify-end text-white"><span className="absolute inset-0 -z-10"><Photo image={{ ...d.image!, alt: '' }} sizes="(min-width:1024px) 25rem, (min-width:640px) 50vw, 100vw" /></span><span className="bg-[linear-gradient(0deg,rgb(9_24_47/0.95),rgb(9_24_47/0.7)_60%,transparent)] p-5 pt-16"><strong className="block font-display text-2xl font-normal">{d.name}</strong>{d.summary}</span></Link></li>)}</ul>
      </section>
    </DeskScript>
  );
}
