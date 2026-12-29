import Link from 'next/link';
import type { ComponentType, ReactNode } from 'react';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { digits, waLink, type Entry } from '@/lib/content';
import { EnquiryForm } from './EnquiryForm';
import { askPath, Badge, featureIcons, label, placePath, words } from './holidays';
import {
  ArrowIcon, BookmarkIcon, CalendarIcon, CheckIcon, ChevronIcon, ClockIcon, GlobeIcon, HeartIcon, LeafIcon, MountainIcon, PalmIcon, PassportIcon, PhoneIcon, PinIcon, PlaneIcon, ShieldIcon, TeamIcon, TempleIcon, VisaIcon, WhatsAppIcon,
} from './icons';
import { Photo } from './ui';

type Icon = ComponentType<{ className?: string }>;
type Row = { locale: Locale };
export type Plan = { plan: Entry; place: Entry };

/** The heading before a bar, and the gold part after it: "Slow days, | Bali evenings". */
const halves = (name: string) => name.split('|').map((x) => x.trim());
const length = (locale: Locale, p: Entry) => `${p.shared.nights}${ui(locale)('nightsShort')} / ${Number(p.shared.nights) + 1}${ui(locale)('daysShort')}`;
const planPath = (locale: Locale, { plan, place }: Plan) => `${placePath(locale, place.slug)}#package-${plan.slug}`;
const region = (locale: Locale, code: string) => new Intl.DisplayNames([locale], { type: 'region' }).of(code)!;

function Head({ over, title, text, children }: { over: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
      <div className="max-w-[40rem]">
        <p className="mb-2 flex items-center gap-3 font-semibold text-gold-dark"><span className="h-0.5 w-9 bg-gold" />{over}</p>
        <h2>{title}</h2>
        {text && <p className="mt-2 text-lg">{text}</p>}
      </div>
      {children}
    </div>
  );
}
/** On a phone the cards of a grid become a row to swipe. */
const swipe = 'relative max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-6 max-sm:[scrollbar-width:none] max-sm:[&>li]:w-[82%] max-sm:[&>li]:shrink-0 max-sm:[&>li]:snap-start';
const round = 'grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors';
function Moves({ locale, className }: Row & { className: string }) {
  const t = ui(locale);
  return <div className="flex gap-2"><button type="button" data-move="-1" aria-label={t('prevCities')} className={`${round} ${className}`}><ChevronIcon className="h-5 w-5 rotate-90" /></button><button type="button" data-move="1" aria-label={t('nextCities')} className={`${round} ${className}`}><ChevronIcon className="h-5 w-5 -rotate-90" /></button></div>;
}

