"use client";
import { useState } from "react";
import {
  Plus,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Search,
  PenLine,
  CircleCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import css from "./studio.module.css";
export type Row = {
  id?: number;
  title: string;
  category: string;
  slug: string;
  image: string;
  published: number;
};
const filters = ["All", "Drafts", "Published", "Built-in guides"] as const;
export function Library({ rows, notice }: { rows: Row[]; notice: string }) {
  const [filter, choose] = useState<(typeof filters)[number]>("All");
  const [term, search] = useState("");
  const [page, turn] = useState(0);
  const filtered = rows.filter(
    (r) =>
      (filter === "All" ||
        (filter === "Built-in guides"
          ? !r.id
          : filter === "Drafts"
            ? !r.published
            : r.published)) &&
      [r.title, r.category, r.slug]
        .join(" ")
        .toLowerCase()
        .includes(term.toLowerCase().trim()),
  );
  const size = 8;
  const counts = [
    rows.length,
    rows.filter((r) => !r.published).length,
    rows.filter((r) => r.published).length,
    rows.filter((r) => !r.id).length,
  ];
  return (
    <section className={css.panel}>
      <div className={css.bar}>
        <h2>
          Article library<span>.</span>
        </h2>
        <Link href="/studio?new=article" className={css.primary}>
          <Plus aria-hidden size={20} />
          New article
        </Link>
      </div>
      {(notice === "published" || notice === "draft") && (
        <p className={css.success} role="status">
          <CircleCheck size={20} aria-hidden />
          {notice === "published"
            ? "Published on the website."
            : "Saved as a private draft."}
        </p>
      )}
      <div className={css.filters}>
        <div role="group" aria-label="Filter articles">
          {filters.map((name, i) => (
            <button
              type="button"
              aria-pressed={filter === name}
              key={name}
              onClick={() => {
                choose(name);
                turn(0);
              }}
            >
              {name} <span>{counts[i]}</span>
            </button>
          ))}
        </div>
        <label>
          <Search size={19} aria-hidden />
          <input
            type="search"
            placeholder="Search articles"
            aria-label="Search articles"
            value={term}
            onChange={(e) => {
              search(e.target.value);
              turn(0);
            }}
          />
        </label>
      </div>
      <p className="sr-only" role="status">
        {filtered.length} articles
      </p>
      {filtered.slice(page * size, (page + 1) * size).map((r) => (
        <div className={css.row} key={r.slug}>
          <Image
            src={"/art/" + r.image + ".webp"}
            alt=""
            unoptimized
            width={88}
            height={62}
            className={r.image.startsWith("story-") ? css.photo : css.art}
          />
          <div>
            <Link
              className={css.articleLink}
              href={r.id ? "/studio?edit=" + r.id : "/insights/" + r.slug}
            >
              {r.title}
            </Link>
            <p>
              {r.category || "Uncategorised"}
              {!r.id && " · Built-in guide"}
            </p>
          </div>
          <span className={r.published ? css.live : css.draft}>
            {r.published ? "Published" : "Draft"}
          </span>
          <div className={css.actions}>
            {!!r.id && (
              <Link
                aria-label={"Edit " + r.title}
                title="Edit article"
                href={"/studio?edit=" + r.id}
              >
                <PenLine size={18} aria-hidden />
              </Link>
            )}
            {!!r.published && (
              <Link
                aria-label={"View " + r.title}
                title="View article"
                href={"/insights/" + r.slug}
              >
                <ArrowUpRight size={21} aria-hidden />
              </Link>
            )}
          </div>
        </div>
      ))}
      {!filtered.length && (
        <p className={css.empty}>
          {term
            ? "No matching articles. Try a different title or topic."
            : "No articles here yet."}
        </p>
      )}
      <div className={css.bottom}>
        <p>Built-in guides are read-only in Studio.</p>
        {filtered.length > size && (
          <div className={css.actions}>
            <button
              aria-label="Previous page"
              type="button"
              disabled={!page}
              onClick={() => turn(page - 1)}
            >
              <ChevronLeft size={20} aria-hidden />
            </button>
            <span aria-live="polite">
              {page + 1} / {Math.ceil(filtered.length / size)}
            </span>
            <button
              aria-label="Next page"
              type="button"
              disabled={(page + 1) * size >= filtered.length}
              onClick={() => turn(page + 1)}
            >
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
