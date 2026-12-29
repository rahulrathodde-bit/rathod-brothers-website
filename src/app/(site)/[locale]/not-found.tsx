'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localPath, parsePath } from '@/i18n/routes';
import { ui } from '@/i18n/ui';

export default function NotFound() {
  const { locale } = parsePath(usePathname());
  const t = ui(locale);
  return (
    <section className="band"><div className="wrap">
      <h1>{t('notFound')}</h1><p className="mt-5 max-w-xl text-lg">{t('notFoundText')}</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link className="btn-navy" href={localPath(locale, '/')}>{t('home')}</Link><Link className="btn-line text-navy" href={localPath(locale, '/search')}>{t('search')}</Link></div>
    </div></section>
  );
}
