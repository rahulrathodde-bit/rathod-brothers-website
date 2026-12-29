import type { Locale } from '@/i18n/routes';
import { localPath } from '@/i18n/routes';
import type { getBusinesses } from '@/lib/businesses';
import { ArrowIcon } from './icons';
import { Photo } from './ui';

type Business = Awaited<ReturnType<typeof getBusinesses>>[number];

/** The four divisions side by side. On their own page the cards jump to the section below. */
export function BusinessCards({ locale, businesses, href }: { locale: Locale; businesses: Business[]; href?: (b: Business) => string }) {
  return (
    <ul className="panels wrap grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
      {businesses.map((b) => (
        <li key={b.block.id} data-division className="reveal">
          <a href={href ? href(b) : localPath(locale, b.path)} className="zoom frame group relative isolate flex h-full min-h-[24rem] flex-col justify-end text-white lg:min-h-[36rem]">
            {b.block.image && <span className="absolute inset-0 -z-10"><Photo image={{ ...b.block.image, alt: '' }} sizes="(min-width:1024px) 34rem, (min-width:640px) 50vw, 100vw" /></span>}
            <span className="flex flex-col gap-3 bg-[linear-gradient(0deg,rgb(9_24_47/0.95),rgb(9_24_47/0.8)_65%,transparent)] px-6 pb-6 pt-24">
              <strong className="border-t-2 border-gold pt-4 font-display text-[1.35rem] font-normal leading-snug"><span className="block lg:max-w-[13rem]">{b.block.name}</span></strong>
              <span className="more"><span>{b.block.body}</span></span>
              <ArrowIcon className="h-6 w-6 text-gold transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
