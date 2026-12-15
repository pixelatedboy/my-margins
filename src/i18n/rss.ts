import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import type { Lang } from './config';
import { langMeta } from './config';
import { entrySlug, getPosts } from './content';
import { localePath, useTranslations } from './utils';

/** One RSS feed per language: /rss.xml (fa) and /en/rss.xml (en). */
export async function buildRss(context: APIContext, lang: Lang) {
  const t = useTranslations(lang);
  const posts = await getPosts(lang);

  return rss({
    title: t.site.name,
    description: t.site.rssDescription,
    site: context.site!,
    customData: `<language>${langMeta[lang].rssLang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: localePath(lang, `${entrySlug(post)}/`),
      categories: post.data.tags ?? [],
    })),
  });
}
