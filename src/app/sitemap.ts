import type { MetadataRoute } from "next";
import { site, pages } from "@/content/site";
import { services } from "@/content/services";
import { articles } from "@/content/articles";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...Object.keys(pages),
    ...services.map((s) => "services/" + s.slug),
    ...articles.map((a) => "insights/" + a.slug),
  ].map((path) => ({ url: site.origin + "/" + path }));
}
