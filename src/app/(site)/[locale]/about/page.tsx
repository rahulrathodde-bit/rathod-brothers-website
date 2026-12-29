import { BusinessCards } from '@/components/BusinessCards';
import { VisionMission } from '@/components/VisionMission';
import { PageHead, Photo, RichText } from '@/components/ui';
import type { Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { getBusinesses } from '@/lib/businesses';
import { getEntries, getEntry, type Entry } from '@/lib/content';
import { entryMeta } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P) {
  const { locale } = await params;
  return entryMeta(locale, '/about', (await getEntry('page', 'about', locale))!, 'Rathod Brothers');
}
export default async function About({ params }: P) {
  const { locale } = await params;
  const t = ui(locale);
  const page = (await getEntry('page', 'about', locale))!;
  const blocks = await getEntries('block', locale);
  const by = (s: string) => blocks.find((b) => b.slug === s) as Entry;
  const divisions = await getBusinesses(locale);
  return (
    <>
      <PageHead locale={locale} title={page.name} lead={page.summary} image={page.image} crumbs={[{ name: t('about'), path: '/about' }]} />
      <section className="band">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div><h2 className="mb-6">{by('welcome').name}</h2><RichText text={by('welcome').body} className="text-lg" /></div>
          {by('welcome').image && <div className="aspect-[4/3] frame"><Photo image={by('welcome').image!} sizes="(min-width:1024px) 38rem, 100vw" /></div>}
        </div>
      </section>
      <div className="bg-mist"><VisionMission vision={by('vision')} mission={by('mission')} /></div>
      <section className="pt-14 md:pt-20"><h2 className="wrap text-center">{t('fourDivisions')}</h2><BusinessCards locale={locale} businesses={divisions} /></section>
    </>
  );
}
