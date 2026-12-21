import { site } from "@/content/site";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/studio" },
    sitemap: site.origin + "/sitemap.xml",
  };
}
