import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './config';

export type Post = CollectionEntry<'blog'>;
export type Page = CollectionEntry<'page'>;

/**
 * Content lives in per-language folders (src/content/post/fa/..., src/content/post/en/...),
 * so an entry id looks like "en/its-been-a-while". These helpers split it back apart.
 */
export const entryLang = (entry: { id: string }): string => entry.id.split('/')[0];
export const entrySlug = (entry: { id: string }): string =>
  entry.id.split('/').slice(1).join('/');

const inLang = (lang: Lang) => (entry: { id: string }) => entryLang(entry) === lang;

/** Posts of one language, newest first. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('blog', inLang(lang));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPages(lang: Lang): Promise<Page[]> {
  return getCollection('page', inLang(lang));
}

/** Slugs available in a language, e.g. to check whether a translation exists. */
export async function getPostSlugs(lang: Lang): Promise<Set<string>> {
  return new Set((await getPosts(lang)).map(entrySlug));
}

export async function getPageSlugs(lang: Lang): Promise<Set<string>> {
  return new Set((await getPages(lang)).map(entrySlug));
}

export async function getTags(lang: Lang): Promise<string[]> {
  const tags = new Set<string>();
  for (const post of await getPosts(lang)) {
    for (const tag of post.data.tags ?? []) tags.add(tag);
  }
  return [...tags];
}

/* ---- getStaticPaths helpers shared by src/pages/* and src/pages/en/* ---- */

export async function getPostPaths(lang: Lang) {
  return (await getPosts(lang)).map((post) => ({
    params: { slug: entrySlug(post) },
    props: { post },
  }));
}

export async function getPagePaths(lang: Lang) {
  return (await getPages(lang)).map((page) => ({
    params: { slug: entrySlug(page) },
    props: { page },
  }));
}

export async function getTagPaths(lang: Lang) {
  return (await getTags(lang)).map((tag) => ({
    params: { tag },
    props: { tag },
  }));
}
