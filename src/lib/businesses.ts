import type { Locale } from '@/i18n/routes';
import type { UiKey } from '@/i18n/ui';
import { getEntries, getEntry, type Entry } from './content';

type Business = { block: string; path: string; base: string; type: string; cta: UiKey; only?: string[] };
/** The four divisions of the group, in the owner's order. Names, texts and photos are the "division-…" text sections in src/content/pages.ts. */
const list: Business[] = [
  { block: 'division-travel', path: '/travel', base: '/travel', type: 'service', cta: 'visitDivision' },
  { block: 'division-enterprises', path: '/enterprises', base: '/enterprises', type: 'venture', cta: 'visitDivision', only: ['retail-business', 'premacha-chaha', 'business-development', 'corporate-services'] },
  { block: 'division-education', path: '/education', base: '/education', type: 'course', cta: 'seeCourses' },
  { block: 'division-amul-agro', path: '/enterprises/amul-distribution-retail', base: '/enterprises', type: 'venture', cta: 'visitDivision', only: ['amul-distribution-retail', 'agricultural-products', 'import-export'] },
];

export async function getBusinesses(locale: Locale) {
  const found = await Promise.all(list.map(async (b) => ({
    ...b,
    block: await getEntry('block', b.block, locale),
    items: (await getEntries(b.type, locale)).filter((x) => !b.only || b.only.includes(x.slug)),
  })));
  return found.filter((b): b is typeof b & { block: Entry } => b.block !== null);
}
