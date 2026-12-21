import { z } from "zod";

export function isArticleLink(value: string) {
  if (!value || value.length > 2048 || /[\s\\\u0000-\u001f]/.test(value))
    return false;
  if (/^\/(?!\/)/.test(value)) return true;
  try {
    const url = new URL(value);
    return /^https:\/\//i.test(value) && !url.username && !url.password;
  } catch {
    return false;
  }
}

// Only the content and formatting used by the public template survive a paste.
const mark = z.discriminatedUnion("type", [
  z.object({ type: z.literal("bold") }),
  z.object({ type: z.literal("italic") }),
  z.object({
    type: z.literal("link"),
    attrs: z.object({ href: z.string().refine(isArticleLink) }),
  }),
]);
const inline = z
  .array(
    z.discriminatedUnion("type", [
      z.object({
        type: z.literal("text"),
        text: z.string().min(1),
        marks: z.array(mark).max(3).optional(),
      }),
      z.object({ type: z.literal("hardBreak") }),
    ]),
  )
  .optional();
const paragraph = z.object({ type: z.literal("paragraph"), content: inline });
const items = z
  .array(
    z.object({
      type: z.literal("listItem"),
      content: z.array(paragraph).length(1),
    }),
  )
  .min(1);
const block = z.discriminatedUnion("type", [
  paragraph,
  z.object({
    type: z.literal("heading"),
    attrs: z.object({ level: z.union([z.literal(2), z.literal(3)]) }),
    content: inline,
  }),
  z.object({
    type: z.literal("blockquote"),
    content: z.array(paragraph).min(1),
  }),
  z.object({ type: z.literal("bulletList"), content: items }),
  z.object({ type: z.literal("orderedList"), content: items }),
]);
export const documentSchema = z.object({
  type: z.literal("doc"),
  content: z.array(block).min(1).max(500),
});
export type DocumentBody = z.infer<typeof documentSchema>;
export type Block = DocumentBody["content"][number];
export type Line =
  z.infer<typeof paragraph> | Extract<Block, { type: "heading" }>;
export const storySchema = z.object({
  doc: documentSchema,
  author: z.string().trim().max(80),
  service: z.string().max(100),
  seoTitle: z.string().trim().max(120),
  seoDescription: z.string().trim().max(200),
  publishedAt: z.iso.datetime().optional(),
});
export type StoryData = z.infer<typeof storySchema>;
const prefix = "rgs:article:1\n";
export function encodeStory(story: StoryData) {
  return prefix + JSON.stringify(story);
}
export function readStory(body: string): StoryData {
  if (body.startsWith(prefix))
    return storySchema.parse(JSON.parse(body.slice(prefix.length)));
  // Existing guides and pre-Studio articles stay readable without a database migration.
  const content: Block[] = body
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((part) => {
      const heading = part.startsWith("## ");
      const text = heading ? part.slice(3) : part;
      const content = text ? [{ type: "text" as const, text }] : undefined;
      return heading
        ? { type: "heading", attrs: { level: 2 }, content }
        : { type: "paragraph", content };
    });
  return {
    doc: { type: "doc", content },
    author: "",
    service: "",
    seoTitle: "",
    seoDescription: "",
  };
}
export function lineText(line: Line) {
  return (
    line.content
      ?.map((n) => (n.type === "text" ? n.text : " "))
      .join("")
      .trim() ?? ""
  );
}
export function blockText(b: Block): string {
  if (b.type === "paragraph" || b.type === "heading") return lineText(b);
  if (b.type === "blockquote") return b.content.map(lineText).join(" ").trim();
  return b.content
    .map((item) => item.content.map(lineText).join(" "))
    .join(" ")
    .trim();
}
export function stats(doc: DocumentBody) {
  const text = doc.content.map(blockText).join(" ").trim();
  const words = text ? text.split(/\s+/).length : 0;
  return { words, minutes: Math.max(1, Math.ceil(words / 220)) };
}
export function layoutIssue(doc: DocumentBody) {
  const blocks = doc.content.filter(
    (b) => b.type !== "paragraph" || lineText(b),
  );
  if (blocks[0]?.type !== "paragraph")
    return "Start the article with an introductory paragraph.";
  let sections = 0;
  for (const [i, b] of blocks.entries()) {
    if (!blockText(b))
      return "Fill in empty headings, quotes and lists or remove them.";
    if (b.type === "heading") {
      if (b.attrs.level === 2) sections++;
      else if (!sections)
        return "Add a section heading (H2) before a subheading (H3).";
      if (!blocks[i + 1] || blocks[i + 1].type === "heading")
        return "Add text beneath each heading.";
    } else if (
      (b.type === "bulletList" || b.type === "orderedList") &&
      b.content.some((item) => !lineText(item.content[0]))
    )
      return "Fill in or remove empty list items.";
  }
  return sections
    ? ""
    : "Add at least one section heading (H2) and its content.";
}
export function slugFor(title: string) {
  return title
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 85)
    .replace(/^-|-$/g, "");
}
