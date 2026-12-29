import Link from 'next/link';
import type { ReactNode } from 'react';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { digits, getEntries, getSettings, waLink, type Entry, type Img } from '@/lib/content';
import { DeskScript } from './DeskScript';
import { EnquiryForm } from './EnquiryForm';
import { amount, askPath, Badge, getOffer, kindIcons, kinds, label, lengthOf, OfferBanner, Opening, PackageList, placePath, rupees, words } from './holidays';
import { ArrowIcon, BriefcaseIcon, CheckIcon, ChevronIcon, CloseIcon, FormIcon, GlobeIcon, HeartIcon, HotelIcon, ListIcon, PalmIcon, PassportIcon, PersonIcon, PhoneIcon, PinIcon, PlaneIcon, SearchIcon, ShieldIcon, StampIcon, SwapIcon, TeamIcon, VisaIcon, WhatsAppIcon } from './icons';
import { Photo } from './ui';

const visaCountries: [flag: string, code: string][] = [['us', 'US'], ['gb', 'GB'], ['ca', 'CA'], ['au', 'AU'], ['eu', ''], ['ae', 'AE'], ['sg', 'SG'], ['th', 'TH'], ['jp', 'JP'], ['my', 'MY'], ['kr', 'KR'], ['nz', 'NZ'], ['cn', 'CN'], ['vn', 'VN'], ['id', 'ID'], ['ph', 'PH'], ['tr', 'TR']];
const routes = [['mumbai', 'dubai'], ['mumbai', 'singapore'], ['pune', 'delhi'], ['bengaluru', 'goa'], ['mumbai', 'london'], ['delhi', 'bangkok']];
const cities: Record<string, [string, string, string]> = {
  mumbai: ['Mumbai', 'मुंबई', 'ಮುಂಬೈ'], pune: ['Pune', 'पुणे', 'ಪುಣೆ'], delhi: ['Delhi', 'दिल्ली', 'ದೆಹಲಿ'], bengaluru: ['Bengaluru', 'बेंगलुरु', 'ಬೆಂಗಳೂರು'], goa: ['Goa', 'गोवा', 'ಗೋವಾ'],
  dubai: ['Dubai', 'दुबई', 'ದುಬೈ'], singapore: ['Singapore', 'सिंगापुर', 'ಸಿಂಗಾಪುರ'], london: ['London', 'लंदन', 'ಲಂಡನ್'], bangkok: ['Bangkok', 'बैंकॉक', 'ಬ್ಯಾಂಕಾಕ್'],
};
const at = { en: 0, hi: 1, kn: 2 } as const;
const title = 'font-display text-[clamp(1.7rem,2.6vw,2.3rem)] font-normal';
const panel = 'rounded-2xl bg-white p-5 text-ink shadow-2xl sm:p-7';
const inHero = 'field mt-1.5 font-normal';

