'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { localPath, localeNames, locales, parsePath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { Logo } from './Logo';
import { CheckIcon, ChevronIcon, CloseIcon, GlobeIcon, MenuIcon, PhoneIcon, SearchIcon, WhatsAppIcon } from './icons';

export type NavItem = { label: string; path: string; children?: { label: string; path: string }[] };

export function Header({ locale, nav, whatsapp, phone }: { locale: Locale; nav: NavItem[]; whatsapp: string; phone: string }) {
  const t = ui(locale);
  const { path } = parsePath(usePathname());
  const [open, setOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(null);
    drawer.current?.close();
  }, [path]);
  useEffect(() => {
    const closeLanguages = (except?: Node) => bar.current?.querySelectorAll<HTMLDetailsElement>('[data-languages][open]').forEach((d) => {
      if (except && d.contains(except)) return;
      if (!except && d.contains(document.activeElement)) d.querySelector('summary')?.focus();
      d.open = false;
    });
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(null);
      closeLanguages();
    };
    const out = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(null);
      closeLanguages(e.target as Node);
    };
    addEventListener('keydown', key);
    addEventListener('pointerdown', out);
    return () => {
      removeEventListener('keydown', key);
      removeEventListener('pointerdown', out);
    };
  }, []);

  useEffect(() => {
    const check = () => setScrolled(scrollY > 40);
    check();
    addEventListener('scroll', check, { passive: true });
    return () => removeEventListener('scroll', check);
  }, []);

  const active = (p: string) => (p === '/' ? path === '/' : path === p || path.startsWith(p + '/'));
  const languages = (
    <details data-languages className="group relative">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-lg px-3 font-semibold text-navy hover:bg-mist [&::-webkit-details-marker]:hidden">
        <GlobeIcon className="h-5 w-5" />
        <span className="sr-only">{t('language')}: </span>{localeNames[locale]}
        <ChevronIcon className="h-4 w-4 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute right-0 top-full z-50 w-48 rounded-xl bg-white py-2 shadow-[0_18px_40px_rgb(11_31_59/0.18)] [dialog_&]:left-0 [dialog_&]:right-auto">
        {locales.map((l) => (
          <li key={l}>
            <a href={localPath(l, path)} hrefLang={l} lang={l} aria-current={l === locale ? 'true' : undefined}
              className={`flex min-h-12 items-center justify-between px-4 hover:bg-mist hover:text-navy ${l === locale ? 'font-semibold text-navy' : ''}`}>
              {localeNames[l]}{l === locale && <CheckIcon className="h-4 w-4" />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );

  return (
    <header ref={bar} data-over={path === '/' ? (scrolled ? 'solid' : 'clear') : undefined} className="sticky top-0 z-40 border-b border-line bg-white transition-colors duration-200">
      <a href="#main" className="absolute left-4 top-2 z-50 -translate-y-24 bg-navy px-4 py-3 text-white focus:translate-y-0">{t('skip')}</a>
      <div className="head wrap flex items-center justify-between gap-4 py-3">
        <Link href={localPath(locale, '/')} aria-label={`${t('brand')}, ${t('home')}`}><Logo name={t('brand')} /></Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hidden min-h-12 items-center gap-2 whitespace-nowrap rounded-lg px-3 font-semibold text-navy hover:bg-mist lg:flex"><PhoneIcon />{phone}</a>
          <div className="hidden md:block">{languages}</div>
          <Link href={localPath(locale, '/search')} aria-label={t('search')} className="grid h-12 w-12 place-items-center rounded-lg text-navy hover:bg-mist"><SearchIcon /></Link>
          <a href={whatsapp} className="btn-gold hidden whitespace-nowrap lg:inline-flex"><WhatsAppIcon />{t('whatsappEnquiry')}</a>
          <button type="button" onClick={() => drawer.current?.showModal()} className="grid h-12 w-12 place-items-center text-navy nav:hidden" aria-label={t('menu')}><MenuIcon className="h-7 w-7" /></button>
        </div>
      </div>

      <nav aria-label={t('mainNav')} className="hidden border-t border-line nav:block">
        <ul className="wrap flex justify-between">
          {nav.map((n, i) => (
            <li key={n.path} className="relative flex items-center" onMouseEnter={() => setOpen(n.children ? n.path : null)} onMouseLeave={() => setOpen(null)}>
              <Link href={localPath(locale, n.path)} aria-current={active(n.path) ? 'page' : undefined}
                className={`whitespace-nowrap border-b-[3px] py-3 text-[0.98rem] font-medium transition-colors ${active(n.path) ? 'border-gold text-navy' : 'border-transparent text-ink hover:text-navy'}`}>
                {n.label}
              </Link>
              {n.children && (
                <button type="button" aria-expanded={open === n.path} aria-label={`${t('submenu')} ${n.label}`} onClick={() => setOpen(open === n.path ? null : n.path)} className="grid h-10 w-6 place-items-center text-navy">
                  <ChevronIcon className={`h-4 w-4 transition-transform ${open === n.path ? 'rotate-180' : ''}`} />
                </button>
              )}
              {n.children && open === n.path && (
                <ul className={`absolute top-full z-50 rounded-xl bg-white py-3 shadow-[0_18px_40px_rgb(11_31_59/0.18)] ${n.children.length > 8 ? 'w-[38rem] columns-2 gap-0' : 'w-80'} ${i > 5 ? 'right-0' : '-left-5'}`}>
                  {n.children.map((c) => (
                    <li key={c.path} className="break-inside-avoid">
                      <Link href={localPath(locale, c.path)} onClick={() => setOpen(null)} className="block px-5 py-2.5 leading-snug hover:bg-mist hover:text-navy">{c.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <dialog ref={drawer} aria-label={t('menu')} className="m-0 ml-auto h-dvh w-full max-w-md overflow-y-auto bg-white text-ink">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <Logo name={t('brand')} />
          <button type="button" onClick={() => drawer.current?.close()} aria-label={t('close')} className="grid h-12 w-12 place-items-center text-navy"><CloseIcon className="h-6 w-6" /></button>
        </div>
        <div className="border-b border-line px-2 py-1">{languages}</div>
        <ul className="px-5 pb-28">
          {nav.map((n) => (
            <li key={n.path} className="border-b border-line">
              {n.children ? (
                <details>
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-bold text-xl text-navy">{n.label}<ChevronIcon /></summary>
                  <ul className="pb-3">
                    {[{ label: n.label, path: n.path }, ...n.children].map((c, i) => (
                      <li key={c.path + i}><Link href={localPath(locale, c.path)} onClick={() => drawer.current?.close()} className={`block py-2.5 pl-4 ${i ? '' : 'font-semibold'}`}>{c.label}</Link></li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link href={localPath(locale, n.path)} onClick={() => drawer.current?.close()} className="flex min-h-14 items-center font-bold text-xl text-navy">{n.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </dialog>
    </header>
  );
}
