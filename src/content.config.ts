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

// 赞赏记录：由 CMS 后台「赞赏」目录登记，每条记录一个 md 文件
const rewards = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: 'src/content/rewards',
  }),
  schema: z.object({
    name: z.string(),
    amount: z.coerce.number(),
    date: z.coerce.date(),
  }),
});

export const collections = {
  websites,
  rewards,
};
