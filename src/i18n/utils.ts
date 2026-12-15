import { defaultLang, langMeta, locales, type Lang } from './config';
import { ui } from './ui';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Translations for a locale. */
export const useTranslations = (lang: Lang) => ui[lang];

/**
 * Builds a site URL for a locale, honouring `base` and the locale prefix.
 *   localePath('fa', 'about/') -> /my-margins/about/
 *   localePath('en', 'about/') -> /my-margins/en/about/
 */
export function localePath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  const prefix = lang === defaultLang ? '' : `${lang}/`;
  return `${base}${prefix}${clean}`;
}

/** Splits a pathname into its locale and the locale-relative remainder ('about/'). */
export function splitPath(pathname: string): { lang: Lang; rest: string } {
  const withoutBase = pathname.startsWith(base)
    ? pathname.slice(base.length)
    : pathname;
  const path = withoutBase.replace(/^\/+/, '');

  for (const lang of locales) {
    if (lang === defaultLang) continue;
    if (path === lang || path.startsWith(`${lang}/`)) {
      return { lang, rest: path.slice(lang.length).replace(/^\/+/, '') };
    }
  }

  return { lang: defaultLang, rest: path };
}

export function formatDate(
  lang: Lang,
  date: Date,
  options: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(langMeta[lang].intl, options).format(date);
}

export { format, pluralize } from './format';
