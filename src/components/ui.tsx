import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Img } from '@/lib/content';
import { siteUrl } from '@/lib/content';
import { localPath, type Locale } from '@/i18n/routes';
import { ui } from '@/i18n/ui';
import { CheckIcon } from './icons';
import { Photo } from './Photo';

export { Photo };

/** Plain text with blank-line paragraphs, "## " headings and "- " lists. No HTML is accepted. */
export function RichText({ text, className = '' }: { text: string; className?: string }) {
  const blocks = text.replace(/\r/g, '').split(/\n{2,}/).flatMap((b) => {
    const out: { kind: 'h' | 'ul' | 'p'; lines: string[] }[] = [];
    for (const line of b.split('\n').filter((l) => l.trim())) {
      const kind = line.startsWith('## ') ? 'h' : line.startsWith('- ') ? 'ul' : 'p';
      const last = out.at(-1);
      const content = kind === 'p' ? line : line.slice(kind === 'h' ? 3 : 2);
      if (last && last.kind === kind && kind !== 'h') last.lines.push(content);
      else out.push({ kind, lines: [content] });
    }
    return out;
  });
  return (
    <div className={`max-w-[42rem] space-y-5 ${className}`}>
      {blocks.map((b, i) =>
        b.kind === 'h' ? <h2 key={i} className="pt-5 text-2xl">{b.lines[0]}</h2>
        : b.kind === 'ul' ? <Points key={i} items={b.lines} />
        : <p key={i}>{b.lines.join(' ')}</p>)}
    </div>
  );
}

export function Points({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((x) => <li key={x} className="flex gap-3"><CheckIcon className="mt-1 h-5 w-5 shrink-0 text-blue" /><span>{x}</span></li>)}
    </ul>
  );
}

export function PageHead({ locale, title, lead, image, crumbs = [], over, children }: {
  locale: Locale; title: string; lead?: string; image?: Img | null; crumbs?: { name: string; path: string }[]; over?: string; children?: ReactNode;
}) {
  const t = ui(locale);
  const trail = [{ name: t('home'), path: '/' }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(110deg,#0b1f3b,#17457f)] text-white">
      {image ? (
        <>
          <div className="absolute inset-0 -z-10"><Photo image={image} priority sizes="100vw" className="settle" /></div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(9_24_47/0.92),rgb(9_24_47/0.7)_45%,rgb(9_24_47/0.12))] max-md:bg-[#09182f]/75" />
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/hero/world-phone.webp" alt="" width={1200} height={1040} className="absolute -bottom-28 right-[max(0px,calc((100vw-84rem)/2))] -z-10 hidden w-[34rem] [mask-image:linear-gradient(90deg,transparent,black_30%,black_80%,transparent)] lg:block" />
      )}
      <div className={`wrap flex flex-col justify-end pb-12 pt-8 md:pb-16 ${image ? 'min-h-[24rem] md:min-h-[33rem]' : 'min-h-[17rem] md:min-h-[21rem]'}`}>
        <nav aria-label={t('breadcrumb')} className="mb-auto pb-10 text-[0.95rem] text-white/90">
          <ol className="flex flex-wrap gap-x-2">
            {trail.map((c, i) => (
              <li key={c.path} className="flex gap-x-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                <Link href={localPath(locale, c.path)} className="hover:text-white hover:underline">{c.name}</Link>
              </li>
            ))}
          </ol>
        </nav>
        {over && <p className="mb-3 max-w-[40rem] text-lg font-semibold text-[#f0cf8a]">{over}</p>}
        <h1 className="rise max-w-[42rem] text-white">{title}</h1>
        {lead && <p className="rise mt-4 max-w-[38rem] text-lg text-white [animation-delay:0.12s]">{lead}</p>}
        {children && <div className="rise mt-7 flex flex-wrap gap-3 [animation-delay:0.24s]">{children}</div>}
      </div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: siteUrl() + localPath(locale, c.path) })) }} />
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
