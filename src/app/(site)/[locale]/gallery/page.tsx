import { GalleryView, Video } from '@/components/GalleryView';
import { PageHead } from '@/components/ui';
import type { Locale } from '@/i18n/routes';
import { ui, type UiKey } from '@/i18n/ui';
import { getEntries, getEntry } from '@/lib/content';
import { entryMeta } from '@/lib/seo';
import { youtubeId } from '@/lib/youtube';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/gallery', (await getEntry('page', 'gallery', locale))!, 'Rathod Brothers');
}
export default async function Gallery({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const [page, photos, videos] = await Promise.all([getEntry('page', 'gallery', locale), getEntries('gallery', locale), getEntries('video', locale)]);
  const shots = photos.filter((p) => p.image).map((p) => ({ id: p.id, src: `/media/${p.image!.id}`, alt: p.image!.alt || p.name, caption: p.name, width: p.image!.width, height: p.image!.height, group: p.shared.group }));
  const groups = [...new Set(shots.map((s) => s.group))].map((g) => ({ value: g, label: t(`g_${g}` as UiKey) }));
  const playable = videos.flatMap((v) => { const id = youtubeId(v.shared.url ?? ''); return id ? [{ v, id }] : []; });
  return (
    <>
      <PageHead locale={locale} title={page!.name} lead={page!.summary} crumbs={[{ name: page!.name, path: '/gallery' }]} />
      <section className="band">
        <div className="wrap">
          <h2 className="mb-8">{t('photographs')}</h2>
          <GalleryView shots={shots} groups={groups} labels={{ all: t('all'), close: t('close'), previous: t('previous'), next: t('next') }} />
          {photos.some((p) => p.image?.placeholder) && <p className="mt-6 text-[0.95rem]">{t('representative')}</p>}
        </div>
      </section>
      {playable.length > 0 && (
        <section className="band bg-mist"><div className="wrap"><h2 className="mb-8">{t('videos')}</h2><div className="grid gap-8 md:grid-cols-2">{playable.map(({ v, id }) => <Video key={v.id} id={id} title={v.name} poster={v.image ? `/media/${v.image.id}` : undefined} label={t('playVideo')} />)}</div></div></section>
      )}
    </>
  );
}
