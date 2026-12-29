import Link from 'next/link';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { getEntries } from '@/lib/content';
import { askPath } from './holidays';
import { ArrowIcon, ChevronIcon } from './icons';
import { Photo } from './ui';

/** Places that are pleasant in each part of the year, by the slug of the destination. */
const seasons: [UiKey, string[]][] = [
  ['season1', ['jaipur', 'kerala', 'goa', 'dubai', 'bangkok']],
  ['season2', ['shimla', 'switzerland', 'paris', 'santorini', 'tokyo']],
  ['season3', ['ladakh', 'bali', 'london', 'istanbul', 'rome']],
];

/** Places of the six holiday photos in the wide layout: one large, three wide, two square. */
const bento = ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2'];

/** Kinds of holiday, good months and common questions, for people who are still choosing. */
export async function TravelGuide({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const [destinations, faqs] = await Promise.all([getEntries('destination', locale), getEntries('faq', locale)]);
  const themes = destinations.filter((d) => d.shared.group === 'theme' && d.image);
  const backdrop = destinations.find((d) => d.slug === 'santorini')?.image;
  return (
    <>
      {themes.length > 0 && (
        <section className="band">
          <div className="wrap">
            <h2 className="max-w-[34rem]">{t('themes')}</h2>
            <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:auto-rows-[17rem] lg:grid-cols-4" data-themes>
              {themes.map((d, i) => (
                <li key={d.id} className={`reveal ${bento[i % 6]}`}>
                  <Link href={localPath(locale, `/enquiry/travel?category=holiday&message=${encodeURIComponent(d.name)}`)} className="zoom frame relative isolate flex h-52 flex-col justify-end text-white sm:h-80 lg:h-full">
                    <span className="absolute inset-0 -z-10"><Photo image={{ ...d.image!, alt: '' }} sizes="(min-width:1024px) 40rem, 50vw" /></span>
                    <span className="bg-[linear-gradient(0deg,rgb(9_24_47/0.92),rgb(9_24_47/0.65)_60%,transparent)] px-4 pb-4 pt-14 leading-snug sm:px-6 sm:pb-5">
                      <strong className="block font-display text-xl font-normal sm:text-[1.75rem]">{d.name}</strong>
                      <span className="max-sm:text-[0.95rem]">{d.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="band relative isolate overflow-hidden bg-navy-deep text-white">
        {backdrop && <div className="absolute inset-0 -z-10 opacity-35"><Photo image={{ ...backdrop, alt: '' }} sizes="100vw" className="drift" /></div>}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b1f3b,rgb(11_31_59/0.55))]" />
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <h2 className="text-white">{t('seasons')}</h2>
            <p className="mt-4 text-lg">{t('seasonsText')}</p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-3 sm:gap-5">
            {seasons.map(([label, slugs]) => (
              <li key={label} className="reveal rounded-2xl border border-gold/50 bg-[#0b1f3b]/80 p-5">
                <h3 className="text-white">{t(label)}</h3>
                <ul className="mt-3">
                  {slugs.map((x) => destinations.find((d) => d.slug === x)).filter((d) => d !== undefined).map((d) => (
                    <li key={d.id} className="border-t border-white/25"><Link href={askPath(locale, { category: 'holiday', to: d.name })} className="group flex min-h-11 items-center justify-between gap-2 transition-[color,padding] duration-300 hover:pl-1.5 hover:text-[#f0cf8a]">{d.name}<ArrowIcon className="h-4 w-4 shrink-0" /></Link></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="band">
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
            <h2>{t('questions')}</h2>
            <div className="border-t border-line" data-faq>
              {faqs.map((f) => (
                <details key={f.id} className="group border-b border-line">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-navy hover:text-blue [&::-webkit-details-marker]:hidden">{f.name}<ChevronIcon className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" /></summary>
                  <p className="max-w-[42rem] pb-6">{f.body}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
