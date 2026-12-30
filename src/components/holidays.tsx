import Link from 'next/link';
import type { ComponentType } from 'react';
import { localPath, type Locale } from '@/i18n/routes';
import { isUiKey, ui, type UiKey } from '@/i18n/ui';
import { getEntries, type Entry, type Img } from '@/lib/content';
import { todayInIndia } from '@/lib/forms';
import { BedIcon, BoatIcon, CameraIcon, CheckIcon, CloseIcon, CupIcon, CarIcon, FilterIcon, GemIcon, GlobeIcon, HeartIcon, ListIcon, GridIcon, MountainIcon, PalmIcon, PawIcon, PinIcon, PlaneIcon, PlateIcon, TeamIcon, TempleIcon, VisaIcon } from './icons';
import { Photo } from './ui';

type Icon = ComponentType<{ className?: string }>;
export const kinds = ['beach', 'adventure', 'luxury', 'culture', 'wildlife', 'honeymoon', 'family'];
export const kindIcons: Record<string, Icon> = { '': GlobeIcon, beach: PalmIcon, adventure: MountainIcon, luxury: GemIcon, culture: TempleIcon, wildlife: PawIcon, honeymoon: HeartIcon, family: TeamIcon };
export const featureIcons: Record<string, Icon> = { stay: BedIcon, breakfast: CupIcon, dinner: PlateIcon, meals: PlateIcon, transfers: CarIcon, sightseeing: CameraIcon, activity: MountainIcon, boat: BoatIcon, flights: PlaneIcon, visa: VisaIcon };
const lengths = ['short', 'mid', 'long'];

export const words = (v = '') => v.split(/[\s,]+/).filter(Boolean);
export const amount = (v = '') => Number(v.replace(/[^\d]/g, '')) || 0;
export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const lengthOf = (nights: number) => (nights <= 3 ? 'short' : nights <= 5 ? 'mid' : 'long');
/** Words used in the content files are looked up here, so a typing mistake never breaks the page. */
export const label = (locale: Locale, prefix: string, value = '') => (isUiKey(prefix + value) ? ui(locale)((prefix + value) as UiKey) : value);
export const askPath = (locale: Locale, query: Record<string, string>) => localPath(locale, `/enquiry/travel?${new URLSearchParams(query)}`);
export const placePath = (locale: Locale, slug: string) => localPath(locale, `/businesses/holidays/${slug}`);

export async function getOffer(locale: Locale, place = '') {
  const today = todayInIndia();
  return (await getEntries('offer', locale)).find((o) => (!o.shared.until || o.shared.until >= today) && (!o.shared.place || o.shared.place === place)) ?? null;
}

export function Badge({ children }: { children: string }) {
  return <span className="rounded-full bg-gold px-3 py-1 text-sm font-bold text-navy-deep">{children}</span>;
}

/** A photo with writing on the left and a panel on the right, as the opening of a travel page. */
export function Opening({ image, over, title, lead, points, children, as: Heading = 'h3', wide }: { image: Img | null; over?: string; title: string; lead: string; points?: string[]; children?: React.ReactNode; as?: 'h1' | 'h3'; wide?: boolean }) {
  return (
    <div className="frame relative isolate bg-navy-deep text-white">
      {image && <div className="absolute inset-0 -z-10"><Photo image={{ ...image, alt: '' }} sizes="(min-width:80rem) 76rem, 100vw" /></div>}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(9_24_47/0.93),rgb(9_24_47/0.72)_55%,rgb(9_24_47/0.4))]" />
      <div className={`grid gap-8 p-6 sm:p-10 lg:items-center lg:gap-14 lg:p-14 ${wide ? '' : 'lg:grid-cols-[1.1fr_1fr]'}`}>
        <div>
          {over && <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f0cf8a]/70 px-4 py-1.5 font-semibold text-[#f0cf8a]"><PlaneIcon className="h-4 w-4" />{over}</p>}
          <Heading className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-normal leading-[1.15] text-white">{title}</Heading>
          <p className="mt-4 max-w-[34rem] text-lg">{lead}</p>
          {points && <ul className="mt-6 grid max-w-[34rem] gap-3 sm:grid-cols-2">{points.map((p) => <li key={p} className="flex items-center gap-3 font-semibold"><CheckIcon className="h-6 w-6 shrink-0 rounded-full bg-gold p-1 text-navy-deep" />{p}</li>)}</ul>}
        </div>
        {children}
      </div>
    </div>
  );
}

