import { PersonIcon } from '@/components/icons';
import { PageHead, Photo, Points, RichText } from '@/components/ui';
import type { Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getEntries, getEntry, type Entry } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/leadership', (await getEntry('page', 'leadership', locale))!, 'Rathod Brothers');
}
function Portrait({ e, small = false }: { e: Entry; small?: boolean }) {
  return e.image ? <Photo image={e.image} sizes={small ? '10rem' : '(min-width:1024px) 18rem, (min-width:640px) 50vw, 100vw'} /> : <div className="grid h-full place-items-center bg-[#dfe5ec] text-navy/70"><PersonIcon className={small ? 'h-12 w-12' : 'h-20 w-20'} /></div>;
}
export default async function Leadership({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, leaders] = await Promise.all([getEntry('page', 'leadership', locale), getEntries('leader', locale)]);
  const group = leaders.filter((l) => l.shared.group === 'group');
  const division = leaders.filter((l) => l.shared.group === 'division');
  const people = ([['ourTeam', 'team', 'bg-mist'], ['ourFaculty', 'faculty', '']] as const).map(([title, name, look]) => ({ title, look, list: leaders.filter((l) => l.shared.group === name) })).filter((g) => g.list.length > 0);
  const details = (l: Entry) => (
    <>
      {l.body && <RichText text={l.body} className="mt-5" />}
      {(['responsibilities', 'achievements'] as const).map((k) => l.list(k).length > 0 && <div key={k} className="mt-7"><h4 className="mb-3 font-semibold text-navy">{t(k)}</h4><Points items={l.list(k)} /></div>)}
    </>
  );
  return (
    <>
      <PageHead locale={locale} title={page!.name} lead={page!.summary} crumbs={[{ name: page!.name, path: '/leadership' }]} />
      <section className="band">
        <div className="wrap grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {group.map((l) => (
            <article key={l.id}>
              <div className={`w-full overflow-hidden ${l.image ? 'aspect-square' : 'h-56'}`}><Portrait e={l} /></div>
              <h2 className="mt-5 text-2xl">{l.name || t('toAnnounce')}</h2>
              <p className="mt-1 text-lg">{l.text('designation')}</p>
              {details(l)}
            </article>
          ))}
        </div>
      </section>
      {people.map((g) => (
        <section key={g.title} className={`band ${g.look}`}>
          <div className="wrap">
            <h2>{t(g.title)}</h2>
            {g.title === 'ourFaculty' && <p className="mt-3 text-xl font-semibold text-gold-dark">{t('ourFacultyText')}</p>}
            <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
              {g.list.map((l) => (
                <li key={l.id}>
                  <div className="aspect-square frame"><Portrait e={l} /></div>
                  <h3 className="mt-4">{l.name}</h3>
                  <p className="mt-1">{l.text('designation')}</p>
                  {details(l)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      {division.length > 0 && (
        <section className="band bg-mist">
          <div className="wrap">
            <h2>{t('divisionLeadership')}</h2>
            <ul className="mt-10 grid gap-x-12 border-t border-line lg:grid-cols-2">
              {division.map((l) => (
                <li key={l.id} className="flex gap-6 border-b border-line py-6">
                  <div className="h-28 w-24 shrink-0 overflow-hidden"><Portrait e={l} small /></div>
                  <div><h3>{l.text('designation')}</h3><p className="mt-1">{l.name || t('toAnnounce')}</p>{details(l)}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
