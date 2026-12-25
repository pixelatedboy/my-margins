import type { useTranslations } from '../../i18n/utils';

export const getNavItems = (t: ReturnType<typeof useTranslations>) => [
  { href: '/', label: t.nav.home, icon: 'home' },
  { href: '/posts/', label: t.nav.posts, icon: 'file-text' },
  { href: '/about/', label: t.nav.about, icon: 'user' },
];
