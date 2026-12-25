import { services } from "@/content/services";
import { pilots } from "@/content/pilots";
import { articles } from "@/content/articles";
import { publications } from "@/lib/publications";
import { notFound } from "next/navigation";
import { Story } from "@/components/story";
import { site } from "@/content/site";
import { Enquire } from "@/components/ui";
import { meta, provider, Schema } from "@/lib/seo";

async function read(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const guide = articles.find((a) => a.slug === slug);
  if (guide) return guide;
  if (slug.length > 85 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) notFound();
  const posts = await publications();
  return posts?.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">) {
  const a = await read(params);
  const seo =
    "doc" in a
      ? {
          title: a.seoTitle || a.title,
          description: a.seoDescription || a.description,
        }
      : a;
  return meta("/insights/" + a.slug, seo, a.image, "article");
}
export default async function Guide({ params }: PageProps<"/insights/[slug]">) {
  const a = await read(params);
  const related = services.filter((s) =>
    "doc" in a ? s.slug === a.service : pilots[s.slug].guide === a.slug,
  );
  return (
    <>
      <Schema
        data={{
          "@type": "Article",
          headline: a.title,
          description: a.description,
          author:
            "doc" in a && a.author
              ? { "@type": "Person", name: a.author }
              : provider,
          datePublished: "doc" in a ? a.publishedAt : undefined,
          articleSection: a.category,
          publisher: provider,
          mainEntityOfPage: site.origin + "/insights/" + a.slug,
          image: site.origin + "/art/" + a.image + ".webp",
        }}
      />
      <Story article={a} related={related} />
      <Enquire />
    </>
  );
}
