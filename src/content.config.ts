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

// 全站页面开关：由 CMS 后台「全站设置」单文件维护
const settings = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: 'src/content/settings',
  }),
  schema: z.object({
    visible: z.boolean().default(true),
  }),
});

export const collections = {
  websites,
  rewards,
  settings,
};
