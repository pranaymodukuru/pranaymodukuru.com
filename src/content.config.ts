import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One Markdown file per guide. The file name is the public URL
// (/guides/<file-name>), so don't rename a file once its link has been shared.
const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    // Portrait picture shown next to the title, served from /public
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
    // 1200x630 link preview, served from /public
    ogImage: z.string().optional(),
    // Main button under the title, e.g. a jump to the prompt
    cta: z.object({ label: z.string(), href: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
