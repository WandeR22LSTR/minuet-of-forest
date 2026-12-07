import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

// Work in progress (src/components/WorkInProgress.astro). A page with `status: wip` is built and
// linked, and shows the "in progress" block; `content: hide` (the default) keeps its body off the
// page until it's ready, `show` puts it under the block. `status: live` (the default) removes the
// block. Drafts (`draft: true`) are still left out of the build altogether.
const wipFields = {
  status: z.enum(["wip", "live"]).default("live"),
  wip: z
    .object({
      blurb: z.string().optional(),
      links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
      eta: z.string().optional(),
      content: z.enum(["hide", "show"]).optional(),
    })
    .optional(),
};

// Project docs written during development with Claude Code (not by Luca) carry `devText: true`,
// which puts a small note at the top of the page (copy.yaml `devtext.note`).
const devText = { devText: z.boolean().default(false) };

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema({ extend: z.object({ ...wipFields, ...devText }) }) }),
  pages: defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/pages" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      draft: z.boolean().default(false),
      updated: z.coerce.date().optional(),
      ...wipFields,
    }),
  }),
  // Japanese section pages: one Markdown file per page, at /japanese/<name>/.
  japanese: defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/japanese" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      draft: z.boolean().default(false),
      updated: z.coerce.date().optional(),
      ...wipFields,
    }),
  }),
  // Capstone progress log: one file per entry, YYYY-MM-DD-slug.md (README.md is skipped).
  capstoneLog: defineCollection({
    loader: glob({ pattern: "[0-9]*.md", base: "./src/content/capstone-log" }),
    schema: z.object({
      date: z.coerce.date(),
      title: z.string(),
      milestone: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
  }),
};
