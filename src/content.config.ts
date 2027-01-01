import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      order: z.number(),
      subtitle: z.string(),
      introduction: z.string(),
      cover: image(),
      alt: z.string(),
      coverCaption: z.string(),
      figures: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string(),
            wide: z.boolean().optional(),
          }),
        )
        .default([]),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    introduction: z.string().optional(),
  }),
});

export const collections = { projects, blog };
