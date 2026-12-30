import Link from 'next/link';
import type { ReactNode } from 'react';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import type { Entry } from '@/lib/content';
import { ClockIcon, PinIcon, SolidBed, SolidBus, SolidCar, SolidCase, SolidPalm, SolidPassport, SolidPlane, StarIcon, TeamIcon } from './icons';
import { CityRail } from './CityRail';
import { TripPanel } from './TripPanel';
import { Photo } from './ui';

/** The seven panels of the arch, left to right: middle of the label in per cent of the scene, then of the arch alone (phones). */
const wonders: { name: UiKey; code: string; place?: string; at: number; arch: number }[] = [
  { name: 'hr_wall', code: 'CN', place: 'china', at: 9.7, arch: 11.6 },
  { name: 'hr_petra', code: 'JO', at: 17.3, arch: 23.9 },
  { name: 'hr_christ', code: 'BR', place: 'brazil', at: 24.1, arch: 34.9 },
  { name: 'hr_machu', code: 'PE', at: 31.3, arch: 46.5 },
  { name: 'hr_taj', code: 'IN', place: 'agra', at: 39.1, arch: 59.1 },
  { name: 'hr_colosseum', code: 'IT', place: 'rome', at: 47.6, arch: 72.8 },
  { name: 'hr_chichen', code: 'MX', at: 57.4, arch: 88.7 },
];
const services: [UiKey, string, typeof PinIcon][] = [
  ['hr_air', '/travel/international-air-ticketing', SolidPlane], ['hr_hotel', '/travel/hotel-resort-reservations', SolidBed], ['hr_train', '/travel/train-reservations', SolidBus],
  ['hr_visa', '/travel/visa-documentation-assistance', SolidPassport], ['hr_tours', '/travel/international-holiday-packages', SolidPalm], ['hr_corporate', '/travel/corporate-travel-management', SolidCase], ['hr_car', '/travel/car-rentals', SolidCar],
];
const facts: [UiKey, typeof PinIcon][] = [['hr_years', StarIcon], ['hr_team', TeamIcon], ['hr_support', ClockIcon], ['hr_offices', PinIcon]];

