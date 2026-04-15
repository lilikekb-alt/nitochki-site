import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/products' }),
	schema: z.object({
		title: z.string(),
		price: z.number(),
		image: z.string().url(),
		slug: z.string().min(1),
		description: z.string(),
		category: z.string()
	})
});

export const collections = { products };

