import { database } from "./database.mts";
import { articles, type Article } from "@/content/articles";
export type Entry = Article & {
  id: number;
  kind: "article" | "job";
  published: number;
  closing: string;
  revision: number;
};
export async function publishedArticles(): Promise<Article[]> {
  const saved = await database()
    ?.all<Article>(
      "SELECT slug,title,category,description,body,image FROM entries WHERE kind='article' AND published=1 ORDER BY modified DESC,id DESC",
    )
    .catch(() => {
      console.error(
        "Unable to load staff articles. Serving the built-in guides.",
      );
      return [];
    });
  return [...(saved ?? []), ...articles];
}
export async function publicArticle(slug: string) {
  return (
    articles.find((article) => article.slug === slug) ??
    database()?.get<Article>(
      "SELECT slug,title,category,description,body,image FROM entries WHERE kind='article' AND published=1 AND slug=?",
      slug,
    )
  );
}