/** Four large photo cards. Each opens the page of one place. */
export function TopDestinations({ locale, cards }: Row & { cards: { place: Entry; name: string; tag: UiKey }[] }) {
  const t = ui(locale);
  return (
    <section id="destinations" className="pb-10 pt-14 md:pt-20">
      <div className="wrap">
        <Head over={t('hm_topOver')} title={t('hm_top')} text={t('hm_topText')}><Link href={localPath(locale, '/businesses') + '#desk-world'} className="btn-line rounded-full text-navy">{t('hm_viewAll')}<ArrowIcon className="h-5 w-5" /></Link></Head>
        <ul className={`mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ${swipe}`} data-top data-rail>
          {cards.map(({ place, name, tag }) => (
            <li key={place.id} className="reveal">
              <Link href={placePath(locale, place.slug)} className="zoom frame group relative isolate flex h-[23rem] flex-col justify-end bg-navy-deep p-5 text-white lg:h-[25rem]">
                <span className="absolute inset-0 -z-10"><Photo image={{ ...place.image!, alt: '' }} sizes="(min-width:1024px) 19rem, (min-width:640px) 50vw, 100vw" /></span>
                <span className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(9_24_47/0.93),rgb(9_24_47/0.55)_32%,transparent_62%)]" />
                <span className="absolute left-4 top-4"><Badge>{t(tag)}</Badge></span>
                <span className="flex items-end justify-between gap-3">
                  <span><span className="block font-semibold text-[#f0cf8a]">{t('explore')}</span><strong className="block font-display text-[2.1rem] font-normal leading-tight">{name}</strong><span className="mt-1 block leading-snug">{place.list('see').slice(0, 2).join(', ')}</span></span>
                  <span className={`${round} bg-white text-navy group-hover:bg-gold`}><ArrowIcon /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A dotted route that a small plane flies as the visitor scrolls. */
function FlightPath() {
  return (
    <svg viewBox="0 0 640 170" aria-hidden="true" className="pointer-events-none absolute -top-14 right-28 hidden w-[32rem] text-gold lg:block">
      <mask id="route"><path className="route-line" pathLength={1} d="M10 150 C 170 20, 370 -5, 610 58" fill="none" stroke="white" strokeWidth="8" /></mask>
      <path mask="url(#route)" d="M10 150 C 170 20, 370 -5, 610 58" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      <circle cx="10" cy="150" r="5" fill="currentColor" />
      <g className="route-plane"><path d="M17 0c0-2-4-2.600-6-2.600H4L-6-14h-4l5 11.400h-7L-16-7h-3l2.400 7L-19 7h3l4-4.400h7L-10 14h4L4 2.600h7c2 0 6-.6 6-2.600Z" fill="#102b50" /></g>
    </svg>
  );
}

/** A sliding row of places that the visitor can save and then ask about together. */
export function Attractions({ locale, items }: Row & { items: Plan[] }) {
  const t = ui(locale);
  return (
    <section className="overflow-x-clip py-14 md:py-20">
      <div className="wrap relative" data-slider>
        <FlightPath />
        <Head over={t('hm_seeOver')} title={t('hm_see')} text={t('hm_seeText')}><Moves locale={locale} className="border border-line bg-white text-navy shadow-sm hover:bg-navy hover:text-white" /></Head>
        <ul data-track data-rail className="-mx-2 mt-7 flex snap-x scroll-px-2 gap-4 overflow-x-auto px-2 pb-7 pt-1 [scrollbar-width:none]">
          {items.map(({ plan, place }) => (
            <li key={place.id} className="card zoom relative flex w-[72%] shrink-0 snap-start flex-col overflow-hidden sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]">
              <Link href={placePath(locale, place.slug)} className="group flex flex-1 flex-col">
                <span className="relative block h-60 overflow-hidden text-white">
                  <Photo image={{ ...place.image!, alt: '' }} sizes="(min-width:1024px) 16rem, (min-width:640px) 33vw, 72vw" />
                  <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgb(9_24_47/0.9),transparent)] px-4 pb-3 pt-12 leading-snug"><strong className="block text-xl">{place.name}</strong>{length(locale, plan)}</span>
                </span>
                <span className="flex flex-1 items-center justify-between gap-2 px-4 py-3 font-semibold text-navy">{t('viewPackages')}<span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mist text-gold-dark transition-colors group-hover:bg-gold group-hover:text-navy"><ArrowIcon className="h-5 w-5" /></span></span>
              </Link>
              <button type="button" data-save-place={place.slug} data-name={place.name} aria-pressed="false" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow aria-pressed:bg-gold aria-pressed:[&_svg]:fill-current"><BookmarkIcon className="h-5 w-5" /><span className="sr-only">{t('save')}: {place.name}</span></button>
            </li>
          ))}
        </ul>
        <div data-dots={t('hm_page')} className="dots flex justify-center" />
        <div data-saved-bar hidden role="status" className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 rounded-2xl bg-mist px-5 py-4 [&[hidden]]:hidden">
          <span>{t('hm_saved')}: <strong data-saved-names className="text-navy" /></span>
          <a href={askPath(locale, { category: 'holiday' })} data-base={askPath(locale, { category: 'holiday' }) + '&to='} className="btn-navy">{t('hm_askSaved')}</a>
        </div>
      </div>
    </section>
  );
}

/** Four holiday plans side by side with what they include. */
export function PlanCards({ locale, over, title, tag, items, className = '' }: Row & { over: string; title: string; tag?: string; items: Plan[]; className?: string }) {
  const t = ui(locale);
  return (
    <section className={className}>
      <div className="wrap">
        <Head over={over} title={title} />
        <ul className={`mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${swipe}`} data-plans data-rail>
          {items.map(({ plan, place }) => (
            <li key={plan.id} className="card zoom flex flex-col overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <Photo image={{ ...place.image!, alt: '' }} sizes="(min-width:1024px) 19rem, (min-width:640px) 50vw, 100vw" />
                <span className="absolute left-3 top-3"><Badge>{label(locale, 'k_', words(place.shared.kinds)[0])}</Badge></span>
                <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-navy">{length(locale, plan)}</span>
                <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-navy-deep/85 px-3 py-1 text-sm font-semibold text-white"><PinIcon className="h-4 w-4" />{tag ?? place.name}</span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[1.3rem]">{plan.name}</h3>
                <p className="mb-4 mt-1 leading-snug">{place.summary}</p>
                <ul className="mt-auto flex justify-between gap-1 divide-x divide-line text-center text-[0.82rem] leading-tight">
                  {words(plan.shared.features).slice(0, 4).map((f) => { const I = featureIcons[f] ?? CheckIcon; return <li key={f} className="min-w-0 grow pl-1"><span className="mx-auto mb-1.5 grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-mist text-gold-dark"><I className="h-5 w-5" /></span>{label(locale, 'i_', f)}</li>; })}
                </ul>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Link href={planPath(locale, { plan, place })} className="btn-line px-2 text-navy">{t('details')}<span className="sr-only">: {plan.name}</span></Link>
                  <Link href={askPath(locale, { category: 'holiday', to: place.name, message: plan.name })} className="btn-navy px-2 text-center leading-tight">{t('enquireNow')}<span className="sr-only">: {plan.name}</span></Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** One island in a large dark panel, with a first plan and a row of others. */
export function BaliPanel({ locale, block, feature, main, others }: Row & { block: Entry; feature: Entry; main: Plan; others: Plan[] }) {
  const t = ui(locale), [first, second] = halves(block.name), { plan, place } = main;
  return (
    <section className="py-6 md:py-10">
      <div className="mx-auto w-full max-w-[86rem] sm:px-5">
        <div className="relative isolate overflow-hidden bg-[#0a1d38] text-white sm:rounded-[1.75rem]" data-panel="bali" data-slider>
          {block.image && <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] lg:left-[22%] lg:h-[31rem]"><Photo image={{ ...block.image, alt: '' }} sizes="(min-width:1024px) 68rem, 100vw" className="object-[50%_30%]" /></div>}
          <div className="absolute inset-x-0 top-0 -z-10 h-[34.100rem] bg-[linear-gradient(0deg,#0a1d38,transparent_45%),linear-gradient(90deg,rgb(10_29_56/0.93),rgb(10_29_56/0.5))] lg:h-[31.100rem] lg:bg-[linear-gradient(0deg,#0a1d38,transparent_45%),linear-gradient(90deg,#0a1d38_22%,rgb(10_29_56/0.82)_40%,transparent_72%)]" />
          <div className="px-5 pb-6 pt-9 sm:px-10 lg:px-12 lg:pt-12">
            <h2 className="text-white">{first}{second && <span className="block font-script text-[1.18em] leading-tight text-[#f0cf8a]">{second}</span>}</h2>
            <p className="mt-3 max-w-[27rem] text-lg">{block.body}</p>
            <div className="mt-12 grid items-end lg:mt-16 lg:grid-cols-[1.08fr_1fr]">
              <div className="frame relative h-72 border border-gold/60 sm:h-80 lg:h-[21rem]">
                {feature.image && <Photo image={feature.image} sizes="(min-width:1024px) 42rem, 100vw" className="object-[50%_62%]" />}
                <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-gold/60 bg-[#0a1d38]/90 px-4 py-1.5 font-semibold"><PinIcon className="h-4 w-4 text-gold" />{plan.list('highlights')[0]}, {place.name}</span>
                <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full border border-gold/60 bg-[#0a1d38]/90 px-4 py-1.5 font-semibold text-[#f0cf8a] max-lg:hidden"><HeartIcon className="h-4 w-4" />{t('hm_byHand')}</span>
              </div>
              <div className="relative rounded-2xl bg-[#faf5e9] p-6 text-ink shadow-2xl max-lg:-mt-8 max-lg:mx-3 sm:p-8 lg:-ml-10 lg:mb-[-0.75rem]">
                <p className="flex items-center justify-between gap-3 font-semibold text-gold-dark"><span>{t('hm_forTwo')}</span><span className="rounded-full bg-[#efe3c6] px-3 py-0.5 text-navy">{length(locale, plan)}</span></p>
                <h3 className="mt-3 font-display text-[1.8rem] font-normal leading-tight">{feature.name}</h3>
                <p className="mt-2">{feature.body}</p>
                <ol className="my-5 grid grid-cols-3 gap-3 border-y border-[#e0d5bb] py-4 leading-snug">{plan.list('highlights').slice(0, 3).map((x, i) => <li key={x}><span className="block font-semibold text-gold-dark">0{i + 1}</span><strong className="text-navy">{x}</strong></li>)}</ol>
                <div className="flex flex-wrap items-center justify-between gap-4"><Link href={planPath(locale, main)} className="link">{t('details')}<span className="sr-only">: {feature.name}</span></Link><Link href={askPath(locale, { category: 'holiday', to: place.name, message: plan.name })} className="btn bg-navy text-white hover:bg-blue">{t('hm_planTrip')}<ArrowIcon className="h-5 w-5" /></Link></div>
              </div>
            </div>
            <div className="mt-9 grid items-center gap-5 border-t border-gold/40 pt-6 lg:grid-cols-[11rem_minmax(0,1fr)]">
              <div className="flex items-center justify-between gap-4 lg:block"><p className="font-semibold leading-snug text-[#f0cf8a] lg:mb-3">{t('hm_moreBali')}<span className="block text-white">01 – 0{others.length}</span></p><Moves locale={locale} className="border border-gold/60 hover:bg-gold hover:text-navy" /></div>
              <ul data-track className="flex snap-x gap-3 overflow-x-auto p-1 [scrollbar-width:none]">
                {others.map((x, i) => (
                  <li key={x.plan.id} className="w-[17rem] shrink-0 snap-start">
                    <Link href={planPath(locale, x)} className="zoom group flex h-full items-center gap-3 rounded-xl border border-gold/50 p-2.5 transition-colors hover:border-[#f0cf8a] hover:bg-white/5">
                      <span className="h-[5.500rem] w-[5.500rem] shrink-0 overflow-hidden rounded-lg">{x.plan.image && <Photo image={{ ...x.plan.image, alt: '' }} sizes="6rem" />}</span>
                      <span className="min-w-0 flex-1 leading-snug"><span className="block text-sm font-semibold text-[#f0cf8a]">0{i + 1}</span><strong className="block font-display text-[1.1rem] font-normal">{x.plan.name}</strong><span className="text-[0.95rem] text-white/85">{length(locale, x.plan)}</span></span>
                      <ArrowIcon className="h-5 w-5 shrink-0 -rotate-45 text-gold" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A short welcome between the two large panels. */
export function WelcomeBand({ locale, block }: Row & { block: Entry }) {
  const [first] = block.body.split(/\n{2,}/);
  return (
    <section className="mt-6 bg-[linear-gradient(110deg,#0b1f3b,#17457f)] py-12 text-center text-white">
      <div className="wrap">
        <h2 className="text-[clamp(1.7rem,2.6vw,2.3rem)] text-white">{block.name}</h2>
        <p className="mx-auto mt-3 max-w-[44rem] text-lg">{first}</p>
        <Link href={localPath(locale, '/about')} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-[#f0cf8a] underline-offset-4 hover:underline">{ui(locale)('aboutGroup')}<ArrowIcon className="h-5 w-5" /></Link>
      </div>
    </section>
  );
}

/** A second country over one large photo, with a plan and links to its places. */
export function ThailandPanel({ locale, block, main, places, photos }: Row & { block: Entry; main: Plan; places: Entry[]; photos: Entry[] }) {
  const t = ui(locale), [first, second] = halves(block.name);
  const points: [Icon, UiKey, UiKey][] = [[TempleIcon, 'hm_heritage', 'hm_heritageText'], [PalmIcon, 'hm_islands', 'hm_islandsText'], [MountainIcon, 'hm_hills', 'hm_hillsText'], [LeafIcon, 'hm_rest', 'hm_restText']];
  const promises: [Icon, UiKey, UiKey][] = [[TeamIcon, 'planned', 'plannedText'], [CalendarIcon, 'hm_dates', 'hm_datesText'], [PhoneIcon, 'why1', 'hm_helpText']];
  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto w-full max-w-[86rem] sm:px-5">
        <div className="relative isolate overflow-hidden bg-navy-deep text-white sm:rounded-[1.75rem]" data-panel="thailand">
          {block.image && <div className="absolute inset-0 -z-10"><Photo image={{ ...block.image, alt: '' }} sizes="(min-width:86rem) 84rem, 100vw" className="object-[70%_50%]" /></div>}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(9_24_47/0.94),rgb(9_24_47/0.2)_38%,transparent),linear-gradient(90deg,rgb(9_24_47/0.94),rgb(9_24_47/0.78)_38%,transparent_70%)] max-lg:bg-[#09182f]/80" />
          <div className="px-5 pb-6 pt-10 sm:px-10 lg:px-14 lg:pt-14">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_9.500rem]">
              <div className="max-w-[43rem]">
                <p className="flex items-center gap-4 text-lg"><span className="h-px w-10 bg-gold" />{t('hm_thaiOver')}<span className="h-px w-10 bg-gold max-sm:hidden" /></p>
                <h2 className="mt-3 text-[clamp(3rem,6.500vw,5rem)] text-white">{first}{second && <span className="-mt-1 block font-script text-[0.62em] text-[#f0cf8a] sm:pl-8">{second}</span>}</h2>
                <p className="mt-4 max-w-[27rem] text-xl">{block.body}</p>
                <ul className="mt-7 grid grid-cols-2 gap-5 text-center sm:grid-cols-4">{points.map(([I, k, d]) => <li key={k} className="leading-snug"><span className="mx-auto mb-2 grid h-14 w-14 place-items-center rounded-full border border-gold text-[#f0cf8a]"><I className="h-7 w-7" /></span><strong className="block">{t(k)}</strong><span className="text-[0.95rem]">{t(d)}</span></li>)}</ul>
                <div className="mt-8 grid items-center gap-6 rounded-2xl border border-gold/60 bg-[#09182f]/80 p-5 sm:grid-cols-[auto_1fr] sm:p-6 md:grid-cols-[auto_1fr_auto]">
                  <p className="leading-snug sm:border-r sm:border-gold/50 sm:pr-6"><span className="block font-semibold text-[#f0cf8a]">{t('hm_sample')}</span><strong className="my-1 block font-display text-3xl font-normal">{length(locale, main.plan)}</strong><span className="block max-w-[9rem]">{main.plan.name}</span></p>
                  <ul className="space-y-2.5">{promises.map(([I, k, d]) => <li key={k} className="flex gap-3 leading-snug"><I className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><span><strong className="block">{t(k)}</strong><span className="text-[0.95rem]">{t(d)}</span></span></li>)}</ul>
                  <div className="grid gap-2 text-center sm:max-md:col-span-2"><Link href={askPath(locale, { category: 'holiday', to: first, message: main.plan.name })} className="btn-gold px-4 text-center leading-tight">{t('hm_planEscape')}</Link><Link href={planPath(locale, main)} className="flex min-h-11 items-center justify-center gap-2 font-semibold text-[#f0cf8a] underline underline-offset-4">{t('viewPackages')}</Link></div>
                </div>
              </div>
              <ul className="hidden flex-col justify-center gap-4 lg:flex">{photos.map((p) => <li key={p.id} className="zoom h-36 overflow-hidden rounded-2xl border-2 border-white/80 shadow-xl"><Photo image={p.image!} sizes="10rem" /></li>)}</ul>
            </div>
            <div className="mt-9 grid items-center gap-4 lg:grid-cols-[11rem_minmax(0,1fr)]" data-slider>
              <div className="flex items-center justify-between gap-4 lg:block"><p className="font-semibold leading-snug text-[#f0cf8a] lg:mb-3">{t('hm_top')}</p><div className="lg:hidden"><Moves locale={locale} className="border border-gold/60 hover:bg-gold hover:text-navy" /></div></div>
              <ul data-track className="flex snap-x gap-3 overflow-x-auto p-1 [scrollbar-width:none]">
                {places.map((d) => <li key={d.id} className="w-[13rem] shrink-0 snap-start lg:w-auto lg:min-w-0 lg:flex-1"><Link href={placePath(locale, d.slug)} className="zoom relative isolate flex h-32 flex-col justify-end overflow-hidden rounded-xl border border-gold/60 text-center hover:border-[#f0cf8a]"><span className="absolute inset-0 -z-10"><Photo image={{ ...d.image!, alt: '' }} sizes="14rem" /></span><span className="bg-[linear-gradient(0deg,rgb(9_24_47/0.95),rgb(9_24_47/0.6)_60%,transparent)] px-2 pb-2 pt-8 leading-tight"><strong className="block text-lg">{d.name}</strong><span className="text-[0.9rem]">{d.summary}</span></span></Link></li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four plain facts in one light strip. */
export function Assurances({ locale }: Row) {
  const t = ui(locale);
  return (
    <section className="border-y border-[#ead9ac] bg-[#fdf6e2] py-5">
      <ul className="wrap grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#e0c988]">
        {([[ClockIcon, 'why1', 'why1t'], [PinIcon, 'why4', 'why4t'], [GlobeIcon, 'why5', 'why5t'], [ShieldIcon, 'why3', 'why3t']] as [Icon, UiKey, UiKey][]).map(([I, k, d]) => <li key={k} className="flex items-center gap-4 leading-snug lg:pl-6 lg:first:pl-0"><I className="h-9 w-9 shrink-0 text-gold-dark" /><span><strong className="block text-navy">{t(k)}</strong>{t(d)}</span></li>)}
      </ul>
    </section>
  );
}

/** What help looks like when a trip goes wrong. The chats are examples and are labelled so. */
export function TripHelp({ locale, phone, whatsapp }: Row & { phone: string; whatsapp: string }) {
  const t = ui(locale);
  const cases = [1, 2, 3, 4];
  const rows: [Icon, UiKey, UiKey][] = [[TeamIcon, 'hm_people', 'hm_peopleText'], [ClockIcon, 'why1', 'hm_allDay'], [WhatsAppIcon, 'whatsappEvery', 'hm_bothText'], [ShieldIcon, 'hm_after', 'hm_afterText']];
  const tail = 'max-w-[85%] rounded-2xl px-4 py-2.5 leading-snug';
  return (
    <section className="band bg-[#fdf9f1]" data-help>
      <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.15fr] lg:gap-y-6">
        <div className="reveal mx-auto w-full max-w-[20rem] self-center max-lg:order-2 lg:row-span-2 rounded-[2.750rem] border-[0.700rem] border-[#0d1420] bg-white shadow-[0_30px_70px_rgb(11_31_59/0.28)]">
          <div className="mx-auto h-6 w-32 rounded-b-2xl bg-[#0d1420]" />
          <div className="flex items-center gap-3 border-b border-line px-4 py-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-gold"><GlobeIcon /></span><span className="leading-tight"><strong className="block text-navy">Rathod Brothers</strong><span className="text-[0.95rem]">{t('hm_travelHelp')}</span></span></div>
          <div className="flex min-h-[23rem] flex-col px-4 pb-6 pt-4">
            <p className="mx-auto mb-4 rounded-full bg-mist px-4 py-1 text-[0.9rem]">{t('hm_exampleChat')}</p>
            {cases.map((n) => (
              <div key={n} data-chat={n} hidden={n !== 1} className="chat flex flex-col gap-3 [&[hidden]]:hidden">
                <p className={`${tail} self-end rounded-br-md bg-[#1b7f4b] text-white`}>{t(`hm_s${n}a` as UiKey)}</p>
                <p className={`${tail} self-start rounded-bl-md bg-[#eef0f3]`}><strong className="block text-[0.9rem] text-gold-dark">Rathod Brothers</strong>{t(`hm_s${n}b` as UiKey)}</p>
                <p className={`${tail} self-end rounded-br-md bg-[#1b7f4b] text-white`}>{t(`hm_s${n}c` as UiKey)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="self-end max-lg:order-1">
          <h2>{t('hm_wrong')} <span className="block text-gold-dark">{t('hm_right')}</span></h2>
          <p className="mt-3 text-lg">{t('hm_wrongText')}</p>
          <div className="mt-5 flex flex-wrap gap-2">{cases.map((n) => <button key={n} type="button" data-case={n} aria-pressed={n === 1} className="min-h-11 rounded-full border border-line bg-white px-5 font-semibold text-navy transition-colors hover:border-gold aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white">{t(`hm_s${n}` as UiKey)}</button>)}</div>
        </div>
        <div className="order-3">
          <ul className="grid gap-3">{rows.map(([I, k, d]) => <li key={k} className="reveal flex items-center gap-4 rounded-2xl border border-line bg-white p-4 leading-snug"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-mist text-gold-dark"><I /></span><span><strong className="block text-lg text-navy">{t(k)}</strong>{t(d)}</span></li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-3"><a className="btn bg-[#1b7f4b] text-white hover:bg-[#146239]" href={waLink(whatsapp, t('whatsappHello'))}><WhatsAppIcon />{t('whatsappEnquiry')}</a><a className="btn-line bg-white text-navy" href={`tel:+${digits(phone)}`}><PhoneIcon />{phone}</a></div>
        </div>
      </div>
    </section>
  );
}

const visas: [string, string][] = [['ae', 'AE'], ['sg', 'SG'], ['th', 'TH'], ['id', 'ID'], ['eu', ''], ['gb', 'GB'], ['us', 'US'], ['mv', 'MV'], ['vn', 'VN'], ['au', 'AU']];

/** Flights, passports and visas, then a card for each of the most asked countries. */
export function VisaSupport({ locale }: Row) {
  const t = ui(locale), desk = localPath(locale, '/businesses');
  const cards: [Icon, string, UiKey, UiKey, UiKey, UiKey, string][] = [
    [PlaneIcon, 'flights', 'hm_flightTag', 'desk_flights', 'hm_flightText', 'hm_flightGo', 'border-[#c5d7ee] bg-[linear-gradient(135deg,#eaf2fc,#fff)]'],
    [PassportIcon, 'passports', 'hm_passTag', 'desk_passports', 'hm_passText', 'hm_passGo', 'border-[#e8d9b4] bg-[linear-gradient(135deg,#fbf3df,#fff)]'],
    [VisaIcon, 'visas', 'hm_visaTag', 'desk_visas', 'hm_visaText', 'hm_visaGo', 'border-[#c4e0cf] bg-[linear-gradient(135deg,#eaf6ee,#fff)]'],
  ];
  return (
    <section className="band bg-[#f5f6f8]" data-visa>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="max-w-[36rem]">{t('hm_support')}</h2><Link href={localPath(locale, '/travel')} className="flex min-h-11 items-center gap-2 font-semibold text-navy hover:text-blue">{t('hm_allServices')}<ArrowIcon className="h-5 w-5" /></Link></div>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {cards.map(([I, id, tag, title, text, go, tint]) => (
            <li key={id} className="reveal"><Link href={`${desk}#desk-${id}`} className={`group flex h-full flex-col rounded-2xl border p-6 shadow-sm transition-shadow hover:shadow-xl ${tint}`}>
              <span className="flex items-center justify-between"><span className="rounded-full bg-white px-3 py-1 text-[0.95rem] font-semibold text-navy shadow-sm">{t(tag)}</span><I className="h-9 w-9 text-gold-dark" /></span>
              <strong className="mt-5 block font-display text-[1.6rem] font-normal text-navy">{t(title)}</strong><span className="mb-5 mt-1 block">{t(text)}</span>
              <span className="mt-auto flex items-center gap-2 font-semibold text-blue">{t(go)}<ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1.5" /></span>
            </Link></li>
          ))}
        </ul>
        <div className="mb-6 mt-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-2"><h3 className="font-display text-[1.7rem] font-normal">{t('hm_visas')}</h3><p>{t('hm_visasText')}</p></div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {visas.map(([flag, code]) => { const name = code ? region(locale, code) : t('schengen'); return (
            <li key={flag}><Link href={`${localPath(locale, '/enquiry/visa')}?${new URLSearchParams({ visaType: 'tourist', country: name })}`} className="flex h-full flex-col items-center rounded-2xl border border-line bg-white px-3 py-6 text-center leading-snug transition-[border-color,box-shadow] hover:border-gold hover:shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/flags/${flag}.svg`} alt="" width={56} height={42} loading="lazy" className="h-[2.600rem] w-14 rounded-md border border-line object-cover" />
              <strong className="mt-3 block text-lg leading-tight text-navy">{name}</strong><span className="mb-3 mt-1">{t('hm_visaKind')}</span><span className="mt-auto rounded-full bg-[#eaf6ee] px-3 py-1 text-[0.95rem] font-semibold text-[#146239]">{t('hm_askRule')}</span>
            </Link></li>
          ); })}
        </ul>
      </div>
    </section>
  );
}

/** The last call: a request form for trips that are not listed. */
export function QuoteSection({ locale }: Row) {
  const t = ui(locale);
  return (
    <section id="quote" className="band bg-[linear-gradient(115deg,#faf3e0,#fff_45%,#e4eefa)]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <h2>{t('customTitle')}</h2><p className="mt-4 text-lg">{t('customText')}</p>
          <ul className="mt-7 space-y-4">{(['planned', 'written', 'yourYes', 'whatsappEvery', 'custom3'] as const).map((k) => <li key={k} className="flex items-center gap-4 text-lg font-semibold text-navy"><CheckIcon className="h-7 w-7 shrink-0 rounded-full bg-gold p-1.5 text-navy-deep" />{t(k)}</li>)}</ul>
        </div>
        <div className="card p-5 sm:p-8"><h3 className="mb-5 text-2xl">{t('getQuote')}</h3><EnquiryForm locale={locale} form="travel" preset={{ category: 'holiday' }} /></div>
      </div>
    </section>
  );
}
