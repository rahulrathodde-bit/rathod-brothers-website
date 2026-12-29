import Link from 'next/link';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { digits, type Entry } from '@/lib/content';
import { Logo } from './Logo';
import { CookieLink } from './Consent';

export function Footer({ locale, offices, legal, settings, tagline, divisions, services, places }: {
  locale: Locale; offices: Entry[]; legal: Entry[]; settings: Record<string, string>; tagline: string; divisions: { label: string; path: string }[]; services: { label: string; path: string }[]; places: Record<'world' | 'india', { label: string; path: string }[]>;
}) {
  const t = ui(locale);
  const social = (['facebook', 'instagram', 'linkedin', 'youtube'] as const).filter((k) => settings[k]?.startsWith('https://'));
  const a = 'text-white/85 hover:text-white hover:underline underline-offset-4';
  return (
    <footer className="bg-navy-deep text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo name={t('brand')} light />
          <p className="mt-5 max-w-xs font-bold text-lg text-white/85">{tagline}</p>
          <p className="mt-6"><a className={a} href={`tel:+${digits(settings.phone)}`}>{settings.phone}</a></p>
          <p className="mt-1"><a className={`${a} break-all`} href={`mailto:${settings.email}`}>{settings.email}</a></p>
          {social.length > 0 && (
            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2"><span className="w-full text-white/70">{t('followUs')}</span>
              {social.map((k) => <a key={k} className={a} href={settings[k]} rel="noopener">{{ facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube' }[k]}</a>)}
            </p>
          )}
        </div>
        <div>
          <h2 className="text-xl text-white">{t('businesses')}</h2>
          <ul className="mt-4 space-y-3">{divisions.map((d) => <li key={d.path}><Link className={a} href={localPath(locale, d.path)}>{d.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="text-xl text-white">{t('ourOffices')}</h2>
          <ul className="mt-4 space-y-5">{offices.map((o) => <li key={o.id}><span className="font-semibold">{o.name}</span><address className="not-italic text-white/85">{o.body}</address></li>)}</ul>
        </div>
        <div>
          <h2 className="text-xl text-white">{t('legal')}</h2>
          <ul className="mt-4 space-y-3">
            {legal.map((l) => <li key={l.id}><Link className={a} href={localPath(locale, `/legal/${l.slug}`)}>{l.name}</Link></li>)}
            <li><Link className={a} href={localPath(locale, '/legal/image-credits')}>{t('credits')}</Link></li>
            {settings.ga_id && <li><CookieLink label={t('cookieChoice')} className={a} /></li>}
          </ul>
        </div>
      </div>
      <div className="wrap grid gap-x-10 gap-y-9 border-t border-white/20 py-10 md:grid-cols-3">
        {([['hm_intl', places.world], ['hm_indiaTours', places.india], ['travelServices', services]] as const).map(([k, list]) => (
          <div key={k}><h2 className="text-xl text-white">{t(k)}</h2><ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2">{list.map((x) => <li key={x.path}><Link className={a} href={localPath(locale, x.path)}>{x.label}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="border-t border-white/20"><p className="wrap py-6 pr-24 text-[0.95rem] text-white/75">© {new Date().getFullYear()} {t('brand')}. {t('rights')}</p></div>
    </footer>
  );
}
