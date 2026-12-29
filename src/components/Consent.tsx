'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { ui } from '@/i18n/ui';
import type { Locale } from '@/i18n/routes';

const KEY = 'rb-analytics';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

/** Analytics loads only after the visitor allows it. Without a measurement ID nothing is shown or loaded. */
export function Consent({ locale, gaId }: { locale: Locale; gaId: string }) {
  const t = ui(locale);
  const [choice, setChoice] = useState<string | null>('unknown');
  useEffect(() => {
    setChoice(read());
    const again = () => setChoice(null);
    addEventListener('rb-cookies', again);
    return () => removeEventListener('rb-cookies', again);
  }, []);
  const choose = (v: 'yes' | 'no') => {
    const before = read();
    try { localStorage.setItem(KEY, v); } catch { /* private mode: ask again next time */ }
    setChoice(v);
    if (before === 'yes' && v === 'no') location.reload();
  };
  if (choice === 'yes') {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
        <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}</Script>
      </>
    );
  }
  if (choice !== null) return null;
  return (
    <section aria-label={t('cookieChoice')} className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-gold bg-white p-5 shadow-[0_-10px_30px_rgb(11_31_59/0.2)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 md:flex-row md:items-center">
        <p className="flex-1">{t('cookieText')}</p>
        <div className="flex gap-3"><button type="button" className="btn-line" onClick={() => choose('no')}>{t('decline')}</button><button type="button" className="btn-navy" onClick={() => choose('yes')}>{t('allow')}</button></div>
      </div>
    </section>
  );
}

export function CookieLink({ label, className }: { label: string; className: string }) {
  return <button type="button" className={className} onClick={() => dispatchEvent(new Event('rb-cookies'))}>{label}</button>;
}
