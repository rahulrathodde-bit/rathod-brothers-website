import Link from 'next/link';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import type { Entry } from '@/lib/content';
import { ArrowIcon, PinIcon } from './icons';
import { CityRail } from './CityRail';
import { TripPanel } from './TripPanel';
import { Photo } from './ui';

/** The opening scene: landmarks above the clouds, the headline, and a panel that starts a travel enquiry. The pictures are in /public/hero. */
export function WorldHero({ locale, tagline, title, text, ideas, plan }: { locale: Locale; tagline: string; title: string; text: string; ideas: Entry[]; plan: (d: Entry) => string }) {
  const t = ui(locale);
  return (
    <section data-hero className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#062c80,#0e54be_18rem,#2f86e0_34rem,#9ed4fa_54rem,#e6f3fd_62rem)] text-white lg:flex lg:min-h-[min(max(100svh,52rem),64vw)] lg:flex-col lg:bg-none lg:bg-[#0e54be]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <picture><source media="(min-width: 64rem)" srcSet="/hero/world.webp" /><img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" fetchPriority="high" className="absolute inset-0 -z-10 hidden h-full w-full object-cover object-[50%_60%] lg:block" /></picture>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/hero/plane.webp" alt="" width={842} height={286} className="plane absolute left-[4%] top-40 -z-10 hidden sm:block sm:w-40 lg:left-[5%] lg:top-[19%] lg:w-[13vw]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/hero/plane.webp" alt="" width={842} height={286} className="plane plane-far absolute right-[5%] top-28 -z-10 w-16 -scale-x-100 sm:w-24 lg:right-[4%] lg:top-[21%] lg:w-[7vw]" />

      <div className="px-5 pt-[8.500rem] text-center sm:pt-[9.500rem] nav:pt-[10.250rem]">
        <p className="mx-auto inline-block rounded-full border border-gold/80 bg-[#0b1f3b]/50 px-4 py-1.5 text-[0.95rem] font-medium">{tagline}</p>
        <h1 className="mx-auto mt-4 max-w-[20ch] text-[clamp(2.500rem,4.700vw,4.900rem)] leading-[1.06] text-white [text-shadow:0_2px_24px_rgb(6_30_80/0.45)]">{title}</h1>
        <p className="mx-auto mt-4 max-w-[36rem] text-lg leading-snug">{text}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link className="btn-gold rounded-lg" href={localPath(locale, '/enquiry/travel')}>{t('startJourney')}<ArrowIcon /></Link>
          <a className="btn-line-light rounded-lg bg-[#0b1f3b]/80" href="#destinations"><PinIcon />{t('viewDestinations')}</a>
        </div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <picture><source media="(min-width: 64rem)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" /><img src="/hero/world-phone.webp" alt="" width={1200} height={1040} className="-z-10 mx-auto mt-6 w-full max-w-[46rem] lg:hidden" /></picture>

      <div className="relative px-3 pb-6 max-lg:-mt-[min(38vw,17.500rem)] lg:mt-auto lg:px-8 lg:pb-7 lg:pt-10">
        <div className="mx-auto max-w-[70rem] rounded-2xl border border-gold/70 bg-[#0b1f3b]/85 p-3 shadow-[0_24px_60px_rgb(6_30_80/0.45)] backdrop-blur-md sm:p-5">
          <TripPanel locale={locale} />
          {ideas.length > 0 && (
            <div className="mt-4"><CityRail title={<h2 className="text-base font-semibold text-white">{t('ideas')}</h2>} previous={t('prevCities')} next={t('nextCities')}>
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
      </div>
    </section>
  );
}
