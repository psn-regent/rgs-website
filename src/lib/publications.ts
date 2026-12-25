import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { articles } from "@/content/articles";
import { readFeed } from "./empsure";
import { parseInsights } from "./insights";

// Use the same snapshot for metadata and the page, never across requests.
export const publications = cache(async () => {
  await connection();
  return readFeed("insights", parseInsights);
});

export async function readingList() {
  const published = await publications();
  return [...(published ?? []), ...articles].map(
    ({ slug, title, description, category, image }) => ({
      slug,
      title,
      description,
      category,
      image,
    }),
  );
}
