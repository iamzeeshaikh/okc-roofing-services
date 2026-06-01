import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    author: z.string().default("OKC Roofing Services"),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    keywords: z.array(z.string()),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
