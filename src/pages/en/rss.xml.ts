import type { APIContext } from 'astro';
import { buildRss } from '../../i18n/rss';

export const GET = (context: APIContext) => buildRss(context, 'en');
