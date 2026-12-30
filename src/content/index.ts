import { courses, facilities } from './courses.ts';
import { destinations, faqs } from './destinations.ts';
import { products, ventures } from './enterprises.ts';
import { guides } from './guides.ts';
import { legal } from './legal.ts';
import { buildPackages, stays } from './packages.ts';
import { blocks, gallery, leaders, news, offices, pages } from './pages.ts';
import { services } from './services.ts';
import type { SeedEntry } from './types.ts';

/** All text of the website by type. The order in each file is the order on the page. */
export const content: Record<string, SeedEntry[]> = {
  page: pages, block: blocks, destination: destinations, faq: faqs, guide: guides, package: buildPackages(destinations), stay: stays,
  offer: [], // { slug, name, summary, image, shared: { code, until: '2027-03-31', place } }
  service: services, course: courses, facility: facilities, venture: ventures, product: products,
  leader: leaders, office: offices, gallery,
  video: [], // { slug, name, image, shared: { url, group: 'travel' } }
  news, legal,
};
