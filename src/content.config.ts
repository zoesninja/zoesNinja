import { defineCollection } from "astro:content"
import { z } from "astro/zod"
import { glob } from "astro/loaders"

const chapters = defineCollection({
  loader: glob({
    base: "./src/content/chapters",
    pattern: "*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    lang: z.enum(["en", "zh"]),
    title: z.string(),
    category: z.string(),
    slug: z.string(),
    excerpt: z.string(),
    nextSlug: z.string().nullish(),
    nextTitle: z.string().nullish(),
  }),
})

export const collections = { chapters }
