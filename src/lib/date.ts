import type { Locale } from '@/i18n/routes';

export const formatDate = (iso: string | undefined, locale: Locale) =>
  iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString({ en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' }[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
export const formatTime = (d: Date) => d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
