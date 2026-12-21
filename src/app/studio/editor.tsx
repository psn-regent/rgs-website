"use client";
import {
  useActionState,
  useState,
  useRef,
  useEffect,
  type ChangeEvent,
} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Eye,
  Save,
  ArrowUpRight,
  ChevronDown,
  CheckCircle2,
  Circle,
  Clock3,
  X,
  BookOpen,
  Image as ImageIcon,
  Search,
  PanelRight,
} from "lucide-react";
import {
  readStory,
  slugFor,
  stats,
  layoutIssue,
  type DocumentBody,
} from "@/lib/story";
import type { Entry } from "@/lib/publishing";
import { Story, type Related } from "@/components/story";
import { covers } from "@/content/covers";
import { site } from "@/content/site";
import { save } from "./actions";
import css from "./editor.module.css";
import ui from "./studio.module.css";
const Writer = dynamic(() => import("./writer"), {
  ssr: false,
  loading: () => <p role="status">Opening editor…</p>,
});

export function Editor({
  entry,
  services,
}: {
  entry?: Entry;
  services: Related[];
}) {
  const [message, submit, pending] = useActionState(save, "");
  const [initial] = useState(() => readStory(entry?.body ?? ""));
  const [fields, change] = useState(() => ({
    title: entry?.title ?? "",
    slug: entry?.slug ?? "",
    description: entry?.description ?? "",
    category: entry?.category ?? "",
    image: entry?.image ?? covers[0].id,
    author: initial.author,
    seoTitle: initial.seoTitle,
    seoDescription: initial.seoDescription,
    service: initial.service,
  }));
  const [doc, setDoc] = useState(initial.doc);
  const [invalid, setInvalid] = useState(false);
  const [dirty, setDirty] = useState(false);
  const manual = useRef(!!entry);
  const modal = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState(false);
  const [warning, warn] = useState("");
  const alert = useRef<HTMLParagraphElement>(null);
  const story = {
    ...initial,
    doc,
    author: fields.author,
    seoTitle: fields.seoTitle,
    seoDescription: fields.seoDescription,
    service: fields.service,
  };
  const encoded = JSON.stringify(story);
  const { words, minutes } = stats(doc);
  const { title, slug, description, category, image } = fields;
  const issue = layoutIssue(doc);
  const contentError = invalid
    ? "Clear unsupported formatting or links and keep the article under 500 blocks."
    : encoded.length > 250000
      ? "This article is too long. Shorten the body or remove some formatting."
      : "";
  const error = warning || message;
  const rules = [
    [!!title.trim() && !!slug, "Headline and web address"],
    [!!category.trim() && !!description.trim(), "Topic and summary"],
    [!issue && !contentError, "Introduction and sections"],
  ] as const;
  function update(next?: DocumentBody) {
    setInvalid(!next);
    if (next) setDoc(next);
    setDirty(true);
    warn("");
  }
  function field(name: keyof typeof fields) {
    return {
      name,
      value: fields[name],
      onChange: (
        e: ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => {
        setDirty(true);
        warn("");
        const value = e.target.value;
        if (name === "slug") manual.current = !!value;
        change({
          ...fields,
          [name]: value,
          ...(name === "title" && !manual.current
            ? { slug: slugFor(value) }
            : {}),
        });
      },
    };
  }
  useEffect(() => {
    if (!dirty || pending) return;
    function protect(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    function links(e: MouseEvent) {
      const link = (e.target as Element).closest("a");
      if (
        link &&
        !modal.current?.open &&
        !link.getAttribute("href")?.startsWith("#") &&
        !e.metaKey &&
        !e.ctrlKey &&
        !window.confirm("Leave without saving this article?")
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
    window.addEventListener("beforeunload", protect);
    document.addEventListener("click", links, true);
    return () => {
      window.removeEventListener("beforeunload", protect);
      document.removeEventListener("click", links, true);
    };
  }, [dirty, pending]);
  useEffect(() => {
    if (error && !pending) alert.current?.focus();
  }, [error, pending]);
  function openPreview() {
    if (contentError) {
      warn(contentError);
      return;
    }
    setPreview(true);
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }
  return (
    <>
      <form
        className={css.editor}
        action={submit}
        onSubmit={(e) => {
          const button = (e.nativeEvent as SubmitEvent).submitter;
          const publish = button?.getAttribute("value") === "publish";
          if (!button || pending) {
            e.preventDefault();
            return;
          }
          const problem =
            contentError ||
            (!title.trim()
              ? "Add a headline."
              : !slug
                ? "Choose a web address."
                : publish
                  ? !category.trim() || !description.trim()
                    ? "Add a topic and summary before publishing."
                    : issue
                  : "");
          if (problem) {
            e.preventDefault();
            warn(problem);
            alert.current?.focus();
            return;
          }
          if (
            !publish &&
            entry?.published &&
            !window.confirm(
              "Remove this article from Insights and save it as a private draft?",
            )
          )
            e.preventDefault();
        }}
      >
        <input type="hidden" name="id" value={entry?.id ?? 0} />
        <input type="hidden" name="kind" value="article" />
        <input type="hidden" name="revision" value={entry?.revision ?? 0} />
        <input type="hidden" name="body" value={encoded} />
        <input type="hidden" name="image" value={image} />
        <div className={ui.desk + " " + css.desk}>
          <div>
            <Link href="/studio">
              <ArrowLeft size={17} aria-hidden />
              Back to all entries
            </Link>
            <h1>
              {entry ? "Edit" : "New"} <em className="editorial">article</em>
            </h1>
          </div>
          <div className={css.commands}>
            <button
              type="button"
              className={ui.secondary}
              onClick={openPreview}
            >
              <Eye size={18} aria-hidden />
              Preview
            </button>
            <button
              type="submit"
              name="action"
              value="draft"
              className={ui.secondary}
              disabled={pending}
            >
              <Save size={17} aria-hidden />
              {entry?.published ? "Unpublish and save draft" : "Save draft"}
            </button>
            <button
              type="submit"
              name="action"
              value="publish"
              className={ui.primary}
              disabled={pending}
            >
              {pending
                ? "Saving…"
                : entry?.published
                  ? "Publish changes"
                  : "Publish"}
              <ArrowUpRight size={19} aria-hidden />
            </button>
          </div>
        </div>
        <p role="alert" tabIndex={-1} ref={alert} className={css.warning}>
          {pending ? "" : error}
        </p>
        <div className={css.split}>
          <section className={ui.panel + " " + css.main}>
            <div className={css.line}>
              <span className={entry?.published ? ui.live : ui.draft}>
                {entry?.published ? "Published" : "Draft"}
              </span>
              <span>
                {dirty ? "Unsaved changes" : entry ? "Saved" : "Not saved"}
              </span>
              <span>
                <Clock3 size={16} aria-hidden />
                {words} {words === 1 ? "word" : "words"} · {minutes} min read
              </span>
            </div>
            <label className={css.headline}>
              Headline (H1)
              <textarea
                placeholder="Give your article a headline"
                {...field("title")}
                rows={2}
                maxLength={120}
                required
              />
            </label>
            <label>
              Summary <small>{description.length} / 200</small>
              <textarea
                placeholder="What will readers learn?"
                {...field("description")}
                maxLength={200}
                rows={3}
              />
            </label>
            <div className={css.line}>
              <h2>Article body</h2>
            </div>
            <p className={css.hint}>
              Start with a short introduction. Use H2 for sections and H3 for
              subheadings.
            </p>
            <Writer doc={initial.doc} update={update} />
            <div className={css.line}>
              <BookOpen size={18} aria-hidden />
              <span>Contents and reading time update automatically.</span>
            </div>
          </section>
          <aside aria-label="Publishing settings" className={css.settings}>
            <section className={ui.panel}>
              <h2>
                <PanelRight size={20} aria-hidden />
                Article details
              </h2>
              <label>
                Topic
                <input
                  {...field("category")}
                  maxLength={120}
                  placeholder="e.g. Managed IT"
                />
              </label>
              <label>
                Author <small>Optional</small>
                <input
                  {...field("author")}
                  maxLength={80}
                  placeholder={site.name}
                />
              </label>
              <label>
                Web address after /insights/
                <input
                  {...field("slug")}
                  readOnly={!!entry}
                  required
                  maxLength={85}
                  pattern="[a-z0-9]+(-[a-z0-9]+)*"
                  placeholder="your-article"
                  title="Use lower-case letters, numbers and single hyphens."
                />
              </label>
              <p className={css.hint}>
                The address is fixed after the first save.
              </p>
              <label>
                Related service
                <select {...field("service")}>
                  <option value="">None</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            </section>
            <section className={ui.panel}>
              <h2>
                <ImageIcon size={20} aria-hidden />
                Cover image
              </h2>
              <Image
                className={image.startsWith("story-") ? css.photo : css.glass}
                src={"/art/" + image + ".webp"}
                width={500}
                height={255}
                alt=""
                unoptimized
              />
              <label>
                Choose artwork
                <select {...field("image")}>
                  {covers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </section>
            <details name="editor-settings" className={ui.panel}>
              <summary>
                <Search size={19} aria-hidden />
                Search preview
                <ChevronDown size={20} aria-hidden />
              </summary>
              <p className={css.hint}>
                Leave both fields blank to use the headline and summary.
              </p>
              <label>
                SEO title <small>{fields.seoTitle.length} / 120</small>
                <input
                  {...field("seoTitle")}
                  maxLength={120}
                  placeholder={title}
                />
              </label>
              <label>
                Meta description{" "}
                <small>{fields.seoDescription.length} / 200</small>
                <textarea
                  {...field("seoDescription")}
                  maxLength={200}
                  rows={4}
                  placeholder={description}
                />
              </label>
              <div className={css.snippet}>
                <small>
                  {site.origin}/insights/{slug}
                </small>
                <strong>
                  {fields.seoTitle.trim() || title || "Article title"} |{" "}
                  {site.name}
                </strong>
                <p>
                  {fields.seoDescription.trim() ||
                    description ||
                    "Your article summary will appear here."}
                </p>
              </div>
            </details>
            <section className={ui.panel}>
              <h2>Before you publish</h2>
              <ul className={css.rules}>
                {rules.map(([valid, name]) => (
                  <li key={name}>
                    {valid ? (
                      <CheckCircle2 aria-hidden size={18} />
                    ) : (
                      <Circle size={18} aria-hidden />
                    )}
                    <span className="sr-only">
                      {valid ? "Complete" : "To do"}{" "}
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
              {(contentError || issue) && (
                <p className={css.hint}>{contentError || issue}</p>
              )}
              <button
                type="button"
                className={ui.secondary}
                onClick={openPreview}
              >
                <Eye aria-hidden size={18} />
                Preview article
              </button>
            </section>
          </aside>
        </div>
      </form>
      <dialog
        ref={modal}
        aria-label="Article preview"
        className={css.preview}
        onClose={() => setPreview(false)}
      >
        <div className={css.previewBar}>
          Article preview
          <button type="button" onClick={() => modal.current?.close()}>
            <X size={20} aria-hidden />
            Back to editing
          </button>
        </div>
        {preview && (
          <div
            onClickCapture={(e) => {
              const anchor = (e.target as Element).closest("a");
              if (!anchor) return;
              e.preventDefault();
              e.stopPropagation();
              if (/^#part-\d+$/.test(anchor.getAttribute("href") ?? ""))
                modal.current?.querySelector(anchor.hash)?.scrollIntoView();
            }}
          >
            <Story
              preview
              article={{
                title: title || "Your headline",
                slug,
                category: category || "Topic",
                description: description || "Your summary",
                image,
              }}
              story={{
                ...story,
                publishedAt: story.publishedAt ?? new Date().toISOString(),
              }}
              related={services.filter((s) => s.slug === fields.service)}
              crumbs={
                <p className={css.crumb}>
                  Home　›　Insights　›　{category || "Topic"}
                </p>
              }
            />
          </div>
        )}
      </dialog>
    </>
  );
}
