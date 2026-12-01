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

// Each bookmark lives in src/content/bookmarks/<slug>.md. The body is my summary.
const bookmarks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/bookmarks" }),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    source: z.string(),
    type: z.enum(["video", "article", "link"]),
    duration: z.string().optional(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { til, bookmarks };
