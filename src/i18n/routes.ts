export const locales = ['en', 'hi', 'kn'] as const;
export type Locale = (typeof locales)[number];
export const localeNames: Record<Locale, string> = { en: 'English', hi: 'हिन्दी', kn: 'ಕನ್ನಡ' };

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** First path segment of every page, translated for each language. English is served without a prefix. */
const segments: Record<string, [hi: string, kn: string]> = {
  about: ['hamare-bare-mein', 'namma-bagge'],
  businesses: ['hamare-vyavsay', 'namma-vyavaharagalu'],
  travel: ['yatra-prabandhan', 'pravasa-nirvahane'],
  education: ['shiksha', 'shikshana'],
  enterprises: ['udyam', 'udyamagalu'],
  history: ['itihas', 'itihasa'],
  leadership: ['netritva', 'nayakatva'],
  gallery: ['chitra-deergha', 'chitra-shale'],
  news: ['samachar', 'suddi'],
  contact: ['sampark', 'samparka'],
  enquiry: ['poochhtachh', 'vicharane'],
  search: ['khoj', 'huduku'],
  legal: ['niti', 'niyamagalu'],
};

const index = { hi: 0, kn: 1 } as const;

/** '/travel/car-rentals' + 'hi' -> '/hi/yatra-prabandhan/car-rentals' */
export function localPath(locale: Locale, path: string): string {
  if (locale === 'en') return path;
  const [, first, ...rest] = path.split('/');
  if (!first) return `/${locale}`;
  const bare = first.split(/[?#]/)[0];
  const translated = segments[bare]?.[index[locale]] ?? bare;
  return '/' + [locale, translated + first.slice(bare.length), ...rest].join('/');
}

/** The reverse: a browser path back to its language and internal path. */
export function parsePath(pathname: string): { locale: Locale; path: string } {
  const [, first = '', ...rest] = pathname.split('/');
  if (first === 'en') return { locale: 'en', path: '/' + rest.join('/') }; // Seen while pages are built in advance
  if (first !== 'hi' && first !== 'kn') return { locale: 'en', path: pathname || '/' };
  if (!rest[0]) return { locale: first, path: '/' };
  const hit = Object.keys(segments).find((k) => segments[k][index[first]] === rest[0]);
  return { locale: first, path: '/' + [hit ?? rest[0], ...rest.slice(1)].join('/') };
}
