'use client';

import { usePathname } from 'next/navigation';
import { parsePath } from '@/i18n/routes';
import { ui } from '@/i18n/ui';

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = ui(parsePath(usePathname()).locale);
  return <section className="band"><div className="wrap"><h1>{t('errorTitle')}</h1><button type="button" className="btn-navy mt-8" onClick={reset}>{t('tryAgain')}</button></div></section>;
}
