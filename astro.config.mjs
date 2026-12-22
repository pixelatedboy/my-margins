// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import expressiveCode from 'astro-expressive-code';
import pagefind from 'astro-pagefind';
import sitemap from '@astrojs/sitemap';
import svelte from '@astrojs/svelte';

import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';

// https://astro.build/config
export default defineConfig({
  site: 'https://pixelatedboy.is-a.dev',
  // base: '/my-margins',
  trailingSlash: 'always',
  // Gives Markdown images (and <Image />) a responsive srcset.
  image: { layout: 'constrained' },
  // Persian is the default language and lives at the site root; English lives under /en/.
  i18n: {
    defaultLocale: 'fa',
    locales: ['fa', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [expressiveCode({
    themes: ['github-dark'],
    styleOverrides: {
      borderRadius: '8px',
      codeFontSize: '14px',
      codeLineHeight: '1.7',
      // showLanguage: true,
    },
    // codeBackground: 'transparent',
    plugins: [
      pluginCollapsibleSections({
        defaultClosed: false,
          collapseStyle: 'arrow',
      }),
      pluginLineNumbers({
        showLineNumbers: true,
        numberStyle: 'normal',
      }),
    ],
  }), pagefind(), 
  sitemap({
    filter: (page) => {
      const pathname =
        new URL(page).pathname.replace(/\/+$/, '') || '/';

      const excludedPaths = new Set([
        '/search',
        '/en/search',
        '/archives',
        '/en/archives',
        '/page/colophon',
        '/en/page/colophon',
      ]);

      return (
        !page.endsWith('/rss.xml') &&
        !page.endsWith('/robots.txt') &&
        !page.endsWith('/404/') &&
        !excludedPaths.has(pathname)
      );
    },

    i18n: {
      defaultLocale: 'fa',
      locales: {
        fa: 'fa-IR',
        en: 'en-US',
      },
    },
  }),
  mdx(), svelte()],
  vite: {
    plugins: [tailwindcss()],
  },
});
