export const locales = ['fa', 'en'] as const;
export type Lang = (typeof locales)[number];

/** The default locale is served from the site root; every other locale lives under /<lang>/. */
export const defaultLang: Lang = 'fa';

export const langMeta: Record<
  Lang,
  { dir: 'rtl' | 'ltr'; intl: string; label: string; rssLang: string }
> = {
  fa: { dir: 'rtl', intl: 'fa-IR', label: 'فارسی', rssLang: 'fa-ir' },
  en: { dir: 'ltr', intl: 'en-US', label: 'English', rssLang: 'en-us' },
};

export const isLang = (value: string): value is Lang =>
  (locales as readonly string[]).includes(value);

export const otherLang = (lang: Lang): Lang => (lang === 'fa' ? 'en' : 'fa');
