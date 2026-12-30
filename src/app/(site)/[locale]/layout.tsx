import { scriptFonts } from '@/app/fonts';
import '@/app/globals.css';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import { Consent } from '@/components/Consent';
import { EnquiryPopup } from '@/components/EnquiryPopup';
import { Footer } from '@/components/Footer';
import { Header, type NavItem } from '@/components/Header';
import { Motion } from '@/components/Motion';
import { WhatsAppIcon } from '@/components/icons';
import { isLocale, locales } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getBusinesses } from '@/lib/businesses';
import { getEntries, getEntry, getSettings, siteUrl, waLink } from '@/lib/content';

// Every page is built in advance and refreshed once a day, so an offer disappears after its last day.
export const revalidate = 86400;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: '#102b50' };
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const s = await getSettings();
  return { title: isLocale(locale) ? ui(locale)('brand') : undefined, metadataBase: new URL(siteUrl()), icons: { icon: '/icon.png', apple: '/apple-icon.png' }, verification: s.gsc_token ? { google: s.gsc_token } : undefined };
}

export default async function SiteLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = ui(locale);
  scriptFonts[locale]?.forEach((f) => preload(f, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' }));
  const [settings, services, courses, ventures, offices, legal, home, forms, destinations] = await Promise.all([
    getSettings(), getEntries('service', locale), getEntries('course', locale), getEntries('venture', locale), getEntries('office', locale), getEntries('legal', locale),
    getEntry('page', 'home', locale), getEntries('page', locale), getEntries('destination', locale),
  ]);
  const kids = (list: typeof services, base: string) => list.map((e) => ({ label: e.name, path: `${base}/${e.slug}` }));
  const place = (slug: string) => destinations.filter((d) => d.slug === slug && d.image).map((d) => ({ label: d.name, path: `/businesses/holidays/${slug}` }));
  const footerPlaces = {
    world: ['bali', 'bangkok', 'phuket', 'maldives', 'dubai', 'singapore', 'vietnam', 'istanbul', 'switzerland', 'paris', 'kenya', 'brazil', 'china', 'mauritius', 'sri-lanka', 'tokyo'].flatMap(place),
    india: ['kashmir', 'kerala', 'goa', 'jaipur', 'udaipur', 'andaman', 'shimla', 'north-east', 'sikkim', 'ladakh', 'delhi', 'mumbai', 'mysuru', 'hampi', 'darjeeling', 'amritsar'].flatMap(place),
  };
  const divisions = (await getBusinesses(locale)).map((b) => ({ label: b.block.name, path: b.path }));
  const nav: NavItem[] = [
    { label: t('home'), path: '/' },
    { label: t('about'), path: '/about', children: [{ label: t('history'), path: '/history' }, { label: t('leadership'), path: '/leadership' }, { label: t('news'), path: '/news' }] },
    { label: t('hr_divisions'), path: '/businesses', children: [...divisions, ...kids(ventures.filter((v) => !['amul-distribution-retail', 'import-export'].includes(v.slug)), '/enterprises')] },
    { label: t('hr_services'), path: '/travel', children: kids(services, '/travel') },
    { label: t('hr_institute'), path: '/education', children: kids(courses, '/education') },
    { label: t('hr_amul'), path: '/enterprises/amul-distribution-retail' },
    { label: t('hr_trade'), path: '/enterprises/import-export' },
    { label: t('gallery'), path: '/gallery' },
    { label: t('contact'), path: '/contact', children: forms.filter((f) => f.slug.startsWith('enquiry-')).map((f) => ({ label: f.name, path: `/enquiry/${f.slug.slice(8)}` })) },
  ];
  const wa = waLink(settings.whatsapp, t('whatsappHello'));
  return (
    <html lang={locale === 'en' ? 'en-IN' : locale}>
      <body>
        <Header locale={locale} nav={nav} whatsapp={wa} phone={settings.phone} email={settings.email} social={{ facebook: settings.facebook, instagram: settings.instagram, linkedin: settings.linkedin, youtube: settings.youtube }} />
        <main id="main">{children}</main>
        <Footer locale={locale} offices={offices} legal={legal} settings={settings} tagline={home?.name ?? ''} divisions={divisions} services={kids(services, '/travel')} places={footerPlaces} />
        <a href={wa} aria-label={t('whatsappEnquiry')} className="no-print fixed bottom-4 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#1b7f4b] text-white shadow-lg transition-colors hover:bg-[#146239]"><WhatsAppIcon className="h-8 w-8" /></a>
        <EnquiryPopup locale={locale} />
        <Motion />
        {settings.ga_id && <Consent locale={locale} gaId={settings.ga_id} />}
      </body>
    </html>
  );
}
