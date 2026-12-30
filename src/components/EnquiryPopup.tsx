'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { parsePath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { EnquiryForm } from './EnquiryForm';
import { CloseIcon } from './icons';

/** Milliseconds between landing on the website and the form. */
const WAIT = 3000;
const KEY = 'rb-popup';
const seen = () => { try { return sessionStorage.getItem(KEY) !== null; } catch { return false; } };
/** Something the visitor is in the middle of: typing, or the menu or a photo already open. */
const busy = () => document.hidden || document.querySelector('dialog[open]') !== null || (document.activeElement?.matches('input, select, textarea') ?? false);

/** A short enquiry form that opens by itself once per visit. It stays away from pages that are an enquiry form themselves. */
export function EnquiryPopup({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const { path } = parsePath(usePathname());
  const [open, setOpen] = useState(false);
  const landed = useRef(0);
  const title = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLDialogElement>(null);
  const away = path.startsWith('/enquiry') || path === '/contact';

  useEffect(() => {
    landed.current ||= Date.now();
    if (away || seen()) return;
    let timer = 0;
    const show = () => {
      if (busy()) return void (timer = window.setTimeout(show, 1000));
      try { sessionStorage.setItem(KEY, 'seen'); } catch { /* private mode */ }
      setOpen(true);
    };
    timer = window.setTimeout(show, Math.max(0, landed.current + WAIT - Date.now()));
    return () => clearTimeout(timer);
  }, [away]);
  useEffect(() => { if (!open || box.current?.open) return; box.current?.showModal(); title.current?.focus(); }, [open]);
  useEffect(() => box.current?.close(), [path]);

  if (!open) return null;
  return (
    <dialog ref={box} data-popup aria-labelledby="popup-title" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === box.current) box.current.close(); }}
      className="m-auto max-h-[94dvh]! w-[calc(100%-1.5rem)] max-w-[54rem]! overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 text-ink shadow-[0_30px_90px_rgb(3_14_50/0.55)] backdrop:bg-[#0b1f3b]/70">
      <div className="grid md:grid-cols-[19rem_1fr]">
        <div className="relative hidden overflow-hidden bg-navy md:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero/swiss.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-[62%_50%]" />
          <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,#0a2368_45%,transparent)] px-6 pb-7 pt-28 text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-192.webp" alt="" width={192} height={192} className="mb-3 h-16 w-16" />
            <p className="font-display text-[1.7rem] leading-tight">{t('brand')}</p>
            <p className="mt-1 font-semibold text-[#ffd84a]">{t('hr_company')}</p>
          </div>
        </div>
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <h2 ref={title} tabIndex={-1} id="popup-title" className="text-[1.6rem] outline-none sm:text-[1.75rem] leading-tight">{t('pop_title')}</h2>
            <button type="button" onClick={() => box.current?.close()} aria-label={t('close')} className="-mr-2 -mt-1.5 grid h-12 w-12 shrink-0 place-items-center rounded-full text-navy hover:bg-mist"><CloseIcon className="h-6 w-6" /></button>
          </div>
          <p className="mb-3 mt-1 leading-snug">{t('pop_text')}</p>
          <EnquiryForm locale={locale} form="quick" compact />
        </div>
      </div>
    </dialog>
  );
}
