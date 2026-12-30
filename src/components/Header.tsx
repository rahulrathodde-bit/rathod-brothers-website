'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { localPath, localeNames, locales, parsePath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { Logo } from './Logo';
import { SocialIcons } from './social';
import { CheckIcon, ChevronIcon, CloseIcon, GlobeIcon, MailIcon, MenuIcon, PhoneIcon, SearchIcon, WhatsAppIcon } from './icons';

export type NavItem = { label: string; path: string; children?: { label: string; path: string }[] };

export function Header({ locale, nav, whatsapp, phone, email, social }: { locale: Locale; nav: NavItem[]; whatsapp: string; phone: string; email: string; social: Record<string, string> }) {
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
    const check = () => setScrolled(scrollY > 90);
    check();
    addEventListener('scroll', check, { passive: true });
    return () => removeEventListener('scroll', check);
  }, []);

  const active = (p: string) => (p === '/' ? path === '/' : path === p || path.startsWith(p + '/'));
  const home = localPath(locale, '/'), tel = `tel:${phone.replace(/[^+\d]/g, '')}`;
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
    <header ref={bar} className="sticky top-0 z-40 bg-[linear-gradient(90deg,#c3e0fa,#d9ecfd_30%,#fff_48%,#fff_62%,#cfe9fc)] shadow-[0_2px_10px_rgb(11_31_59/0.12)] nav:top-[-8.250rem]">
      <a href="#main" className="absolute left-4 top-2 z-50 -translate-y-24 bg-navy px-4 py-3 text-white focus:translate-y-0">{t('skip')}</a>
      {/* Phones and tablets: one compact row */}
      <div className="wrap flex items-center justify-between gap-4 py-2.5 nav:hidden">
        <Link href={home} aria-label={`${t('brand')}, ${t('home')}`}><Logo name={t('brand')} /></Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <a href={tel} className="hidden min-h-12 items-center gap-2 whitespace-nowrap rounded-lg px-3 font-semibold text-navy hover:bg-white/70 lg:flex"><PhoneIcon />{phone}</a>
          <div className="hidden md:block">{languages}</div>
          <Link href={localPath(locale, '/search')} aria-label={t('search')} className="hidden h-12 w-12 place-items-center rounded-lg text-navy hover:bg-white/70 min-[360px]:grid"><SearchIcon /></Link>
          <button type="button" onClick={() => drawer.current?.showModal()} className="grid h-12 w-12 place-items-center text-navy" aria-label={t('menu')}><MenuIcon className="h-7 w-7" /></button>
        </div>
      </div>

      {/* Computers: badge and name, contacts, the yellow ribbon. Only the navy menu stays when the page scrolls. */}
      <div className="relative mx-auto hidden h-[8.250rem] max-w-[100rem] items-center justify-between gap-4 pl-[12.500rem] pr-8 nav:flex min-[88rem]:pl-[13rem]">
        <Link href={home} aria-label={`${t('brand')}, ${t('home')}`} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-480.webp" alt="" width={480} height={480} className={`absolute left-8 top-1 z-10 h-[10rem] w-[10rem] drop-shadow-[0_4px_10px_rgb(11_31_59/0.35)] transition-[opacity,scale] duration-300 ${scrolled ? 'scale-75 opacity-0' : ''}`} />
          <span className="block w-[21rem] text-center min-[88rem]:w-[25rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/skyline.webp" alt="" width={1200} height={178} className="h-[3.700rem] w-full mix-blend-multiply [mask-composite:intersect] [mask-image:linear-gradient(90deg,transparent,black_20%,black_90%,transparent),linear-gradient(0deg,black_82%,transparent)]" />
            <span className="block whitespace-nowrap text-[2.12rem] font-extrabold uppercase leading-none text-[#0b1a55] min-[88rem]:text-[2.55rem]">{t('brand')}</span>
            <span className="mx-auto mt-1 block w-fit whitespace-nowrap border-x-[2.2rem] border-[#f5b700] bg-[#1263b5] px-3 py-0.5 text-[0.85rem] font-bold uppercase min-[88rem]:text-[1rem] leading-snug text-white [clip-path:polygon(0_0,100%_0,calc(100%-1.4rem)_100%,1.4rem_100%)]">{t('hr_company')}</span>
          </span>
        </Link>
        <div className="flex min-w-0 flex-col items-end gap-2.5">
          <div className="flex items-center gap-3 rounded-full bg-white/70 pl-3 min-[88rem]:gap-4">
            <a href={tel} className="flex min-h-10 items-center gap-2 whitespace-nowrap font-bold text-[#0b1a55] min-[88rem]:text-[1.08rem] hover:underline"><PhoneIcon />{phone}</a>
            <a href={`mailto:${email}`} className="flex min-h-10 items-center gap-2 whitespace-nowrap text-[0.95rem] font-bold text-[#0b1a55] hover:underline min-[88rem]:text-[1.05rem]"><MailIcon />{email}</a>
            <SocialIcons whatsapp={whatsapp} whatsappLabel={t('whatsappEnquiry')} links={social} />
          </div>
          <div className="flex items-center gap-1">
            <p className="flex gap-2.5 whitespace-nowrap bg-[#ffd21f] px-6 py-1.5 text-[0.9rem] font-extrabold uppercase text-[#0b1a55] [clip-path:polygon(0_0,100%_0,calc(100%-0.7rem)_50%,100%_100%,0_100%,0.7rem_50%)] min-[88rem]:px-10 min-[88rem]:text-[1.15rem]">
              {(['hr_travel', 'hr_training', 'hr_distribution', 'hr_trade'] as const).map((k, i) => <span key={k} className="flex gap-2.5">{i > 0 && <span aria-hidden="true">|</span>}{t(k)}</span>)}
            </p>
            {languages}
            <Link href={localPath(locale, '/search')} aria-label={t('search')} className="grid h-12 w-12 place-items-center rounded-lg text-navy hover:bg-white/70"><SearchIcon /></Link>
          </div>
        </div>
      </div>

      <nav aria-label={t('mainNav')} className="hidden bg-[linear-gradient(180deg,#0f3a85,#0a2560)] nav:block">
        <div className="relative mx-auto max-w-[100rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-192.webp" alt="" width={192} height={192} className={`absolute left-14 top-0.5 h-11 w-11 transition-opacity duration-300 ${scrolled ? '' : 'opacity-0'}`} />
        </div>
        <ul className="mx-auto flex max-w-[100rem] justify-between pl-[12.250rem] pr-5 min-[88rem]:pr-8">
          {nav.map((n, i) => (
            <li key={n.path} className="relative flex items-center" onMouseEnter={() => setOpen(n.children ? n.path : null)} onMouseLeave={() => setOpen(null)}>
              <Link href={localPath(locale, n.path)} aria-current={active(n.path) ? 'page' : undefined}
                className={`my-1 whitespace-nowrap rounded-full py-2 text-[0.93rem] font-semibold leading-6 min-[80rem]:text-[0.98rem] transition-colors min-[88rem]:text-[1.05rem] ${active(n.path) ? 'bg-[#ffd21f] px-4 text-[#0b1a55]' : 'px-1 text-white min-[80rem]:px-1.5 hover:text-[#ffd84a]'}`}>
                {n.label}
              </Link>
              {n.children && (
                <button type="button" aria-expanded={open === n.path} aria-label={`${t('submenu')} ${n.label}`} onClick={() => setOpen(open === n.path ? null : n.path)} className="grid h-10 w-6 place-items-center text-white">
                  <ChevronIcon className={`h-4 w-4 transition-transform ${open === n.path ? 'rotate-180' : ''}`} />
                </button>
              )}
              {n.children && open === n.path && (
                <ul className={`absolute top-full z-50 rounded-xl bg-white py-3 shadow-[0_18px_40px_rgb(11_31_59/0.18)] ${n.children.length > 8 ? 'w-[38rem] columns-2 gap-0' : 'w-80'} ${i > 5 ? 'right-0' : '-left-3'}`}>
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
