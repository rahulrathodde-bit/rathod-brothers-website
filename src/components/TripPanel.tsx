'use client';

import { useEffect, useRef, useState } from 'react';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { todayInIndia } from '@/lib/forms';
import { CarIcon, HotelIcon, PalmIcon, PlaneIcon, SwapIcon } from './icons';

type Tab = { value: string; label: UiKey; Icon: typeof PlaneIcon; from?: UiKey; to: UiKey; start: UiKey; end: UiKey };
const tabs: Tab[] = [
  { value: 'air', label: 'tab_air', Icon: PlaneIcon, from: 'p_from', to: 'p_to', start: 'p_depart', end: 'p_return' },
  { value: 'holiday', label: 'tab_holiday', Icon: PalmIcon, from: 'p_from', to: 'p_to', start: 'p_depart', end: 'p_return' },
  { value: 'hotel', label: 'tab_hotel', Icon: HotelIcon, to: 'p_city', start: 'p_checkin', end: 'p_checkout' },
  { value: 'car', label: 'tab_car', Icon: CarIcon, from: 'p_pickup', to: 'p_to', start: 'p_depart', end: 'p_return' },
];

/** Collects the outline of a trip and opens the travel enquiry form with it filled in. It does not search or book. */
export function TripPanel({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const [tab, setTab] = useState(tabs[0]);
  const [today, setToday] = useState('');
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => setToday(todayInIndia()), []);

  function swap() {
    const from = form.current?.elements.namedItem('from') as HTMLInputElement;
    const to = form.current?.elements.namedItem('to') as HTMLInputElement;
    [from.value, to.value] = [to.value, from.value];
  }
  const box = 'relative flex flex-col justify-center rounded-lg bg-white px-3.5 py-2 text-ink focus-within:outline-3 focus-within:outline-gold';
  const label = 'text-[0.9rem] text-ink/80';
  const input = 'h-7 w-full min-w-0 bg-transparent text-base font-semibold text-navy outline-none placeholder:font-normal placeholder:text-ink/70';

  return (
    <form ref={form} action={localPath(locale, '/enquiry/travel')} aria-label={t('tripPanel')} data-trip>
      <fieldset className="flex flex-wrap gap-1">
        <legend className="sr-only">{t('f_category')}</legend>
        {tabs.map((x) => (
          <label key={x.value} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-2 font-semibold text-white transition-colors hover:bg-white/15 has-checked:bg-white has-checked:text-navy has-focus-visible:outline-3 has-focus-visible:outline-gold sm:flex-none sm:px-6 max-sm:flex-col max-sm:gap-0.5 max-sm:py-1.5 max-sm:text-[0.95rem]">
            <input type="radio" name="category" value={x.value} defaultChecked={x === tabs[0]} onChange={() => setTab(x)} className="sr-only" />
            <x.Icon className="h-5 w-5" />{t(x.label)}
          </label>
        ))}
      </fieldset>
      <div className={`mt-3 grid grid-cols-2 gap-2 ${tab.from ? 'lg:grid-cols-[1.25fr_1.15fr_1fr_1fr_0.75fr_auto]' : 'lg:grid-cols-[2fr_1fr_1fr_0.75fr_auto]'}`}>
        {tab.from && (
          <div className={`${box} max-lg:col-span-2 pr-14`}>
            <label htmlFor="trip-from" className={label}>{t(tab.from)}</label>
            <input id="trip-from" name="from" type="text" maxLength={160} placeholder={t('p_cityHint')} className={input} />
            <button type="button" onClick={swap} aria-label={t('p_swap')} className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg bg-mist text-navy hover:bg-line max-lg:rotate-90"><SwapIcon /></button>
          </div>
        )}
        <div className={`${box} max-lg:col-span-2`}>
          <label htmlFor="trip-to" className={label}>{t(tab.to)}</label>
          <input id="trip-to" name="to" type="text" maxLength={160} placeholder={t('p_anywhere')} className={input} />
        </div>
        <div className={box}>
          <label htmlFor="trip-depart" className={label}>{t(tab.start)}</label>
          <input id="trip-depart" name="depart" type="date" min={today || undefined} className={input} />
        </div>
        <div className={box}>
          <label htmlFor="trip-return" className={label}>{t(tab.end)}</label>
          <input id="trip-return" name="return" type="date" min={today || undefined} className={input} />
        </div>
        <div className={box}>
          <label htmlFor="trip-travellers" className={label}>{t('p_travellers')}</label>
          <input id="trip-travellers" name="travellers" type="number" min={1} max={500} defaultValue={1} inputMode="numeric" className={input} />
        </div>
        <button className="btn-gold min-h-16 rounded-lg px-7 text-lg">{t('p_send')}</button>
      </div>
    </form>
  );
}
