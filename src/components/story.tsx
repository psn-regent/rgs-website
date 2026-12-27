import { Fragment, type ReactNode } from "react";
import {
  guideDocument,
  lineText,
  stats,
  type Block,
  type Line,
} from "@/lib/story";
import type { PortalArticle } from "@/lib/insights";
import Image from "next/image";
import { AnimatedArt } from "./animated-art";
import Link from "next/link";
import { ArrowUpRight, Clock3, ArrowLeft, CalendarDays } from "lucide-react";
import { site } from "@/content/site";
import type { Article } from "@/content/articles";
import { Crumbs } from "./ui";
import css from "./story.module.css";

function Inline({ line }: { line: Line }) {
  return line.content?.map((node, i) => {
    if (node.type === "hardBreak") return <br key={i} />;
    const marks = node.marks ?? [];
    let text: ReactNode = node.text;
    if (marks.some((m) => m.type === "bold")) text = <strong>{text}</strong>;
    if (marks.some((m) => m.type === "italic")) text = <em>{text}</em>;
    const link = marks.find((m) => m.type === "link");
    return link ? (
      <a key={i} href={link.attrs.href}>
        {text}
      </a>
    ) : (
      <Fragment key={i}>{text}</Fragment>
    );
  });
}
function Section({ block: b, index }: { block: Block; index: number }) {
  if (b.type === "heading") {
    return b.attrs.level === 2 ? (
      <div id={"part-" + index} className="guide-heading">
        <h2>
          <Inline line={b} />
        </h2>
      </div>
    ) : (
      <h3>
        <Inline line={b} />
      </h3>
    );
  }
  if (b.type === "paragraph")
    return lineText(b) ? (
      <p>
        <Inline line={b} />
      </p>
    ) : null;
  if (b.type === "blockquote")
    return (
      <blockquote>
        {b.content.map((line, i) => (
          <p key={i}>
            <Inline line={line} />
          </p>
        ))}
      </blockquote>
    );
  const List = b.type === "orderedList" ? "ol" : "ul";
  return (
    <List>
      {b.content.map((item, i) => (
        <li key={i}>
          <Inline line={item.content[0]} />
        </li>
      ))}
    </List>
  );
}
export function Story({
  article: a,
  related,
}: {
  article: Article | PortalArticle;
  related: { slug: string; name: string }[];
}) {
  const { doc, author, publishedAt } =
    "body" in a
      ? { doc: guideDocument(a.body), author: "", publishedAt: "" }
      : a;
  const headings = doc.content.flatMap((part, i) =>
    part.type === "heading" && part.attrs.level === 2
      ? [{ id: "part-" + i, title: lineText(part) }]
      : [],
  );
  return (
    <article className={css.story}>
      <div className={"tint " + css.intro}>
        <div className="wrap">
          <Crumbs
            items={[
              ["Insights", "/insights"],
              [a.category, "/insights/" + a.slug],
            ]}
          />
          <div className={css.heading}>
            <div>
              <p className="kicker">{a.category}</p>
              <h1 className={css.title}>{a.title}</h1>
              <p className={css.summary}>{a.description}</p>
              <div className={css.byline}>
                <strong>{author || site.name}</strong>
                {publishedAt && (
                  <time dateTime={publishedAt}>
                    <CalendarDays size={16} aria-hidden />
                    {new Date(publishedAt).toLocaleDateString("en-GB", {
                      timeZone: "UTC",
                      dateStyle: "long",
                    })}
                  </time>
                )}
                <span>
                  <Clock3 size={16} aria-hidden />
                  {stats(doc).minutes} min read
                </span>
              </div>
            </div>
            <div className={css.cover}>
              {a.image.startsWith("story-") ? (
                <Image
                  alt=""
                  src={"/art/" + a.image + ".webp"}
                  width={1024}
                  height={650}
                  unoptimized
                  priority
                  className={css.photo}
                />
              ) : (
                <AnimatedArt image={a.image} className={css.glass} priority />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className={"wrap " + css.layout}>
        {headings.length > 0 && (
          <nav aria-label="In this guide" className={css.index}>
            <h2 className="kicker">In this guide</h2>
            {headings.map((item, i) => (
              <a key={item.id} href={"#" + item.id}>
                <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </a>
            ))}
          </nav>
        )}
        <div className={css.column}>
          <div className={css.prose}>
            {doc.content.map((block, i) => (
              <Section key={i} block={block} index={i} />
            ))}
          </div>
          {related.length > 0 && (
            <aside className={css.related}>
              <p className="kicker">Related services</p>
              {related.map((s) => (
                <Link key={s.slug} href={"/services/" + s.slug}>
                  {s.name}
                  <ArrowUpRight aria-hidden size={22} />
                </Link>
              ))}
            </aside>
          )}
          <Link className="text-link" href="/insights">
            <ArrowLeft aria-hidden size={18} />
            All insights
          </Link>
        </div>
      </div>
    </article>
  );
}
