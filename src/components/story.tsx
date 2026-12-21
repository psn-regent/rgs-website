import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, ArrowLeft } from "lucide-react";
import { site } from "@/content/site";
import type { Article } from "@/content/articles";
import { Crumbs } from "./ui";
import css from "./story.module.css";

export function Story({
  article: a,
  related,
}: {
  article: Article;
  related: { slug: string; name: string }[];
}) {
  const paragraphs = a.body.trim().split(/\r?\n\s*\r?\n/);
  const headings = paragraphs.flatMap((part, i) =>
    part.startsWith("## ") ? [{ id: "part-" + i, title: part.slice(3) }] : [],
  );
  const minutes = Math.ceil(a.body.split(/\s+/).length / 220);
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
                <strong>{site.name}</strong>
                <span>
                  <Clock3 size={16} aria-hidden />
                  {minutes} min read
                </span>
              </div>
            </div>
            <div className={css.cover}>
              <Image
                alt=""
                src={"/art/" + a.image + ".webp"}
                width={1024}
                height={650}
                unoptimized
                priority
                className={a.image.startsWith("story-") ? css.photo : css.glass}
              />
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
            {paragraphs.map((part, i) =>
              part.startsWith("## ") ? (
                <div id={"part-" + i} className="guide-heading" key={i}>
                  <h2>{part.slice(3)}</h2>
                </div>
              ) : (
                <p key={i}>{part}</p>
              ),
            )}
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
