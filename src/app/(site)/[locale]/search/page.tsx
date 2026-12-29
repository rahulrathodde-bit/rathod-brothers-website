import type { Metadata } from 'next';
import Link from 'next/link';
import { contentTypes } from '@/cms/schema';
import { PageHead } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { getAllEntries, type Entry } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const dynamic = 'force-dynamic';

type P = { params: Promise<{ locale: Locale }>; searchParams: Promise<{ q?: string | string[] }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  return { ...pageMeta(locale, '/search', { title: `${ui(locale)('searchTitle')} | ${ui(locale)('brand')}` }), robots: { index: false } };
}
function target(e: Entry): string | null {
  if (e.type === 'page') return e.slug === 'home' ? '/' : e.slug.startsWith('enquiry-') ? `/enquiry/${e.slug.slice(8)}` : `/${e.slug}`;
  if (e.type === 'product') return `/enterprises/${e.shared.group}`;
  if (e.type === 'facility') return '/education';
  if (e.type === 'leader') return '/leadership';
  if (e.type === 'office') return '/contact';
  return contentTypes[e.type]?.path?.(e.slug, e.shared) ?? null;
}
const section: Record<string, UiKey> = { service: 'travel', course: 'education', facility: 'education', venture: 'enterprises', product: 'products', leader: 'leadership', news: 'news', legal: 'legal', destination: 'holidayPackages', office: 'ourOffices' };

export default async function Search({ params, searchParams }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const raw = (await searchParams).q;
  const query = (Array.isArray(raw) ? raw[0] : raw ?? '').trim().slice(0, 80);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const [here, english] = await Promise.all([getAllEntries(locale), getAllEntries('en')]);
  const results = !words.length ? [] : here.flatMap((e, i) => {
    const path = target(e);
    if (!path) return [];
    // English words are matched in every language, so "visa" also works on the Hindi and Kannada pages.
    const names = `${e.name} ${english[i].name} ${e.text('designation')}`.toLowerCase();
    const all = `${names} ${e.summary} ${english[i].summary} ${e.body} ${english[i].body} ${['helps', 'points', 'careers', 'curriculum'].flatMap((k) => e.list(k)).join(' ')}`.toLowerCase();
    if (!words.every((w) => all.includes(w))) return [];
    return [{ e, path, score: words.filter((w) => names.includes(w)).length }];
  }).sort((a, b) => b.score - a.score || Number(a.e.type === 'leader') - Number(b.e.type === 'leader')).slice(0, 40);
  return (
    <>
      <PageHead locale={locale} title={t('searchTitle')} crumbs={[{ name: t('search'), path: '/search' }]} />
      <section className="band">
        <div className="wrap max-w-4xl">
          <form role="search" className="flex gap-3" action={localPath(locale, '/search')}>
            <label className="sr-only" htmlFor="q">{t('search')}</label>
            <input id="q" name="q" type="search" defaultValue={query} placeholder={t('searchHint')} maxLength={80} className="field" />
            <button className="btn-navy">{t('search')}</button>
          </form>
          {query && <h2 className="mt-12 text-2xl" role="status">{t('results')}: {results.length}</h2>}
          {query && !results.length && <p className="mt-5">{t('noResults')} <Link className="link" href={localPath(locale, '/contact')}>{t('contactUs')}</Link></p>}
          <ul className="mt-6 border-t border-line">
            {results.map(({ e, path }) => (
              <li key={e.id} className="border-b border-line"><Link className="group block py-5" href={localPath(locale, path)}>
                <span className="font-bold text-xl text-navy decoration-gold decoration-2 underline-offset-[6px] group-hover:underline">{e.name || e.text('designation')}</span>
                {section[e.type] && <span className="ml-3 text-[0.95rem]">{t(section[e.type])}</span>}
                <span className="mt-1 block">{e.summary || e.body.slice(0, 140)}</span>
              </Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
