import Link from 'next/link';
import { ArrowIcon } from '@/components/icons';
import { PageHead, Photo, RichText } from '@/components/ui';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getEntries, getEntry, type Entry } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/history', (await getEntry('page', 'history', locale))!, 'Rathod Brothers');
}

/** The words are the "history-…" text sections in src/content/pages.ts. */
export default async function History({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, blocks] = await Promise.all([getEntry('page', 'history', locale), getEntries('block', locale)]);
  const by = (s: string) => blocks.find((b) => b.slug === `history-${s}`) as Entry;
  const side = (b: Entry, look = '') => (
    <section className={`band ${look}`}>
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        {b.image && <div className="aspect-[4/3] frame"><Photo image={b.image} sizes="(min-width:1024px) 38rem, 100vw" /></div>}
        <div><h2 className="mb-6">{b.name}</h2><RichText text={b.body} className="text-lg" /></div>
      </div>
    </section>
  );
  return (
    <>
      <PageHead locale={locale} title={page!.name} lead={page!.summary} image={page!.image} crumbs={[{ name: t('about'), path: '/about' }, { name: page!.name, path: '/history' }]} />
      <section className="band">
        <div className="wrap">
          <h2>{t('historySteps')}</h2>
          <ol data-history className="mt-10 grid gap-10 border-l-2 border-gold pl-7 lg:grid-cols-3 lg:gap-8 lg:border-l-0 lg:border-t-2 lg:pl-0">
            {['2005', '2006', '2022'].map(by).map((b) => (
              <li key={b.id} className="relative before:absolute before:-left-[2.300rem] before:top-2 before:h-4 before:w-4 before:rounded-full before:border-[3px] before:border-white before:bg-gold before:shadow-[0_0_0_2px_var(--color-gold)] lg:pt-9 lg:before:-top-[0.560rem] lg:before:left-0">
                <p className="font-display text-[2.6rem] leading-none text-gold-dark">{b.shared.year}</p>
                <div className="mt-5 flex items-start gap-4 sm:gap-5">
                  {b.image && <div className="h-20 w-20 shrink-0 frame min-[380px]:h-28 min-[380px]:w-28"><Photo image={b.image} sizes="7rem" /></div>}
                  <div className="min-w-0 [overflow-wrap:anywhere]"><h3>{b.name}</h3><p className="mt-2">{b.body}</p></div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {side(by('belief'), 'bg-mist')}
      {side(by('idea'))}
      <section className="band bg-navy-deep text-white">
        <div className="wrap"><h2 className="mb-6 text-white">{by('ethics').name}</h2><RichText text={by('ethics').body} className="text-xl leading-relaxed lg:max-w-[56rem]" /></div>
      </section>
      {side(by('nature'))}
      <section className="band bg-mist">
        <div className="wrap grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><h2 className="mb-4">{by('office').name}</h2><RichText text={by('office').body} className="text-lg" /></div>
          <Link className="btn-navy" href={localPath(locale, '/leadership')}>{t('leadership')}<ArrowIcon /></Link>
        </div>
      </section>
    </>
  );
}
