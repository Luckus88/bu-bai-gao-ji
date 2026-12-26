import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const websites = defineCollection({
  loader: glob({
    pattern: '**/*.md',
  base: 'src/content/websites',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.string().url(),
    category: z.string().default('在线网站'),
    icon: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    sort: z.number().default(100),
    publishedAt: z.coerce.date().optional().or(z.literal('')),
  }),
});

export const collections = {
  websites,
};
