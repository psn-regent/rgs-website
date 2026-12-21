import { database } from "./database.mts";
import { articles, type Article } from "@/content/articles";
export type Entry = Article & {
  id: number;
  kind: "article" | "job";
  published: number;
  closing: string;
  revision: number;
};
export function publishedArticles(): Article[] {
  const saved = database()
    ?.prepare(
      "SELECT slug,title,category,description,body,image FROM entries WHERE kind='article' AND published=1 ORDER BY modified DESC,id DESC",
    )
    .all() as Article[] | undefined;
  return [...(saved ?? []), ...articles];
}
export function publicArticle(slug: string) {
  return publishedArticles().find((a) => a.slug === slug);
}
