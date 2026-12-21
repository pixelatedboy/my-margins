import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Content is organised per language:
//   src/content/post/fa/<slug>.md   src/content/post/en/<slug>.md
//   src/content/page/fa/<slug>.md   src/content/page/en/<slug>.md
// Entry ids become "<lang>/<slug>" (see src/i18n/content.ts for helpers).
const stripExtension = ({ entry }: { entry: string }) =>
  entry.replace(/\.(md|mdx)$/, '');

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/post',
    generateId: stripExtension,
  }),
  schema: ({ image }) => z.object({
    id: z.string().optional(),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional(),
    image: image().optional(),
    author: z.string().optional(),
    toc: z.boolean().default(false),
  }),
});

const page = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/page',
    generateId: stripExtension,
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    image: image().optional(),
    author: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { blog, page };
