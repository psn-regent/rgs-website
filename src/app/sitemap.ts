import type { MetadataRoute } from "next";
import { site, pages } from "@/content/site";
import { services } from "@/content/services";
import { readingList } from "@/lib/publications";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await readingList();
  return [
    "",
    ...Object.keys(pages),
    ...services.map((s) => "services/" + s.slug),
    ...articles.map((a) => "insights/" + a.slug),
  ].map((path) => ({ url: site.origin + "/" + path }));
}
