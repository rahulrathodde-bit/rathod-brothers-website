import Link from 'next/link';
import { localPath, type Locale } from '@/i18n/routes';
import type { Entry } from '@/lib/content';
import { ArrowIcon } from './icons';
import { Photo } from './ui';

/** Photo cards used for services, courses, ventures and products. */
export function Cards({ locale, items, base, columns = 3 }: { locale: Locale; items: Entry[]; base?: string; columns?: 3 | 4 | 5 }) {
  const cols = { 3: 'lg:grid-cols-6', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' }[columns];
  // Two cards left over in a row of three share the full width.
  const span = (i: number) => (columns !== 3 ? '' : items.length % 3 === 2 && i >= items.length - 2 ? 'lg:col-span-3' : 'lg:col-span-2');
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
      {items.map((e, i) => {
        const inner = (
          <>
            {e.image && <div className="aspect-[3/2] overflow-hidden lg:aspect-auto lg:h-64"><Photo image={e.image} sizes="(min-width:1024px) 26rem, (min-width:640px) 50vw, 100vw" /></div>}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="group-hover:text-blue">{e.name}</h3>
              <p className="mt-1.5">{e.summary}</p>
              {base && <ArrowIcon className="mt-auto h-9 w-6 pt-3 text-gold-dark transition-transform group-hover:translate-x-1" />}
            </div>
          </>
        );
        const box = 'card group zoom flex h-full flex-col overflow-hidden';
        return <li key={e.id} className={span(i)}>{base ? <Link className={box} href={localPath(locale, `${base}/${e.slug}`)}>{inner}</Link> : <div className={box}>{inner}</div>}</li>;
      })}
    </ul>
  );
}

export function LinkList({ locale, items, base }: { locale: Locale; items: Entry[]; base: string }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((e) => <li key={e.id}><Link className="block rounded-full border border-line bg-white px-5 py-2.5 font-medium text-navy hover:border-blue hover:text-blue" href={localPath(locale, `${base}/${e.slug}`)}>{e.name}</Link></li>)}
    </ul>
  );
}
