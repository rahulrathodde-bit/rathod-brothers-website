/** One text in English, Hindi and Kannada. */
export type T = [en: string, hi: string, kn: string];
export type SeedEntry = {
  slug: string;
  image?: string;
  draft?: boolean;
  shared?: Record<string, string>;
  [field: string]: T | T[] | string | boolean | Record<string, string> | undefined;
};
