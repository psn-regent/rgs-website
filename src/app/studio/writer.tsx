"use client";
import { useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { Blockquote } from "@tiptap/extension-blockquote";
import { ListItem } from "@tiptap/extension-list";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  Pilcrow,
  List,
  ListOrdered,
  Quote,
  Link2,
  Undo2,
  Redo2,
  RemoveFormatting,
  Unlink2,
  X,
  type LucideIcon,
} from "lucide-react";
import { isArticleLink, documentSchema, type DocumentBody } from "@/lib/story";
import css from "./editor.module.css";
const extensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    code: false,
    codeBlock: false,
    horizontalRule: false,
    underline: false,
    strike: false,
    listItem: false,
    blockquote: false,
    link: {
      openOnClick: false,
      autolink: false,
      linkOnPaste: false,
      isAllowedUri: isArticleLink,
    },
  }),
  ListItem.extend({ content: "paragraph" }),
  Blockquote.extend({ content: "paragraph+" }),
];

export default function Writer({
  doc,
  update,
}: {
  doc: DocumentBody;
  update: (body?: DocumentBody) => void;
}) {
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState("");
  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions,
    content: doc,
    editorProps: {
      attributes: {
        class: css.writing,
        role: "textbox",
        "aria-label": "Article body",
        "aria-multiline": "true",
        spellcheck: "true",
      },
    },
    onUpdate({ editor }) {
      update(documentSchema.safeParse(editor.getJSON()).data);
    },
  });
  if (!editor) return <p role="status">Opening editor…</p>;
  function tool(
    label: string,
    Icon: LucideIcon,
    run: () => void,
    active?: boolean,
    disabled = false,
  ) {
    return (
      <button
        type="button"
        title={label}
        aria-label={label}
        aria-pressed={active}
        disabled={disabled}
        onMouseDown={(e) => e.preventDefault()}
        onClick={run}
      >
        <Icon size={19} strokeWidth={1.9} aria-hidden />
      </button>
    );
  }
  const chain = () => editor.chain().focus();
  function apply() {
    if (!editor) return;
    const href = link?.trim() || "";
    if (!isArticleLink(href)) {
      setError("Enter an HTTPS address or an internal path such as /services.");
      return;
    }
    const cmd = chain().extendMarkRange("link");
    if (editor.state.selection.empty && !editor.isActive("link")) {
      cmd
        .insertContent({
          type: "text",
          text: href,
          marks: [{ type: "link", attrs: { href } }],
        })
        .run();
    } else cmd.setLink({ href }).run();
    setLink(null);
  }
  const inside = editor.isActive("listItem") || editor.isActive("blockquote");
  return (
    <>
      <div className={css.tools} role="group" aria-label="Article formatting">
        {tool(
          "Paragraph",
          Pilcrow,
          () => chain().clearNodes().run(),
          editor.isActive("paragraph") && !inside,
        )}
        {tool(
          "Section heading (H2)",
          Heading2,
          () => chain().toggleHeading({ level: 2 }).run(),
          editor.isActive("heading", { level: 2 }),
          inside,
        )}
        {tool(
          "Subheading (H3)",
          Heading3,
          () => chain().toggleHeading({ level: 3 }).run(),
          editor.isActive("heading", { level: 3 }),
          inside,
        )}
        <i />
        {tool(
          "Bold",
          Bold,
          () => chain().toggleBold().run(),
          editor.isActive("bold"),
        )}
        {tool(
          "Italic",
          Italic,
          () => chain().toggleItalic().run(),
          editor.isActive("italic"),
        )}
        {tool(
          "Insert or edit link",
          Link2,
          () => {
            setError("");
            setLink(editor.getAttributes("link").href || "");
          },
          editor.isActive("link"),
        )}
        {editor.isActive("link") &&
          tool("Remove link", Unlink2, () => {
            chain().extendMarkRange("link").unsetLink().run();
            setLink(null);
          })}
        <i />
        {tool(
          "Bulleted list",
          List,
          () => chain().toggleBulletList().run(),
          editor.isActive("bulletList"),
          editor.isActive("blockquote"),
        )}
        {tool(
          "Numbered list",
          ListOrdered,
          () => chain().toggleOrderedList().run(),
          editor.isActive("orderedList"),
          editor.isActive("blockquote"),
        )}
        {tool(
          "Quote",
          Quote,
          () => chain().toggleBlockquote().run(),
          editor.isActive("blockquote"),
          editor.isActive("listItem") || editor.isActive("heading"),
        )}
        <i />
        {tool("Clear formatting", RemoveFormatting, () =>
          chain().unsetAllMarks().clearNodes().run(),
        )}
        {tool(
          "Undo",
          Undo2,
          () => chain().undo().run(),
          undefined,
          !editor.can().undo(),
        )}
        {tool(
          "Redo",
          Redo2,
          () => chain().redo().run(),
          undefined,
          !editor.can().redo(),
        )}
        {link !== null && (
          <div className={css.link}>
            <input
              autoFocus
              aria-label="Link address"
              placeholder="https:// or /services"
              maxLength={2048}
              value={link}
              onChange={(e) => setLink(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  apply();
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  setLink(null);
                  editor.commands.focus();
                }
              }}
            />
            <button type="button" onClick={apply}>
              Apply
            </button>
            {tool("Cancel link", X, () => {
              setLink(null);
              editor.commands.focus();
            })}
            {error && <p role="alert">{error}</p>}
          </div>
        )}
      </div>
      <EditorContent editor={editor} />
    </>
  );
}