/** Shows only while the owner has a running offer in src/content/index.ts. */
export function OfferBanner({ locale, offer, place }: { locale: Locale; offer: Entry | null; place?: string }) {
  if (!offer) return null;
  const t = ui(locale);
  return (
    <div data-offer className="mt-10 grid items-center gap-6 rounded-2xl border border-gold bg-[#fdf6e6] p-6 md:grid-cols-[14rem_1fr_auto]">
      {offer.image && <div className="frame aspect-[16/10]"><Photo image={{ ...offer.image, alt: '' }} sizes="14rem" /></div>}
      <div>
        <Badge>{t('offerLabel')}</Badge>
        <strong className="mt-2 block font-display text-3xl font-normal text-navy">{offer.name}</strong>
        <span className="mt-1 block">{offer.summary}</span>
        {offer.shared.until && <span className="mt-1 block font-semibold">{t('offerUntil')}: {new Date(offer.shared.until + 'T12:00:00').toLocaleDateString(`${locale}-IN`, { day: 'numeric', month: 'long', year: 'numeric' })}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {offer.shared.code && <span className="rounded-lg border-2 border-dashed border-gold px-4 py-2 font-bold text-navy">{offer.shared.code}</span>}
        <Link className="btn-navy" href={askPath(locale, { category: 'holiday', ...(place ? { to: place } : {}), message: [offer.name, offer.shared.code].filter(Boolean).join(' ') })}>{t('offerUse')}</Link>
      </div>
    </div>
  );
}

function PriceTag({ locale, p, light }: { locale: Locale; p: Entry; light?: boolean }) {
  const t = ui(locale), now = amount(p.shared.price), old = amount(p.shared.oldPrice);
  if (!now) return <strong className={`leading-tight ${light ? 'text-[#f0cf8a]' : 'text-navy'}`}>{t('onRequest')}</strong>;
  return <span className="leading-tight">{old > now && <s className="block text-sm"><span className="sr-only">{t('priceWas')}: </span>{rupees(old)}</s>}<strong className={`block text-xl ${light ? 'text-[#f0cf8a]' : 'text-navy'}`}>{rupees(now)}</strong><span className="text-sm">{t('perPerson')}</span></span>;
}

function facts(locale: Locale, p: Entry) {
  const t = ui(locale), nights = Number(p.shared.nights) || Math.max(p.list('days').length - 1, 0), now = amount(p.shared.price);
  return [
    [t('duration'), `${nights} ${t('nightsWord')}`], [t('startingFrom'), now ? `${rupees(now)} ${t('perPerson')}` : t('onRequest')], [t('stayType'), label(locale, 'st_', p.shared.stay)],
    [t('inclusions'), words(p.shared.features).map((f) => label(locale, 'i_', f)).join(', ')], [t('highlights'), p.list('highlights').join(', ')],
  ].filter(([, v]) => v);
}

function PackageDialog({ locale, p, place }: { locale: Locale; p: Entry; place: Entry }) {
  const t = ui(locale), days = p.list('days'), id = `package-${p.slug}`;
  const head = 'mt-7 text-xl font-bold text-navy';
  const ask = (extra = '') => askPath(locale, { category: 'holiday', to: place.name, message: extra ? `${p.name}. ${extra}` : p.name });
  const tick = (x: string, yes = true) => <li key={x} className="flex gap-3">{yes ? <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-[#1b7f4b]" /> : <CloseIcon className="mt-1 h-5 w-5 shrink-0 text-error" />}{x}</li>;
  return (
    <dialog id={id} aria-labelledby={`${id}-title`} className="m-auto max-h-[92dvh]! w-[min(58rem,94vw)] overflow-y-auto rounded-2xl bg-white p-0 text-ink">
      <div>
        <div className="relative h-52 sm:h-72">
          {p.image && <Photo image={p.image} sizes="58rem" />}
          <button type="button" data-close aria-label={t('close')} className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white text-navy shadow-lg"><CloseIcon /></button>
        </div>
        <div className="p-6 sm:p-9">
          <h3 id={`${id}-title`} className="font-display text-3xl font-normal">{p.name}</h3>
          <p className="mt-2 text-lg">{p.summary}</p>
          <dl className="mt-5 grid gap-4 rounded-xl bg-mist p-5 sm:grid-cols-3">{facts(locale, p).slice(0, 3).map(([k, v]) => <div key={k}><dt className="text-sm">{k}</dt><dd className="font-bold text-navy">{v}</dd></div>)}</dl>
          <h4 className={head}>{t('highlights')}</h4>
          <ul className="mt-3 flex flex-wrap gap-2">{p.list('highlights').map((x) => <li key={x} className="rounded-full border border-line px-4 py-1.5">{x}</li>)}</ul>
          <h4 className={head}>{t('dayPlan')}</h4>
          <ol className="mt-3 border-l-2 border-gold pl-6">{days.map((d, i) => <li key={i} className="relative pb-4 before:absolute before:-left-[1.95rem] before:top-1.5 before:h-3 before:w-3 before:rounded-full before:bg-gold"><strong className="block text-navy">{t('dayWord')} {i + 1}</strong>{d}</li>)}</ol>
          <div className="grid gap-x-8 sm:grid-cols-2">
            <div><h4 className={head}>{t('inclusions')}</h4><ul className="mt-3 space-y-2">{[...words(p.shared.features).map((f) => label(locale, 'i_', f)), ...p.list('includes')].map((x) => tick(x))}</ul></div>
            <div><h4 className={head}>{t('notIncluded')}</h4><ul className="mt-3 space-y-2">{[...(p.shared.features?.includes('flights') ? [] : [t('x_ticket')]), ...(place.shared.region === 'world' && !p.shared.features?.includes('visa') ? [t('x_visa')] : []), t('x_personal'), ...p.list('excludes')].map((x) => tick(x, false))}</ul></div>
          </div>
          <h4 className={head}>{t('hotelChoice')}</h4>
          <div className="mt-3 flex flex-wrap gap-2">{(['star3', 'star4', 'star5'] as const).map((k) => <Link key={k} href={ask(t(k))} className="flex min-h-11 items-center rounded-full border border-navy px-5 font-semibold text-navy hover:bg-navy hover:text-white">{t(k)}</Link>)}</div>
          <p className="mt-6">{t('sampleNote')}</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link className="btn-gold" href={ask()}>{t('enquireNow')}</Link><button type="button" data-close className="btn-line text-navy">{t('close')}</button></div>
        </div>
      </div>
    </dialog>
  );
}

function Check({ name, value, text, count, dot }: { name: string; value: string; text: string; count: number; dot?: boolean }) {
  return dot
    ? <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 has-checked:border-blue has-checked:bg-blue has-checked:text-white"><input type="checkbox" data-filter={name} value={value} className="sr-only" />{text} <span aria-hidden="true">({count})</span></label>
    : <label className="flex min-h-9 cursor-pointer items-center gap-3"><input type="checkbox" data-filter={name} value={value} className="h-5 w-5 shrink-0 accent-navy" /><span className="flex-1">{text}</span><span aria-hidden="true">{count}</span></label>;
}

/** Package cards with a filter column, sorting, saving and comparing. `honeymoon` shows larger cards with the day plan, as well as pages. */
export function PackageList({ locale, packages, places, look, extra }: { locale: Locale; packages: Entry[]; places: Map<string, Entry>; look: 'place' | 'honeymoon'; extra?: React.ReactNode }) {
  const t = ui(locale), honey = look === 'honeymoon';
  const list = packages.filter((p) => places.has(p.shared.place));
  const prices = list.map((p) => amount(p.shared.price)).filter(Boolean);
  const top = prices.length ? Math.ceil(Math.max(...prices) / 5000) * 5000 : 0;
  const seen = [...new Set(list.flatMap((p) => p.list('highlights')))];
  const kindsOf = (p: Entry) => (honey ? places.get(p.shared.place)!.shared.kinds : p.shared.kinds);
  const tally = (get: (p: Entry) => string[], order?: string[]) => {
    const n = new Map<string, number>();
    for (const p of list) for (const v of get(p)) n.set(v, (n.get(v) ?? 0) + 1);
    return [...n].sort((a, b) => (order ? order.indexOf(a[0]) - order.indexOf(b[0]) : 0));
  };
  const nights = (p: Entry) => Number(p.shared.nights) || Math.max(p.list('days').length - 1, 1);
  const group = (title: string, name: string, rows: [string, number][], text: (v: string) => string, dot = false) => rows.length > 1 && (
    <fieldset className="border-t border-line py-5"><legend className="float-left mb-2 w-full font-bold text-navy">{title}</legend><div className={`clear-both ${dot ? 'flex flex-wrap gap-2' : ''}`}>{rows.map(([v, n]) => <Check key={v} name={name} value={v} text={text(v)} count={n} dot={dot} />)}</div></fieldset>
  );
  const size = honey ? 6 : 0;
  return (
    <div data-list={look} data-size={size || undefined} data-look="grid" className="group/list">
      {extra}
      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <div>
          <button type="button" data-toggle-filters aria-expanded="false" className="btn-line w-full text-navy lg:hidden"><FilterIcon />{t('filters')}</button>
          <div data-filters className="card mt-3 px-5 pt-5 max-lg:hidden lg:mt-0">
            <div className="flex items-center justify-between pb-3"><strong className="text-lg text-navy">{t('refine')}</strong><button type="button" data-clear className="link min-h-11">{t('clearAll')}</button></div>
            {top > 0 && (
              <div className="border-t border-line py-5">
                <label className="flex justify-between font-bold text-navy" htmlFor={`${look}-max`}><span>{t('budget')}</span><span>{t('upTo')} <span data-max-label>{rupees(top)}</span></span></label>
                <input id={`${look}-max`} type="range" data-max min={0} max={top} step={1000} defaultValue={top} className="mt-3 w-full accent-navy" />
                <div className="mt-2 flex flex-wrap gap-2">{[25000, 50000, 100000].filter((n) => n < top).map((n) => <button key={n} type="button" data-limit={n} className="min-h-11 rounded-full border border-line px-3">{t('upTo')} {rupees(n)}</button>)}</div>
              </div>
            )}
            {honey && group(t('where'), 'region', tally((p) => [places.get(p.shared.place)!.shared.region], ['india', 'world']), (v) => t(v === 'india' ? 'tabIndia' : 'tabWorld'))}
            {honey
              ? group(t('duration'), 'length', tally((p) => [lengthOf(nights(p))], lengths), (v) => t(`n_${v}` as UiKey))
              : group(t('duration'), 'n', tally((p) => [String(nights(p))]).sort((a, b) => +a[0] - +b[0]), (v) => `${v} ${t('nightsWord')}`)}
            {group(t('theme'), 'kinds', tally((p) => words(kindsOf(p)).filter((k) => !(honey && k === 'honeymoon')), kinds), (v) => label(locale, 'k_', v), true)}
            {group(t('inclusions'), 'features', tally((p) => words(p.shared.features)), (v) => label(locale, 'i_', v))}
            {!honey && group(t('placesToSee'), 'see', tally((p) => p.list('highlights').map((h) => String(seen.indexOf(h)))).slice(0, 12), (v) => seen[+v])}
            {group(t('stayType'), 'stay', tally((p) => words(p.shared.stay)), (v) => label(locale, 'st_', v))}
          </div>
        </div>

        <div data-results className="min-w-0 scroll-mt-32">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p role="status" className="mr-auto text-lg">{t('packagesFor')}: <strong data-count className="text-navy">{list.length}</strong></p>
            {honey && <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 has-checked:border-blue has-checked:bg-blue has-checked:text-white"><input type="checkbox" data-filter="saved" value="yes" className="sr-only" /><HeartIcon />{t('savedOnly')}</label>}
            <label className="flex items-center gap-2">{t('sortBy')}<select data-sort className="field w-auto"><option value="order">{t('s_order')}</option><option value="short">{t('s_short')}</option><option value="long">{t('s_long')}</option>{top > 0 && <><option value="low">{t('s_low')}</option><option value="high">{t('s_high')}</option></>}</select></label>
            {honey && <span className="hidden gap-1 md:flex">{([['grid', GridIcon, 'grid'], ['list', ListIcon, 'listView']] as const).map(([v, I, k]) => <button key={v} type="button" data-view={v} aria-pressed={v === 'grid'} aria-label={t(k)} className="grid h-12 w-12 place-items-center rounded-lg border border-line text-navy aria-pressed:bg-navy aria-pressed:text-white"><I /></button>)}</span>}
          </div>
          <ul data-items className={`mt-5 grid gap-6 sm:grid-cols-2 ${honey ? 'group-data-[look=list]/list:grid-cols-1' : 'xl:grid-cols-3'}`}>
            {list.map((p, i) => {
              const place = places.get(p.shared.place)!, n = nights(p), badge = p.shared.badge, own = words(p.shared.kinds);
              const title = <strong data-name className={honey ? 'font-display text-2xl font-normal leading-snug text-navy' : 'text-lg leading-snug text-navy'}>{p.name}</strong>;
              const length = `${n}${t('nightsShort')} / ${n + 1}${t('daysShort')}`;
              return (
                <li key={p.id} data-item={i} data-slug={p.slug} data-n={n} data-length={lengthOf(n)} data-kinds={kindsOf(p)} data-features={words(p.shared.features).join(' ')} data-stay={p.shared.stay} data-region={place.shared.region}
                  data-see={p.list('highlights').map((h) => seen.indexOf(h)).join(' ')} data-price={amount(p.shared.price) || undefined} hidden={size > 0 && i >= size} className={`card zoom flex flex-col overflow-hidden [&[hidden]]:hidden ${honey ? 'md:group-data-[look=list]/list:grid md:group-data-[look=list]/list:grid-cols-[20rem_1fr]' : ''}`}>
                  <div className={`relative overflow-hidden ${honey ? 'h-52 group-data-[look=list]/list:md:row-span-2 group-data-[look=list]/list:md:h-full' : 'aspect-[4/3]'}`}>
                    {p.image && <Photo image={p.image} sizes="(min-width:1024px) 24rem, (min-width:640px) 50vw, 100vw" />}
                    <span className="absolute left-3 top-3"><Badge>{badge ? label(locale, 'b_', badge) : label(locale, 'k_', honey || p.slug.endsWith('-honeymoon') ? 'honeymoon' : own.find((k) => k !== 'honeymoon') ?? own[0])}</Badge></span>
                    {honey
                      ? <button type="button" data-save aria-pressed="false" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow aria-pressed:text-[#b3264a] aria-pressed:[&_svg]:fill-current"><HeartIcon /><span className="sr-only">{t('save')}: {p.name}</span></button>
                      : <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-navy">{length}</span>}
                    <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-navy-deep/85 px-3 py-1 text-sm font-semibold text-white"><PinIcon className="h-4 w-4" />{place.name}</span>
                  </div>
                  <div className={`flex flex-1 flex-col ${honey ? 'p-5 sm:p-6' : 'p-4'}`}>
                    {honey && <span className="mb-1 font-semibold text-gold-dark">{t(place.shared.region === 'india' ? 'tabIndia' : 'tabWorld')} · {label(locale, 'k_', words(place.shared.kinds)[0])}</span>}
                    {title}
                    {honey && <>
                      <span>{p.summary}</span>
                      <ul className="mt-3 flex flex-wrap gap-2 text-[0.95rem]">{[length, label(locale, 'st_', p.shared.stay), ...words(p.shared.features).slice(1, 3).map((f) => label(locale, 'i_', f))].filter(Boolean).map((x) => <li key={x} className="rounded-full border border-line px-3 py-0.5">{x}</li>)}{words(p.shared.features).length > 3 && <li className="rounded-full bg-mist px-3 py-0.5">+{words(p.shared.features).length - 3}</li>}</ul>
                      <strong className="mt-4 text-[0.95rem] text-gold-dark">{t('planShort')}</strong>
                      <ol className="mt-1 mb-4 border-l-2 border-gold/60 pl-4 text-[0.98rem]">{p.list('days').slice(0, 4).map((d, k) => <li key={k} className="grid grid-cols-[4rem_1fr] gap-2 py-1"><b className="text-navy">{t('dayWord')} {k + 1}</b>{d}</li>)}</ol>
                    </>}
                    {!honey && <ul className="mt-3 grid grid-cols-3 gap-2 text-center text-[0.9rem] leading-tight">{words(p.shared.features).slice(0, 3).map((f) => { const I = featureIcons[f] ?? CheckIcon; return <li key={f}><span className="mx-auto mb-1 grid h-10 w-10 place-items-center rounded-full bg-mist text-gold-dark"><I /></span>{label(locale, 'i_', f)}</li>; })}</ul>}
                    <label className={`mt-auto flex min-h-11 items-center gap-3 ${honey ? '' : 'pt-3'}`}><input type="checkbox" data-compare className="h-5 w-5 accent-navy" />{t('compare')}<span className="sr-only">: {p.name}</span></label>
                    <dl data-facts hidden className="mt-3 [&_dd]:mb-2 [&_dt]:font-semibold [&_dt]:text-navy">{facts(locale, p).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                    {!honey && <div className="mt-2 border-t border-line pt-3"><PriceTag locale={locale} p={p} /></div>}
                    {!honey && <div className="mt-3 grid grid-cols-2 gap-2"><button type="button" data-open={`package-${p.slug}`} className="btn-line px-2 text-navy">{t('details')}<span className="sr-only">: {p.name}</span></button><Link className="btn-navy px-2 text-center leading-tight" href={askPath(locale, { category: 'holiday', to: place.name, message: p.name })}>{t('enquireNow')}<span className="sr-only">: {p.name}</span></Link></div>}
                  </div>
                  {honey && <div className="flex flex-wrap items-center gap-2 bg-navy p-4 text-white"><span className="mr-auto"><PriceTag locale={locale} p={p} light /></span><button type="button" data-open={`package-${p.slug}`} className="btn-line-light px-4">{t('details')}<span className="sr-only">: {p.name}</span></button><Link className="btn-gold px-4" href={askPath(locale, { category: 'holiday', to: place.name, message: p.name })}>{t('enquireNow')}<span className="sr-only">: {p.name}</span></Link></div>}
                </li>
              );
            })}
          </ul>
          <div data-none hidden className="mt-5 rounded-2xl bg-mist p-7"><p>{t('noPlaces')}</p><button type="button" data-clear className="btn-navy mt-4">{t('clearAll')}</button></div>
          {size > 0 && list.length > size && <nav data-pager aria-label={t('pages')} className="mt-8 flex flex-wrap justify-center gap-2">{Array.from({ length: Math.ceil(list.length / size) }, (_, i) => <button key={i} type="button" data-page={i + 1} aria-current={i === 0 ? 'page' : undefined} className="h-12 w-12 rounded-lg border border-line font-bold text-navy aria-[current=page]:border-gold aria-[current=page]:bg-gold">{i + 1}</button>)}</nav>}
        </div>
      </div>
      <div data-compare-bar hidden className="sticky bottom-3 z-20 mt-6 rounded-2xl bg-navy-deep p-4 text-white shadow-2xl [&[hidden]]:hidden">
        <div className="flex flex-wrap items-center gap-3">
          <strong className="w-full lg:w-auto">{t('comparePackages')}</strong>
          {[0, 1, 2].map((i) => <span key={i} data-slot={`+ ${t('addPackage')}`} className="min-w-0 flex-1 truncate rounded-lg border border-white/40 px-3 py-2.5 max-md:hidden">+ {t('addPackage')}</span>)}
          <button type="button" data-open={`compare-${look}`} className="btn-gold">{t('compare')}</button>
          <button type="button" data-compare-clear className="btn-line-light">{t('clear')}</button>
        </div>
      </div>
      {list.map((p) => <PackageDialog key={p.id} locale={locale} p={p} place={places.get(p.shared.place)!} />)}
      <dialog id={`compare-${look}`} aria-label={t('comparePackages')} className="m-auto max-h-[92dvh]! w-[min(64rem,94vw)] overflow-y-auto rounded-2xl bg-white p-0 text-ink">
        <div className="p-6 sm:p-9"><div className="flex items-center justify-between gap-4"><strong className="font-display text-3xl font-normal text-navy">{t('comparePackages')}</strong><button type="button" data-close aria-label={t('close')} className="grid h-12 w-12 place-items-center rounded-full bg-mist text-navy"><CloseIcon /></button></div>
          <ul data-compare-table className="mt-6 grid gap-4 md:grid-cols-3 [&_dl]:block" /></div>
      </dialog>
    </div>
  );
}