/** The opening of the home page, after the picture the owner sent on 30 December 2026. The pictures are in /public/hero, the words in src/i18n/hero.ts. */
export function WorldHero({ locale, plan, ideas, enquire }: { locale: Locale; ideas: Entry[]; plan: (d: Entry) => string; enquire: string }) {
  const t = ui(locale);
  const to = (path: string) => localPath(locale, path);
  const country = new Intl.DisplayNames([locale], { type: 'region' });
  const labels = (at: 'at' | 'arch', look: string) => wonders.map((w) => (
    <li key={w.name} className="absolute bottom-0 -translate-x-1/2" style={{ left: `${w[at]}%` }}>
      <Link href={w.place ? to(`/businesses/holidays/${w.place}`) : to(`/enquiry/travel?category=holiday&to=${encodeURIComponent(t(w.name))}`)} className={`block text-center font-bold leading-[1.12] text-white [text-shadow:0_1px_4px_rgb(4_20_60/0.9)] hover:text-[#ffd84a] ${look}`}>
        {t(w.name)}{w.name !== 'hr_wall' && <span className="block text-[0.86em] font-semibold">({country.of(w.code)})</span>}
      </Link>
    </li>
  ));
  // The page has one h1. On phones the same words stand in a second place, marked as a heading there.
  const title = (Tag: 'h1' | 'div') => (
    <Tag {...(Tag === 'div' && { role: 'heading', 'aria-level': 1 })} className="hero-title rise text-center text-[1em] font-sans font-extrabold leading-none text-[#0f1f63]">
      <span className="block font-script text-[0.62em] font-bold">{t('hr_explore')} </span>
      <span className="-mt-[0.1em] block whitespace-nowrap leading-[0.98] text-[#a80f14] [transform:skewX(-7deg)]"><span className="text-[1.36em] leading-[0]">7</span> <span className="uppercase">{t('hr_wonders')} </span></span>
      <span className="-mt-[0.06em] block text-[0.58em] uppercase [transform:skewX(-7deg)]">{t('hr_world')}</span>
    </Tag>
  );
  const swiss = (
    <Link href={to('/businesses/holidays/switzerland')} className="swiss group block -rotate-6 text-center leading-none">
      <strong className="block font-script font-bold leading-none text-[#0f1f63] [text-shadow:0_0_0.12em_white,0_0_0.12em_white,0_0_0.3em_white]">{t('hr_swiss')}</strong>
      <span className="mx-auto mt-[0.3em] block w-fit whitespace-nowrap bg-[#b3151b] px-[0.9em] py-[0.18em] text-[0.4em] font-bold leading-snug text-white [clip-path:polygon(1%_14%,99%_0,97%_52%,100%_88%,3%_100%,0_58%)] group-hover:bg-[#8f0d12]">{t('hr_swissTours')}</span>
    </Link>
  );
  const card = 'group relative isolate flex min-h-[11.5rem] flex-col items-center overflow-hidden rounded-2xl border-2 border-white/90 bg-white bg-cover text-center leading-tight text-[#0b1a55] shadow-[0_10px_30px_rgb(3_14_50/0.4)] transition-transform duration-500 hover:-translate-y-1.5';
  const words = (name: UiKey | null, text: UiKey, look = '') => (
    <span className={`mt-auto block w-full px-3 pb-3.5 ${look}`}>{name && <strong className="block text-[1.4rem] font-extrabold leading-tight">{t(name)}</strong>}<span className="mt-0.5 block text-[1.05rem] font-bold leading-tight">{t(text)}</span></span>
  );
  const image = (src: string, look = '') => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" loading="lazy" className={`absolute inset-0 -z-10 h-full w-full object-cover object-top transition-transform duration-[1.4s] group-hover:scale-105 ${look}`} />
  );
  const divisions: [string, ReactNode][] = [
    ['/travel', <>{image('/hero/card-travel.webp')}{words('travel', 'hr_travelText', 'bg-[linear-gradient(0deg,rgb(255_240_224/0.9)_55%,transparent)] pt-6')}</>],
    // eslint-disable-next-line @next/next/no-img-element
    ['/education', <><img src="/hero/trade-wings.webp" alt="Trade Wings Institute of Management" width={900} height={197} loading="lazy" className="mt-3 w-[82%] max-w-[19rem]" /><span lang="en" className="mt-1.5 whitespace-nowrap bg-[#12388f] px-3 py-0.5 text-[clamp(0.78rem,0.95vw,0.92rem)] font-semibold italic text-white">We take your Career as Seriously as you do</span>{words(null, 'hr_twText', 'mb-auto pt-2')}</>],
    ['/enterprises/amul-distribution-retail', <>{image('/hero/card-amul.webp')}{words('hr_amulName', 'hr_amulText', 'bg-[linear-gradient(0deg,rgb(255_255_255/0.75)_60%,transparent)] pt-3')}</>],
    ['/enterprises/import-export', <>{image('/hero/card-ship.webp')}{words('hr_trade', 'hr_tradeText', 'bg-[linear-gradient(0deg,rgb(232_244_255/0.92)_60%,transparent)] pt-5')}</>],
  ];

  return (
    <>
      <section data-hero className="relative isolate overflow-hidden bg-[#0a2a78]">
        {/* Computers: one wide scene */}
        <div className="@container relative hidden aspect-[1599/314] nav:block">
          <picture>
            <source media="(min-width: 74rem)" srcSet="/hero/wonders-1920.webp 1920w, /hero/wonders.webp 3840w" sizes="100vw" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full" />
          </picture>
          <div className="absolute left-[38.3%] top-[2%] -translate-x-1/2 text-[3.6cqw]">{title('h1')}</div>
          <div className="absolute left-[85.6%] top-[7%] -translate-x-1/2 text-[4.1cqw]">{swiss}</div>
          <svg viewBox="0 0 1600 314" aria-hidden="true" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full"><path d="M0 282Q200 249 500 248H1000Q1350 254 1600 300V315H0Z" fill="#e3f2ff" /><path d="M0 282Q200 249 500 248H1000Q1350 254 1600 300" fill="none" stroke="#fff" strokeWidth="4" /></svg>
          <ul aria-label={t('hr_wondersList')} className="absolute inset-x-0 bottom-[21.5%] top-0 text-[1.02cqw]">{labels('at', 'w-[7.6cqw] py-1')}</ul>
        </div>

        {/* Phones and tablets: headline, the arch as a row to slide, then Switzerland */}
        <div className="bg-[linear-gradient(180deg,#8fd0ff,#e9f6ff_45%,#fff)] nav:hidden">
          <p className="mx-auto flex max-w-[34rem] flex-wrap justify-center gap-x-3 bg-[#ffd21f] px-4 py-1.5 text-center text-[0.98rem] font-bold text-[#0b1a55] sm:rounded-b-xl">
            {(['hr_travel', 'hr_training', 'hr_distribution', 'hr_trade'] as const).map((k) => <span key={k}>{t(k)}</span>)}
          </p>
          <div className="px-4 pb-4 pt-6 text-[clamp(2.7rem,13vw,5.2rem)]">{title('div')}</div>
          <div data-arch tabIndex={0} role="group" aria-label={t('hr_wondersList')} className="overflow-x-auto [scrollbar-width:thin]">
            <div className="relative h-[11rem] w-[69.4rem] sm:h-[13rem] sm:w-[82rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hero/seven.webp" alt="" className="absolute inset-0 h-full w-full" />
              <ul className="absolute inset-x-0 bottom-1.5 top-0 text-base">{labels('arch', 'w-[7.6rem] py-1')}</ul>
            </div>
          </div>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/swiss.webp" alt="" width={1440} height={626} loading="lazy" className="h-[13.5rem] w-full object-cover object-[60%_50%] sm:h-[19rem]" />
            <div className="absolute right-3 top-5 text-[clamp(2.2rem,10vw,3.6rem)] sm:right-10">{swiss}</div>
          </div>
        </div>

        <div className="relative bg-[linear-gradient(180deg,#e3f2ff,#b9defb_70%,#cfe8fc)] px-4 pb-10 pt-4 sm:px-8 nav:pt-px">
          <p className="relative mx-auto flex max-w-[70rem] nav:-mt-[3.1vw] items-center justify-center gap-4 text-center text-[clamp(1.15rem,1.75vw,1.75rem)] font-extrabold italic leading-tight text-[#0f1f63] before:h-[3px] before:max-w-28 before:flex-1 before:bg-[#f5b700] after:h-[3px] after:max-w-28 after:flex-1 after:bg-[#f5b700] max-sm:before:hidden max-sm:after:hidden">{t('hr_partner')}</p>
          <ul data-hero-services className="mx-auto mt-4 grid max-w-[74rem] grid-cols-2 gap-x-2 gap-y-4 rounded-[2rem] bg-white/90 px-3 py-4 shadow-[0_10px_30px_rgb(15_60_130/0.18)] sm:grid-cols-4 lg:grid-cols-7 lg:rounded-full lg:px-8 lg:py-2.5">
            {services.map(([name, path, Icon], i) => (
              <li key={name} className="rise max-lg:last:col-span-2 sm:max-lg:last:col-span-1" style={{ animationDelay: `${i * 70}ms` }}>
                <Link href={to(path)} className="group flex h-full flex-col items-center gap-1 rounded-2xl px-1 text-center font-bold leading-[1.15] text-[#0b1a55] hover:text-[#a80f14]">
                  <span className="grid h-12 w-16 place-items-center rounded-full bg-white shadow-[0_3px_10px_rgb(15_60_130/0.28)] transition-transform duration-500 group-hover:-translate-y-1"><Icon className="h-8 w-8" /></span>
                  {t(name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative bg-[radial-gradient(ellipse_at_50%_0,#123f9c,#0a2368_70%)] px-4 pb-14 sm:px-8 nav:pb-[4.2vw]">
          <svg viewBox="0 0 1600 40" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -top-px h-5 w-full sm:h-9"><path d="M0 0H1600Q800 74 0 0Z" fill="#cfe8fc" /><path d="M0 0Q800 74 1600 0" fill="none" stroke="#fff" strokeWidth="3" /></svg>
          <h2 className="relative mx-auto w-fit -translate-y-3 rounded-2xl bg-[#ffd21f] px-8 py-1.5 text-center font-sans text-[clamp(1.45rem,2vw,1.95rem)] font-extrabold leading-tight text-[#0b1a55] shadow-[0_6px_18px_rgb(3_14_50/0.35)] sm:px-10">{t('hr_ourDivisions')}</h2>
          <ul data-hero-divisions className="mx-auto mt-2 grid max-w-[92rem] gap-4 sm:grid-cols-2 lg:gap-5 nav:grid-cols-4">
            {divisions.map(([path, inside]) => <li key={path} className="grid"><Link href={to(path)} className={card}>{inside}</Link></li>)}
          </ul>
          <svg viewBox="0 0 1600 50" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -bottom-px h-8 w-full"><path d="M0 51V28Q800 -22 1600 28V51Z" fill="#fbf7ef" /></svg>
        </div>

        <div className="bg-[#fbf7ef] px-5 pb-6 pt-1 sm:px-8"><ul data-hero-facts className="mx-auto max-w-[84rem] grid gap-x-8 gap-y-4 sm:grid-cols-2 nav:grid-cols-4">
          {facts.map(([text, Icon]) => <li key={text} className="flex items-center gap-4 text-[1.1rem] font-bold leading-tight text-[#0b1a55]"><Icon className="h-11 w-11 shrink-0" /><span>{t(text)}</span></li>)}
        </ul></div>
      </section>

      <section className="bg-[#fbf7ef] px-3 pb-10 pt-4 text-white sm:px-8">
        <div className="mx-auto max-w-[80rem] rounded-2xl bg-navy-deep p-3 shadow-[0_24px_60px_rgb(11_31_59/0.28)] sm:p-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 px-1"><h2 className="text-[1.7rem] text-white">{t('startJourney')}</h2><p>{enquire}</p></div>
          <TripPanel locale={locale} />
          {ideas.length > 0 && (
            <div className="mt-4"><CityRail title={<h3 className="text-base font-semibold text-white">{t('ideas')}</h3>} previous={t('prevCities')} next={t('nextCities')}>
              {ideas.map((d) => (
                <li key={d.id} className="w-[9.500rem] shrink-0 snap-start lg:w-[calc((100%-3.750rem)/7)]">
                  <Link href={plan(d)} className="zoom relative block h-28 overflow-hidden rounded-lg lg:h-[6.250rem]">
                    <Photo image={{ ...d.image!, alt: '' }} sizes="180px" />
                    <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgb(6_30_80/0.95),rgb(6_30_80/0.7)_60%,transparent)] px-3 pb-2 pt-7 leading-tight">
                      <strong className="block font-semibold">{d.name}</strong>
                      <span className="text-[0.88rem]">{d.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </CityRail></div>
          )}
        </div>
      </section>
    </>
  );
}