function Head({ over, children, text, centre }: { over?: string; children: string; text?: string; centre?: boolean }) {
  return <div className={centre ? 'text-center' : ''}>{over && <p className="font-bold text-gold-dark">{over}</p>}<h3 className={`mt-1 ${title}`}>{children}</h3>{text && <p className={`mt-2 max-w-[44rem] ${centre ? 'mx-auto' : ''}`}>{text}</p>}</div>;
}
function Questions({ items, heading, image }: { items: Entry[]; heading: string; image?: Img | null }) {
  return items.length > 0 && (
    <div className={`mt-16 grid gap-8 ${image ? 'lg:grid-cols-[20rem_1fr] lg:gap-14' : ''}`}>
      {image && <div className="frame h-60 lg:h-full lg:max-h-[30rem]"><Photo image={{ ...image, alt: '' }} sizes="(min-width:1024px) 20rem, 100vw" /></div>}
      <div>
        <Head>{heading}</Head>
        <div className="mt-5 space-y-3">
          {items.map((x) => (
            <details key={x.id} className="card group px-5">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">{x.name}<ChevronIcon className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" /></summary>
              <p className="max-w-[46rem] pb-5">{x.summary}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The travel division on Our Businesses: packages, honeymoons, visas, passports, events, flights and hotels, each in its own tab. */
export async function TravelDesk({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const [destinations, packages, stays, guides, s, offer, media] = await Promise.all([getEntries('destination', locale), getEntries('package', locale), getEntries('stay', locale), getEntries('guide', locale), getSettings(), getOffer(locale), getEntries('service', locale)]);
  const listed = destinations.filter((d) => d.image && d.shared.region);
  const places = new Map(listed.map((d) => [d.slug, d]));
  const plansFor = (slug: string) => packages.filter((p) => p.shared.place === slug);
  const picture = (slug: string) => places.get(slug)?.image ?? null;
  const service = (category: string) => media.find((x) => x.shared.category === category)?.image ?? null;
  const group = (g: string) => guides.filter((x) => x.shared.group === g);
  const names = new Intl.DisplayNames([locale], { type: 'region' });
  const contact = (hello: string) => (
    <>
      <a className="btn-gold" href={`tel:+${digits(s.phone)}`}><PhoneIcon />{s.phone}</a>
      <a className="btn-line-light" href={waLink(s.whatsapp, hello)}><WhatsAppIcon />{t('whatsappEnquiry')}</a>
    </>
  );
  const why = (items: [typeof ShieldIcon, UiKey, UiKey][]) => (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([I, k, d]) => <li key={k} className="card border-b-4 border-gold p-6 text-ink"><span className="grid h-12 w-12 place-items-center rounded-xl bg-mist text-gold-dark"><I className="h-6 w-6" /></span><strong className="mt-4 block text-lg leading-snug text-navy">{t(k)}</strong><span>{t(d)}</span></li>)}
    </ul>
  );
  const promises: [typeof ShieldIcon, UiKey, UiKey][] = [[FormIcon, 'planned', 'plannedText'], [TeamIcon, 'oneTeam', 'oneTeamText'], [ListIcon, 'written', 'writtenText'], [ShieldIcon, 'yourYes', 'yourYesText']];

  const tours = (region: 'india' | 'world') => {
    // Places from the home page groups come after the ones added for this section, so both kinds appear early.
    const order = region === 'india' ? ['kerala', 'kashmir', 'ladakh', 'shimla', 'jaipur', 'andaman', 'chhattisgarh', 'chopta'] : ['bali', 'bangkok', 'dubai', 'maldives', 'singapore', 'vietnam', 'switzerland', 'istanbul'];
    const rank = (x: Entry) => { const i = order.indexOf(x.slug); return i < 0 ? 99 : i; };
    const shown = listed.filter((d) => d.shared.region === region).sort((a, b) => rank(a) - rank(b));
    const lowest = (d: Entry) => Math.min(...plansFor(d.slug).map((p) => amount(p.shared.price)).filter(Boolean));
    const top = Math.max(0, ...shown.map(lowest).filter(Number.isFinite));
    const steps = [25000, 50000, 100000, 200000].filter((n) => n < top * 2);
    return (
      <div data-list={region} data-size={8}>
        <Opening image={picture(region === 'india' ? 'udaipur' : 'maldives')} over={t(`tourOver_${region}`)} title={t(`tourTitle_${region}`)} lead={t(`tourLead_${region}`)} points={[t('planned'), t('oneTeam'), t('written'), t('yourYes')]}>
          <form data-search className={panel}>
            <strong className="text-xl text-navy">{t(`tourSearch_${region}`)}</strong>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="font-semibold text-navy">{t('f_to')}<select name="place" className={inHero}><option value="">{t('allDestinations')}</option>{shown.map((d) => <option key={d.id} value={d.slug}>{d.name}</option>)}</select></label>
              <label className="font-semibold text-navy">{t('kind')}<select name="kinds" className={inHero}><option value="">{t('anyKind')}</option>{kinds.map((k) => <option key={k} value={k}>{label(locale, 'k_', k)}</option>)}</select></label>
              <label className="font-semibold text-navy">{t('duration')}<select name="length" className={inHero}><option value="">{t('anyDuration')}</option>{(['n_short', 'n_mid', 'n_long'] as const).map((k) => <option key={k} value={k.slice(2)}>{t(k)}</option>)}</select></label>
              {top > 0 && <label className="font-semibold text-navy">{t('budget')}<select name="max" className={inHero}><option value="">{t('anyBudget')}</option>{steps.map((n) => <option key={n} value={n}>{t('upTo')} {rupees(n)}</option>)}</select></label>}
            </div>
            <button className="btn-gold mt-5 w-full"><SearchIcon />{t('searchPackages')}</button>
          </form>
        </Opening>
        <input type="hidden" data-filter="length" defaultValue="" />
        {top > 0 && <input type="hidden" data-max defaultValue="" />}

        <div className="mt-14"><Head centre over={t('discover')}>{t(`tourWay_${region}`)}</Head></div>
        <div role="group" aria-label={t('kind')} className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {['', ...kinds].map((k) => { const I = kindIcons[k]; return (
            <label key={k} className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-line bg-white px-2 py-4 text-center font-semibold leading-tight text-navy transition-colors hover:border-gold has-checked:border-navy has-checked:bg-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold">
              <input type="radio" name={`kind-${region}`} data-filter="kinds" value={k} defaultChecked={!k} className="sr-only" /><I className="h-9 w-9 text-gold" />{k ? label(locale, 'k_', k) : t('all')}
            </label>
          ); })}
        </div>

        <div data-results className="mt-14 flex scroll-mt-32 flex-wrap items-end justify-between gap-4"><Head over={t('explore')}>{t(`tourPopular_${region}`)}</Head><p role="status">{t('allDestinations')}: <strong data-count className="text-navy">{shown.length}</strong></p></div>
        <ul data-items className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((d, i) => {
            const plans = plansFor(d.slug), from = lowest(d), own = words(d.shared.kinds), special = own[i % own.length] ?? own[0];
            return (
              <li key={d.id} data-item={i} data-place={d.slug} data-kinds={d.shared.kinds} data-region={region} data-price={Number.isFinite(from) ? from : undefined} data-length={[...new Set(plans.map((p) => lengthOf(Number(p.shared.nights))))].join(' ')} hidden={i >= 8} className="zoom frame relative isolate flex min-h-[32rem] flex-col justify-end bg-navy-deep text-white shadow-lg [&[hidden]]:hidden">
                <div className="absolute inset-x-0 top-0 -z-10 h-[64%]"><Photo image={{ ...d.image!, alt: '' }} sizes="(min-width:1024px) 19rem, (min-width:640px) 50vw, 100vw" /></div>
                <span className="absolute left-4 top-4"><Badge>{label(locale, 'k_', special)}</Badge></span>
                <div className="bg-[linear-gradient(0deg,#09182f_62%,rgb(9_24_47/0.7)_86%,transparent)] p-4 pt-14">
                  <span className="flex items-center gap-1.5 font-semibold text-[#f0cf8a]"><PinIcon className="h-4 w-4" />{t(region === 'india' ? 'tabIndia' : 'tabWorld')}</span>
                  <h4 className="font-display text-[1.75rem] font-normal leading-tight">{d.name}</h4>
                  <p className="mt-1">{d.summary}</p>
                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 p-3">
                    <span className="mr-auto leading-tight">{Number.isFinite(from) ? <><span className="block text-sm">{t('startingFrom')}</span><strong className="block text-lg">{rupees(from)}</strong><span className="text-sm">{t('perPerson')}</span></> : <><strong className="block">{plans.length} {t('packagesWord')}</strong><span className="text-sm">{t('onRequest')}</span></>}</span>
                    {own.slice(0, 2).map((k) => { const I = kindIcons[k] ?? PalmIcon; return <span key={k} title={label(locale, 'k_', k)} className="grid h-9 w-9 place-items-center rounded-lg bg-white/15"><I /></span>; })}
                    {own.length > 2 && <span className="text-sm font-semibold">+{own.length - 2}</span>}
                  </div>
                  <div className="mt-3 grid gap-2">
                    <Link data-packages href={placePath(locale, d.slug)} className="btn-gold">{t('viewPackages')}<span className="sr-only">: {d.name}</span><ArrowIcon /></Link>
                    <Link href={askPath(locale, { category: 'holiday', to: d.name })} className="btn-line-light">{t('getQuote')}<span className="sr-only">: {d.name}</span></Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div data-none hidden className="mt-5 rounded-2xl bg-mist p-7"><p>{t('noPlaces')}</p><button type="button" data-clear className="btn-navy mt-4">{t('clearAll')}</button></div>
        <p data-more className="mt-8 text-center"><button type="button" data-show-all className="btn-line text-navy">{t('showAll')}</button></p>
        <OfferBanner locale={locale} offer={offer} />
        {features(region)}

        <div className="mt-16 rounded-2xl bg-navy px-5 pb-6 pt-12 text-white sm:px-10">
          <h3 className={`text-center text-white ${title}`}>{t('whyTravel')}</h3><p className="mx-auto mt-3 max-w-[38rem] text-center text-lg">{t('whyTravelText')}</p>
          <div className="mt-9">{why(promises)}</div>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="frame grid bg-navy-deep text-white sm:grid-cols-[1fr_1.3fr]"><div className="h-44 sm:h-full"><Photo image={{ ...picture(region === 'india' ? 'andaman' : 'mauritius')!, alt: '' }} sizes="24rem" /></div><div className="p-7"><h4 className="font-display text-3xl font-normal text-white">{t('dream')}</h4><p className="mt-2">{t('dreamText')}</p><button type="button" data-open="trip-planner" className="btn-gold mt-5">{t('plannerOpen')}<ArrowIcon /></button></div></div>
          <div className="card p-7"><h4 className="font-display text-3xl font-normal">{t('needHelp')}</h4><p className="mt-2">{t('needHelpText')}</p><div className="mt-5 flex flex-wrap gap-3"><a className="btn-navy" href={`tel:+${digits(s.phone)}`}><PhoneIcon />{s.phone}</a><a className="btn-line text-navy" href={waLink(s.whatsapp, t('whatsappHello'))}><WhatsAppIcon />{t('whatsappEnquiry')}</a></div></div>
        </div>
      </div>
    );
  };

  /** Two wide feature panels, each for one place with links to its plans. */
  const features = (region: 'india' | 'world') => (
    <div className="mt-14 grid gap-6">
      {(region === 'india' ? ['kashmir', 'kerala'] : ['bali', 'bangkok']).map((slug) => { const d = places.get(slug); return d && (
        <div key={slug} className="frame relative isolate bg-navy-deep p-6 text-white sm:p-10">
          <div className="absolute inset-0 -z-10"><Photo image={{ ...(plansFor(slug)[1]?.image ?? d.image!), alt: '' }} sizes="(min-width:80rem) 76rem, 100vw" /></div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(9_24_47/0.9),rgb(9_24_47/0.15)_45%,rgb(9_24_47/0.72))]" />
          <h3 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-normal leading-tight text-white">{d.name}</h3>
          <p className="mt-1 text-xl">{d.summary}</p>
          <p className="mt-2">{t('bestMonths')}: <strong>{label(locale, 'season', d.shared.season)}</strong></p>
          <ul className="mt-24 grid gap-3 sm:mt-40 sm:grid-cols-2 lg:grid-cols-5">
            {plansFor(slug).slice(0, 5).map((p, i) => <li key={p.id} className={i > 2 ? 'max-lg:hidden' : ''}><Link href={placePath(locale, slug)} className="flex h-full items-center gap-3 rounded-xl border border-white/35 bg-navy-deep/80 p-2.5 hover:border-gold"><span className="h-16 w-16 shrink-0 overflow-hidden rounded-lg">{p.image && <Photo image={{ ...p.image, alt: '' }} sizes="5rem" />}</span><span className="leading-snug"><strong className="block">{p.name}</strong><span className="text-sm">{p.shared.nights} {t('nightsWord')}</span></span></Link></li>)}
          </ul>
        </div>
      ); })}
    </div>
  );

  const honeymoon = () => {
    const plans = packages.filter((p) => p.slug.endsWith('-honeymoon') || (words(p.shared.kinds)[0] === 'honeymoon' || words(p.shared.kinds).includes('honeymoon')) && !p.slug.endsWith('-classic'));
    const early = ['maldives', 'udaipur', 'bali', 'goa', 'switzerland', 'kashmir', 'kerala', 'santorini', 'bangkok', 'andaman'];
    const rank = (p: Entry) => { const i = early.indexOf(p.shared.place); return (i < 0 ? 50 : i) + (p.slug.endsWith('-honeymoon') ? 0 : 20); };
    const cell = 'min-w-0 font-semibold text-navy';
    const extra = (
      <>
        <Opening image={plans.find((p) => p.slug === 'maldives-honeymoon')?.image ?? picture('maldives')} over={t('desk_honeymoon')} title={t('honeyTitle')} lead={t('honeyLead')} wide points={[t('planned'), t('oneTeam'), t('written'), t('yourYes')]} />
        <form data-ask action={localPath(locale, '/enquiry/travel')} className="card relative z-10 mx-auto mt-5 max-w-[74rem] p-5 lg:-mt-6">
          <input type="hidden" name="category" value="holiday" /><input type="hidden" data-note={t('kind')} value={t('k_honeymoon')} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <label className={cell}>{t('where')}<select name="region" className={inHero}><option value="">{t('allDestinations')}</option><option value="india">{t('tabIndia')}</option><option value="world">{t('tabWorld')}</option></select></label>
            <label className={cell}>{t('f_to')}<input name="to" list="honey-places" maxLength={160} className={inHero} /></label>
            <label className={cell}>{t('f_from')}<input name="from" maxLength={160} className={inHero} /></label>
            <label className={cell}>{t('f_travelDate')}<input name="depart" type="date" className={inHero} /></label>
            <label className={cell}>{t('duration')}<select name="length" data-note={t('duration')} className={inHero}><option value="">{t('anyDuration')}</option>{(['n_short', 'n_mid', 'n_long'] as const).map((k) => <option key={k} value={k.slice(2)}>{t(k)}</option>)}</select></label>
            <label className={cell}>{t('p_travellers')}<input name="travellers" type="number" min={1} max={500} defaultValue={2} inputMode="numeric" className={inHero} /></label>
          </div>
          <datalist id="honey-places">{listed.filter((d) => d.shared.kinds?.includes('honeymoon')).map((d) => <option key={d.id} value={d.name} />)}</datalist>
          <fieldset className="mt-4"><legend className="font-semibold text-navy">{t('specials')}</legend><div className="mt-2 flex flex-wrap gap-2">{(['sp_dinner', 'sp_flowers', 'sp_photos', 'sp_private'] as const).map((k) => <label key={k} className="flex min-h-11 cursor-pointer items-center rounded-full border border-line px-4 has-checked:border-blue has-checked:bg-blue has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-gold"><input type="checkbox" data-note={t('specials')} value={t(k)} className="sr-only" />{t(k)}</label>)}</div></fieldset>
          <div className="mt-5 flex flex-wrap gap-3"><button data-find="1" className="btn-navy"><SearchIcon />{t('search')}</button><button className="btn-gold">{t('getQuote')}</button></div>
        </form>
        <OfferBanner locale={locale} offer={offer} />
      </>
    );
    return (
      <>
        <PackageList locale={locale} packages={[...plans].sort((a, b) => rank(a) - rank(b))} places={places} look="honeymoon" extra={extra} />
        <div className="mt-14 rounded-2xl bg-navy p-6 sm:p-10">{why(promises)}<div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/25 pt-7 text-white"><div className="mr-auto"><strong className="block text-xl">{t('honeyMore')}</strong>{t('honeyMoreText')}</div><Link className="btn-gold" href={askPath(locale, { category: 'holiday', message: t('k_honeymoon') })}>{t('getQuote')}</Link><a className="btn-line-light" href={`tel:+${digits(s.phone)}`}><PhoneIcon />{s.phone}</a></div></div>
      </>
    );
  };

  const steps = (items: Entry[], dark = false) => (
    <ol className={`mt-7 grid gap-5 sm:grid-cols-2 ${items.length === 6 ? 'lg:grid-cols-3 xl:grid-cols-6' : items.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
      {items.map((x, i) => <li key={x.id} className={dark ? 'text-center' : 'card relative p-6'}><span className={dark ? 'mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white font-display text-2xl text-navy' : 'font-display text-3xl text-gold-dark'}>{i + 1}</span><strong className={`mt-3 block text-lg leading-snug ${dark ? 'text-white' : 'text-navy'}`}>{x.name}</strong><span>{x.summary}</span></li>)}
    </ol>
  );
  const checklist = (items: Entry[]) => <><ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map((x) => <li key={x.id} className="card p-6"><strong className="text-lg leading-snug text-navy">{x.name}</strong><ul className="mt-3 space-y-2">{x.summary.split(', ').map((d) => <li key={d} className="flex gap-2.5"><CheckIcon className="mt-1 h-5 w-5 shrink-0 text-[#1b7f4b]" /><span className="first-letter:uppercase">{d}</span></li>)}</ul></li>)}</ul><p className="mt-5">{t('papersNote')}</p></>;

  const visaType: Record<string, string> = { tourist: 'tourist', business: 'businessVisa', family: 'familyVisit', medical: 'medical' };
  const aside = (hello: string) => (
    <aside className="space-y-5">
      <div className="card p-6"><ul className="space-y-5">{([[GlobeIcon, 'ruleCheck', 'ruleCheckText'], [ListIcon, 'clearFee', 'clearFeeText'], [ShieldIcon, 'safeDocs', 'safeDocsText']] as const).map(([I, k, d]) => <li key={k} className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-gold-dark"><I /></span><span><strong className="block text-navy">{t(k)}</strong>{t(d)}</span></li>)}</ul></div>
      <div className="rounded-2xl bg-navy p-6 text-white"><strong className="font-display text-2xl font-normal">{t('needHelp')}</strong><p className="mt-2">{t('needHelpText')}</p><div className="mt-5 grid gap-3">{contact(hello)}</div></div>
    </aside>
  );
  const visas = () => (
    <>
      <Opening image={service('visa')} over={t('desk_visas')} title={t('visaHero')} lead={t('visaLead')} points={[t('ruleCheck'), t('clearFee'), t('safeDocs'), t('oneTeam')]}>
        <div className={panel}><strong className="text-xl text-navy">{t('visaForm')}</strong><p className="mb-4">{t('visaFormText')}</p><EnquiryForm locale={locale} form="visa" compact button="visaForm" /></div>
      </Opening>
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0">
          <Head over={`${t('step')} 1`}>{t('visaS1')}</Head>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">{group('visa-type').map((x) => <li key={x.id}><button type="button" data-fill="#visa-visaType" data-value={visaType[x.slug.slice(10)] ?? 'undecided'} className="card group flex h-full w-full items-center gap-5 p-6 text-left"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-mist text-gold-dark"><VisaIcon className="h-7 w-7" /></span><span><strong className="block text-xl leading-snug text-navy group-hover:text-blue">{x.name}</strong>{x.summary}</span></button></li>)}</ul>
          <div className="mt-14"><Head over={`${t('step')} 2`}>{t('visaS2')}</Head></div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">{group('visa-help').map((x, i) => <li key={x.id} className={`card border-t-4 p-5 ${['border-navy', 'border-gold', 'border-blue'][i % 3]}`}><strong className="block text-lg leading-snug text-navy">{x.name}</strong>{x.summary}</li>)}</ul>
          <div data-list="countries" className="card mt-14 p-6 sm:p-8">
            <Head over={`${t('step')} 3`}>{t('visaS3')}</Head>
            <label className="mt-5 block font-semibold text-navy">{t('visaSearch')}<input type="search" data-word className={`${inHero} max-w-sm`} /></label>
            <ul data-items className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {visaCountries.map(([flag, code], i) => { const n = code ? names.of(code)! : t('schengen'); return (
                <li key={flag} data-item={i} data-words={`${n} ${flag} ${code ? new Intl.DisplayNames(['en'], { type: 'region' }).of(code) : 'Schengen Europe'}`} className="[&[hidden]]:hidden"><button type="button" data-fill="#visa-country" data-value={n} className="flex h-full w-full flex-col items-center gap-2 rounded-xl border border-line p-4 text-center font-semibold leading-tight text-navy hover:border-gold">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/flags/${flag}.svg`} alt="" width={48} height={36} loading="lazy" className="h-9 w-12 rounded border border-line object-cover" />{n}</button></li>
              ); })}
            </ul>
            <button type="button" data-fill="#visa-country" data-value="" className="btn-line mt-5 text-navy"><GlobeIcon />{t('visaOther')}</button>
          </div>
        </div>
        <div className="lg:sticky lg:top-32">{aside(`${t('whatsappHello')} ${t('o_visa')}`)}</div>
      </div>
      <div className="mt-14"><Head over={`${t('step')} 4`}>{t('visaS4')}</Head>{steps(group('visa-step'))}</div>
      <div className="mt-14"><Head over={`${t('step')} 5`}>{t('visaS5')}</Head>{checklist(group('visa-doc'))}</div>
      <Questions items={group('visa-question')} heading={t('questions')} image={service('passport')} />
    </>
  );

  const passports = () => (
    <>
      <Opening image={service('passport')} over={t('desk_passports')} title={t('passHero')} lead={t('passLead')} points={[t('ruleCheck'), t('clearFee'), t('safeDocs'), t('oneTeam')]}>
        <div className={panel}><strong className="mb-4 block text-xl text-navy">{t('passForm')}</strong><EnquiryForm locale={locale} form="passport" compact button="passForm" /></div>
      </Opening>
      <div className="mt-14"><Head centre over={t('desk_passports')}>{t('passServices')}</Head></div>
      <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{group('passport-type').map((x) => <li key={x.id}><button type="button" data-fill="#passport-service" data-value={x.slug.slice(14)} className="card group h-full w-full p-6 text-left"><span className="grid h-12 w-12 place-items-center rounded-xl bg-mist text-gold-dark"><PassportIcon className="h-6 w-6" /></span><strong className="mt-4 block text-xl leading-snug text-navy group-hover:text-blue">{x.name}</strong>{x.summary}<ArrowIcon className="mt-3 block h-6 w-6 text-gold-dark" /></button></li>)}</ul>
      <div className="mt-14 rounded-2xl bg-navy p-7 text-white sm:p-11"><h3 className={`text-center text-white ${title}`}>{t('passSteps')}</h3>{steps(group('passport-step'), true)}</div>
      <div className="mt-10 card grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-2"><div className="frame h-56 lg:h-72"><Photo image={{ ...service('visa')!, alt: '' }} sizes="(min-width:1024px) 36rem, 100vw" /></div><div><h3 className={title}>{t('passBanner')}</h3><p className="mt-3 text-lg">{t('passBannerText')}</p><a className="btn-navy mt-6" href={`tel:+${digits(s.phone)}`}><PhoneIcon />{t('talkExpert')}</a></div></div>
      <div className="mt-14"><Head>{t('passNeed')}</Head>{checklist(group('passport-doc'))}</div>
      <Questions items={group('passport-question')} heading={t('questions')} image={service('visa')} />
      <div className="mt-14 flex flex-wrap items-center gap-4 rounded-2xl bg-navy p-7 text-white sm:p-10"><div className="mr-auto max-w-[34rem]"><strong className="font-display text-3xl font-normal">{t('needHelp')}</strong><p className="mt-1">{t('needHelpText')}</p></div>{contact(`${t('whatsappHello')} ${t('o_passport')}`)}</div>
    </>
  );

  const eventForm: Record<string, string> = { annual: 'annual', conference: 'conferences', gala: 'gala', launch: 'launch', seminar: 'conferences', offsite: 'offsite', trade: 'exhibitions', awards: 'awards' };
  const events = () => {
    const types = group('event-type').filter((x) => x.image), shots = types.map((x) => x.image!);
    return (
      <>
        <Opening image={shots[0] ?? null} over={t('desk_events')} title={t('miceHero')} lead={t('miceLead')} points={[t('miceW1'), t('miceW2'), t('miceW3'), t('miceW4')]} wide><div className="flex flex-wrap gap-3"><button type="button" data-fill="#event-name" data-value="" className="btn-gold">{t('miceForm')}</button><a className="btn-line-light" href={`tel:+${digits(s.phone)}`}><PhoneIcon />{s.phone}</a></div></Opening>
        <div className="mt-14"><Head centre over={t('desk_events')}>{t('miceWhat')}</Head></div>
        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{group('event-service').map((x, i) => <li key={x.id} className="card flex flex-col overflow-hidden text-center"><div className="h-44"><Photo image={{ ...shots[[4, 5, 1, 6][i] ?? 0], alt: '' }} sizes="19rem" /></div><div className="flex flex-1 flex-col p-6 pt-0"><span className="mx-auto -mt-7 grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-navy font-display text-xl text-white" aria-hidden="true">{i + 1}</span><strong className="mt-3 text-xl leading-snug text-navy">{x.name}</strong><span className="mb-5 mt-1">{x.summary}</span><button type="button" data-fill="#event-eventType" data-value={x.slug.slice(14)} className="btn-line mt-auto w-full text-navy">{t('planEvent')}<span className="sr-only">: {x.name}</span></button></div></li>)}</ul>
        <div className="mt-14"><Head centre>{t('miceTypes')}</Head></div>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{types.map((x) => <li key={x.id} className="card zoom overflow-hidden text-center"><div className="aspect-[16/10] overflow-hidden"><Photo image={{ ...x.image!, alt: '' }} sizes="(min-width:1024px) 19rem, 50vw" /></div><div className="p-4"><strong className="block text-lg leading-snug text-navy">{x.name}</strong><button type="button" data-fill="#event-eventType" data-value={eventForm[x.slug.slice(11)] ?? 'other'} className="btn-line mt-3 w-full px-3 text-navy">{t('planEvent')}<span className="sr-only">: {x.name}</span></button></div></li>)}</ul>
        <div className="mt-14"><Head centre>{t('miceMore')}</Head></div>
        <ul className="mt-7 grid grid-cols-1 gap-4 min-[26rem]:grid-cols-2 lg:grid-cols-4">{group('event-help').map((x, i) => { const I = [PinIcon, ListIcon, HotelIcon, PlaneIcon, FormIcon, TeamIcon, StampIcon, PersonIcon][i % 8]; return <li key={x.id} className="card p-5 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-mist text-gold-dark"><I className="h-6 w-6" /></span><strong className="mt-3 block leading-snug text-navy">{x.name}</strong><span className="text-[0.97rem]">{x.summary}</span></li>; })}</ul>
        <div className="mt-14"><Head centre>{t('miceGallery')}</Head></div>
        <ul className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-3">{[1, 5, 2, 4, 6, 7].filter((i) => shots[i]).map((i) => <li key={i} className="frame aspect-[16/10]"><Photo image={shots[i]} sizes="(min-width:1024px) 25rem, 50vw" /></li>)}</ul>
        <div className="mt-14 grid items-start gap-8 rounded-2xl bg-mist p-6 sm:p-10 lg:grid-cols-[1fr_1.5fr]">
          <div><Head>{t('miceWhy')}</Head><ul className="mt-5 space-y-3">{(['miceW1', 'miceW2', 'miceW3', 'miceW4'] as const).map((k) => <li key={k} className="flex gap-3"><CheckIcon className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-gold p-1 text-navy-deep" />{t(k)}</li>)}</ul><strong className="mt-8 block font-display text-2xl font-normal text-navy">{t('miceReady')}</strong><a className="btn-line mt-4 text-navy" href={waLink(s.whatsapp, `${t('whatsappHello')} ${t('desk_events')}`)}><WhatsAppIcon />{t('whatsappEnquiry')}</a></div>
          <div className="card p-5 sm:p-8"><strong className="mb-5 block font-display text-3xl font-normal text-navy">{t('miceForm')}</strong><EnquiryForm locale={locale} form="event" button="miceForm" /></div>
        </div>
        <Questions items={group('event-question')} heading={t('questions')} />
      </>
    );
  };

  const chip = 'flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-line px-4 text-center leading-tight has-checked:border-blue has-checked:bg-blue has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-gold';
  const radios = (name: string, legend: string, options: [string, string][], noted = true) => (
    <fieldset><legend className="font-semibold text-navy">{legend}</legend><div className="mt-2 flex flex-wrap gap-2">{options.map(([v, l], i) => <label key={v} className={chip}><input type="radio" name={name} value={v} defaultChecked={i === 0} data-note={noted && !v.endsWith('any') ? legend : undefined} data-text={l} className="sr-only" />{l}</label>)}</div></fieldset>
  );
  const leg = (n: string, k: UiKey) => (
    <div data-way="way_multi" hidden className="grid gap-4 rounded-xl bg-mist p-4 sm:grid-cols-3">
      <label className="font-semibold text-navy">{t(k)}: {t('f_from')}<input data-note={t(k)} name={`${n}a`} className={inHero} /></label><label className="font-semibold text-navy">{t('f_to')}<input data-note={t(k)} name={`${n}b`} className={inHero} /></label><label className="font-semibold text-navy">{t('f_depart')}<input type="date" data-note={t(k)} name={`${n}c`} className={inHero} /></label>
    </div>
  );
  const flights = () => (
    <>
      <Opening image={service('air')} over={t('desk_flights')} title={t('flyHero')} lead={t('flyLead')} wide points={[t('written'), t('yourYes')]} />
      <form data-ask data-flight action={localPath(locale, '/enquiry/travel')} className="card relative z-10 mx-auto mt-5 max-w-[72rem] space-y-6 p-5 sm:p-8 lg:-mt-6">
        <input type="hidden" name="category" value="air" />
        {radios('way', t('tripWay'), (['way_one', 'way_round', 'way_multi'] as const).map((k) => [k, t(k)]))}
        <div className="grid items-end gap-4 md:grid-cols-[1fr_auto_1fr]">
          <label className="font-semibold text-navy">{t('f_from')}<input name="from" maxLength={160} autoComplete="off" className={inHero} /></label>
          <button type="button" data-swap aria-label={t('p_swap')} className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-line text-navy hover:bg-mist"><SwapIcon /></button>
          <label className="font-semibold text-navy">{t('f_to')}<input name="to" maxLength={160} autoComplete="off" className={inHero} /></label>
        </div>
        <div className="grid gap-4 md:grid-cols-2"><label className="font-semibold text-navy">{t('f_depart')}<input name="depart" type="date" className={inHero} /></label><label data-way="way_round" hidden className="font-semibold text-navy [&[hidden]]:hidden">{t('f_return')}<input name="return" type="date" className={inHero} /></label></div>
        {leg('second', 'secondFlight')}{leg('third', 'thirdFlight')}
        <div className="flex flex-wrap gap-6">
          {([['adults', 1, 1], ['kids', 0, 0], ['infants', 0, 0]] as const).map(([k, min, value]) => <div key={k}><label htmlFor={`fly-${k}`} className="font-semibold text-navy">{t(k)}</label><div className="mt-1.5 flex items-center rounded-lg border border-[#8b96a5]"><button type="button" data-count="-1" aria-label={`${t('less')}: ${t(k)}`} className="h-12 w-12 text-2xl text-navy">−</button><input id={`fly-${k}`} name={k} type="number" min={min} max={9} defaultValue={value} data-note={t(k)} className="h-12 w-12 text-center font-bold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" /><button type="button" data-count="1" aria-label={`${t('moreOf')}: ${t(k)}`} className="h-12 w-12 text-2xl text-navy">+</button></div></div>)}
        </div>
        {radios('cabin', t('cabin'), (['c_economy', 'c_premium', 'c_business', 'c_first'] as const).map((k) => [k, t(k)]))}
        <div className="grid gap-6 border-t border-line pt-6 md:grid-cols-2">{radios('stops', t('stops'), (['stop_any', 'stop_none', 'stop_one'] as const).map((k) => [k, t(k)]))}{radios('leave', t('leaveAt'), [['at_any', t('stop_any')], ...(['at_early', 'at_morning', 'at_afternoon', 'at_evening'] as const).map((k): [string, string] => [k, t(k)])])}</div>
        <button className="btn-gold w-full sm:w-auto sm:min-w-64"><PlaneIcon />{t('askFares')}</button>
        <div className="border-t border-line pt-5"><strong className="text-navy">{t('popularRoutes')}</strong><div className="mt-3 flex flex-wrap gap-2">{routes.map(([a, b]) => { const x = cities[a][at[locale]], y = cities[b][at[locale]]; return <button key={a + b} type="button" data-route={`${x}|${y}`} className="flex min-h-11 items-center gap-2 rounded-full border border-line px-4 font-semibold text-navy hover:border-gold">{x}<ArrowIcon className="h-4 w-4 text-gold-dark" />{y}</button>; })}</div></div>
      </form>
      <div className="mt-12">{why(promises)}</div>
    </>
  );

  const hotels = () => {
    const styles = [...new Set(stays.map((x) => x.shared.style))].filter(Boolean), boards = [...new Set(stays.map((x) => x.shared.board))].filter(Boolean);
    const option = (name: string, value: string, text: string) => <label key={value} className="flex min-h-10 cursor-pointer items-center gap-3"><input type="radio" name={`hotel-${name}`} data-filter={name} value={value} defaultChecked={!value} className="h-5 w-5 accent-navy" />{text}</label>;
    return (
      <div data-list="hotels">
        <Opening image={service('hotel')} over={t('desk_hotels')} title={t('hotelHero')} lead={t('hotelLead')} wide points={[t('written'), t('yourYes')]} />
        <form data-ask action={localPath(locale, '/enquiry/travel')} className="card relative z-10 mx-auto mt-5 max-w-[74rem] p-5 sm:p-7 lg:-mt-6">
          <input type="hidden" name="category" value="hotel" />
          <div className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_.6fr_.6fr]">
            <label className="font-semibold text-navy">{t('hotelPlace')}<input id="hotel-to" name="to" maxLength={160} className={inHero} /></label>
            <label className="font-semibold text-navy">{t('checkIn')}<input name="depart" type="date" className={inHero} /></label><label className="font-semibold text-navy">{t('checkOut')}<input name="return" type="date" className={inHero} /></label>
            <label className="font-semibold text-navy">{t('rooms')}<input name="rooms" type="number" min={1} max={99} defaultValue={1} data-note={t('rooms')} className={inHero} /></label><label className="font-semibold text-navy">{t('guests')}<input name="travellers" type="number" min={1} max={500} defaultValue={2} className={inHero} /></label>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">{radios('stars', t('stars'), [['star_any', t('stop_any')], ['star3', t('star3')], ['star4', t('star4')], ['star5', t('star5')]])}{radios('board', t('boardWord'), [['board_any', t('stop_any')], ['m_breakfast', t('m_breakfast')], ['m_all', t('m_all')], ['m_room', t('m_room')]])}</div>
          <button className="btn-gold mt-5"><SearchIcon />{t('checkAvailability')}</button>
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-5"><strong className="mr-2 text-navy">{t('popular')}</strong>{['dubai', 'maldives', 'goa', 'singapore', 'bangkok', 'kenya', 'switzerland', 'bali'].filter((x) => places.has(x)).map((x) => <button key={x} type="button" data-fill="#hotel-to" data-value={places.get(x)!.name} className="min-h-11 rounded-full border border-line px-4 font-semibold text-navy hover:border-gold">{places.get(x)!.name}</button>)}</div>
        </form>
        <div className="mt-12 grid items-start gap-7 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <div className="card p-5"><div className="flex items-center justify-between"><strong className="text-lg text-navy">{t('filters')}</strong><button type="button" data-clear className="link min-h-11">{t('clearAll')}</button></div>
            <div className="grid sm:grid-cols-3 lg:grid-cols-1">
              <fieldset className="py-3"><legend className="font-bold text-navy">{t('where')}</legend>{option('region', '', t('all'))}{option('region', 'india', t('tabIndia'))}{option('region', 'world', t('tabWorld'))}</fieldset>
              <fieldset className="py-3"><legend className="font-bold text-navy">{t('stayType')}</legend>{option('style', '', t('all'))}{styles.map((x) => option('style', x, label(locale, 'st_', x)))}</fieldset>
              <fieldset className="py-3"><legend className="font-bold text-navy">{t('boardWord')}</legend>{option('board', '', t('all'))}{boards.map((x) => option('board', x, label(locale, 'm_', x)))}</fieldset>
            </div>
          </div>
          <div data-results className="min-w-0">
            <p role="status" className="text-lg">{t('hotelsFound')}: <strong data-count className="text-navy">{stays.length}</strong></p>
            <ul data-items className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {stays.map((x, i) => { const place = places.get(x.shared.place)?.name ?? '', rate = amount(x.shared.price); return (
                <li key={x.id} data-item={i} data-region={x.shared.region} data-style={x.shared.style} data-board={x.shared.board} className="card zoom flex flex-col overflow-hidden [&[hidden]]:hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">{x.image && <Photo image={x.image} sizes="(min-width:1024px) 22rem, (min-width:640px) 50vw, 100vw" />}<span className="absolute left-3 top-3"><Badge>{label(locale, 'st_', x.shared.style)}</Badge></span></div>
                  <div className="flex flex-1 flex-col p-5"><span className="font-semibold text-gold-dark">{place}</span><strong className="text-xl leading-snug text-navy">{x.name}</strong><span>{x.summary}</span>
                    <ul className="my-3 flex flex-wrap gap-2 text-[0.95rem]">{[label(locale, 'm_', x.shared.board), ...x.list('points')].map((p) => <li key={p} className="rounded-full bg-mist px-3 py-0.5">{p}</li>)}</ul>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><strong className="leading-tight text-navy">{rate ? <>{rupees(rate)} <span className="block text-sm font-normal">{t('perNight')}</span></> : t('onRequest')}</strong><Link className="btn-navy px-4" href={askPath(locale, { category: 'hotel', to: place, message: x.name })}>{t('checkAvailability')}<span className="sr-only">: {x.name}</span></Link></div>
                  </div>
                </li>
              ); })}
            </ul>
            <div data-none hidden className="mt-5 rounded-2xl bg-mist p-7"><p>{t('noPlaces')}</p><button type="button" data-clear className="btn-navy mt-4">{t('clearAll')}</button></div>
          </div>
        </div>
      </div>
    );
  };

  const icon = 'h-6 w-6';
  const tabs: { id: string; label: string; icon: ReactNode; content: ReactNode }[] = [
    { id: 'india', label: t('desk_india'), icon: <PalmIcon className={icon} />, content: tours('india') },
    { id: 'world', label: t('desk_world'), icon: <GlobeIcon className={icon} />, content: tours('world') },
    { id: 'honeymoon', label: t('desk_honeymoon'), icon: <HeartIcon className={icon} />, content: honeymoon() },
    { id: 'visas', label: t('desk_visas'), icon: <VisaIcon className={icon} />, content: visas() },
    { id: 'passports', label: t('desk_passports'), icon: <PassportIcon className={icon} />, content: passports() },
    { id: 'events', label: t('desk_events'), icon: <BriefcaseIcon className={icon} />, content: events() },
    { id: 'flights', label: t('desk_flights'), icon: <PlaneIcon className={icon} />, content: flights() },
    { id: 'hotels', label: t('desk_hotels'), icon: <HotelIcon className={icon} />, content: hotels() },
  ];
  const quick = ['dubai', 'maldives', 'switzerland', 'goa', 'bali', 'kashmir'].filter((x) => places.has(x));
  return (
    <DeskScript className="wrap mt-16">
      <div data-desk className="scroll-mt-32">
        <div role="group" aria-label={t('deskTabs')} className="grid grid-cols-2 gap-2 rounded-2xl bg-navy p-2 sm:grid-cols-4 xl:grid-cols-8">
          {tabs.map((x, i) => (
            <button key={x.id} type="button" data-desk-tab={x.id} aria-pressed={i === 0} className="flex min-h-20 min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 font-semibold leading-tight text-white transition-colors hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-navy">{x.icon}{x.label}</button>
          ))}
        </div>
        {tabs.map((x, i) => <div key={x.id} id={`desk-${x.id}`} data-desk-pane={x.id} hidden={i !== 0} className="pt-8">{x.content}</div>)}
      </div>

      <div className="mt-16 grid gap-8 rounded-2xl bg-mist p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
        <div><h3 className={title}>{t('customTitle')}</h3><p className="mt-3 text-lg">{t('customText')}</p><ul className="mt-6 space-y-3">{(['planned', 'written', 'yourYes', 'whatsappEvery', 'custom3'] as const).map((k) => <li key={k} className="flex gap-3"><CheckIcon className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-gold p-1 text-navy-deep" />{t(k)}</li>)}</ul><button type="button" data-open="trip-planner" className="btn-line mt-7 text-navy">{t('plannerOpen')}</button></div>
        <div className="card p-5 sm:p-8"><EnquiryForm locale={locale} form="travel" preset={{ category: 'holiday' }} /></div>
      </div>

      <dialog id="trip-planner" aria-label={t('plannerOpen')} className="m-auto max-h-[92dvh]! w-[min(48rem,94vw)] overflow-y-auto rounded-2xl bg-white p-0 text-ink">
        <form data-ask data-planner action={localPath(locale, '/enquiry/travel')} className="grid sm:grid-cols-[14rem_1fr]">
          <input type="hidden" name="category" value="holiday" />
          <div className="bg-navy p-6 text-white max-sm:py-4"><strong className="font-display text-2xl font-normal">{t('plannerOpen')}</strong><ol className="mt-5 space-y-4 max-sm:hidden">{(['planner1', 'planner2', 'planner3'] as const).map((k, i) => <li key={k} className="flex items-center gap-3"><span data-dot={i + 1} data-on={i === 0} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/50 font-bold data-[on=true]:border-gold data-[on=true]:bg-gold data-[on=true]:text-navy-deep">{i + 1}</span>{t(k)}</li>)}</ol></div>
          <div className="relative p-6 sm:p-8">
            <button type="button" data-close aria-label={t('close')} className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-mist text-navy"><CloseIcon /></button>
            <div data-step={1}><strong className="block pr-12 text-2xl leading-snug text-navy">{t('planner1')}</strong><div className="mt-5 grid grid-cols-2 gap-3">{quick.map((x) => <button key={x} type="button" data-fill="#planner-to" data-value={places.get(x)!.name} className="flex min-h-16 min-w-0 items-center gap-2 rounded-xl border border-line p-2 text-left font-semibold leading-tight text-navy hover:border-gold sm:gap-3"><span className="h-9 w-9 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-lg"><Photo image={{ ...places.get(x)!.image!, alt: '' }} sizes="4rem" /></span>{places.get(x)!.name}</button>)}</div><label className="mt-5 block font-semibold text-navy">{t('plannerOther')}<input id="planner-to" name="to" maxLength={160} className={inHero} /></label><button type="button" data-to-step="2" className="btn-navy mt-6 w-full">{t('next')}</button></div>
            <div data-step={2} hidden><strong className="block pr-12 text-2xl leading-snug text-navy">{t('planner2')}</strong><div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="font-semibold text-navy">{t('f_travelDate')}<input name="depart" type="date" className={inHero} /></label><label className="font-semibold text-navy">{t('nightsWord')}<input name="nights" type="number" min={1} max={60} data-note={t('nightsWord')} className={inHero} /></label></div><div className="mt-6 flex gap-3"><button type="button" data-to-step="1" className="btn-line text-navy">{t('back')}</button><button type="button" data-to-step="3" className="btn-navy flex-1">{t('next')}</button></div></div>
            <div data-step={3} hidden><strong className="block pr-12 text-2xl leading-snug text-navy">{t('planner3')}</strong><div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="font-semibold text-navy">{t('p_travellers')}<input name="travellers" type="number" min={1} max={500} defaultValue={2} className={inHero} /></label><label className="font-semibold text-navy">{t('kind')}<select name="kinds" data-note={t('kind')} className={inHero}><option value="">{t('anyKind')}</option>{kinds.map((k) => <option key={k} value={k}>{label(locale, 'k_', k)}</option>)}</select></label><label className="font-semibold text-navy sm:col-span-2">{t('budget')} (₹, {t('perPerson')})<input name="money" type="number" min={1} data-note={`${t('budget')} (₹, ${t('perPerson')})`} className={inHero} /></label></div><div className="mt-6 flex gap-3"><button type="button" data-to-step="2" className="btn-line text-navy">{t('back')}</button><button className="btn-gold flex-1">{t('getQuote')}</button></div></div>
          </div>
        </form>
      </dialog>
    </DeskScript>
  );
}
