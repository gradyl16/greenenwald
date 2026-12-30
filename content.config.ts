import { defineContentConfig, defineCollection, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: "page",
      source: "blog/**/*.md",
      schema: z.object({
        date: z.string().date(),
        updated: z.string().date().optional(),
        draft: z.boolean().default(false),
        tags: z.array(z.string()).default([]),
        readingTime: z.number().default(1),
      }),
    }),
  },
});
