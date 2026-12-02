import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

const mediaLinks = defineCollection({
  loader: file("./src/data/media-links/links.json"),
  schema: ({ image }) =>
    z.object({
      alt: z.string(),
      link: z.string(),
      image: image(),
    }),
});

export const collections = { mediaLinks };
