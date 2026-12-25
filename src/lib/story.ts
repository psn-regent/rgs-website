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
  z.strictObject({ type: z.literal("bold") }),
  z.strictObject({ type: z.literal("italic") }),
  z.strictObject({
    type: z.literal("link"),
    attrs: z.strictObject({ href: z.string().refine(isArticleLink) }),
  }),
]);
const inline = z
  .array(
    z.discriminatedUnion("type", [
      z.strictObject({
        type: z.literal("text"),
        text: z
          .string()
          .min(1)
          .refine((text) => !text.includes("\0")),
        marks: z.array(mark).max(3).optional(),
      }),
      z.strictObject({ type: z.literal("hardBreak") }),
    ]),
  )
  .optional();
const paragraph = z.strictObject({
  type: z.literal("paragraph"),
  content: inline,
});
const items = z
  .array(
    z.strictObject({
      type: z.literal("listItem"),
      content: z.array(paragraph).length(1),
    }),
  )
  .min(1);
const block = z.discriminatedUnion("type", [
  paragraph,
  z.strictObject({
    type: z.literal("heading"),
    attrs: z.strictObject({ level: z.union([z.literal(2), z.literal(3)]) }),
    content: inline,
  }),
  z.strictObject({
    type: z.literal("blockquote"),
    content: z.array(paragraph).min(1),
  }),
  z.strictObject({ type: z.literal("bulletList"), content: items }),
  z.strictObject({ type: z.literal("orderedList"), content: items }),
]);
export const documentSchema = z.strictObject({
  type: z.literal("doc"),
  content: z.array(block).min(1).max(500),
});
export type DocumentBody = z.infer<typeof documentSchema>;
export type Block = DocumentBody["content"][number];
export type Line =
  z.infer<typeof paragraph> | Extract<Block, { type: "heading" }>;
export function guideDocument(body: string): DocumentBody {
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
  return { type: "doc", content };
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
