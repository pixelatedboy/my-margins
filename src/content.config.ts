import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/post' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    author: z.string().optional(),
  }),
});

const page = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/page',
  }),
  schema: z.object({
    title: z.string(),
    image: z.string().optional(),
    author: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { blog, page };
