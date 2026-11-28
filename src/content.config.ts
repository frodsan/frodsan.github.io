import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Each note lives in src/content/til/<category>/<slug>.md.
// The folder name is the URL segment. "category" is the label shown on the page.
const til = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/til" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string(),
    topic: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { til };
