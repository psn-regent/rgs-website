import type { MetadataRoute } from "next";
import { site, pages } from "@/content/site";
import { services } from "@/content/services";
import { publishedArticles } from "@/lib/publishing";
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...Object.keys(pages),
    ...services.map((s) => "services/" + s.slug),
    ...publishedArticles().map((a) => "insights/" + a.slug),
  ].map((path) => ({ url: site.origin + "/" + path }));
}
