import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const specials = defineCollection({
  loader: glob({ pattern: "**/index.md", base: "./content/specials" }),
  schema: ({ image }) =>
    z.object({
      date: z.coerce.date(),
      title: z.string(),
      description: z.string().optional(),
      tags: z.array(z.string()).optional(),
      cover: image(),
    }),
});

export const collections = { specials };
