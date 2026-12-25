import { z } from "zod";
import { articles } from "../content/articles.ts";
import { services } from "../content/services.ts";
import { documentSchema, layoutIssue } from "./story.ts";

const reserved = new Set(articles.map((a) => a.slug));
const images = new Set([
  "story-mobile",
  "story-network",
  "story-paperwork",
  "story-atrium",
  "story-lecture",
  "story-open-day",
  ...services.map((s) => s.image),
]);
const text = (limit: number) =>
  z
    .string()
    .trim()
    .max(limit)
    .refine((s) => !s.includes("\0"));
const article = z.strictObject({
  slug: z
    .string()
    .max(85)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    .refine((s) => !reserved.has(s)),
  title: text(120).min(1),
  category: text(120).min(1),
  description: text(200).min(1),
  image: text(80).refine((id) => images.has(id)),
  author: text(80),
  service: text(100).refine(
    (slug) => !slug || services.some((s) => s.slug === slug),
  ),
  seoTitle: text(120),
  seoDescription: text(200),
  publishedAt: z.iso.datetime(),
  doc: documentSchema.refine((doc) => !layoutIssue(doc)),
});
const feed = z.strictObject({
  articles: z
    .array(article)
    .refine((list) => new Set(list.map((a) => a.slug)).size === list.length),
});
export type PortalArticle = z.infer<typeof article>;
export function parseInsights(input: unknown) {
  return feed.parse(input).articles;
}
