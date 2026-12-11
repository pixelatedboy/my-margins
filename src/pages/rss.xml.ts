import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
    const posts = await getCollection('blog');
    const sortedPosts = posts.sort(
        (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
    );
    
    return rss({
        title: 'حاشیه‌های من',
        description: 'روزمرگی‌های یک نوجوان عاشق برنامه‌نویسی',
        site: context.site,
        customData: '<language>fa-ir</language>',
        items: sortedPosts.map((post) => ({
            title: post.data.title,
            pubDate: post.data.date,
            description: post.data.description,
            link: `${import.meta.env.BASE_URL}${post.id}/`,
            categories: post.data.tags ?? [],
        })),
    });
}
