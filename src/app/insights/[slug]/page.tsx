import { services } from "@/content/services";
import { pilots } from "@/content/pilots";
import { articles } from "@/content/articles";
import { notFound } from "next/navigation";
import { Story } from "@/components/story";
import { site } from "@/content/site";
import { Enquire } from "@/components/ui";
import { meta, provider, Schema } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
async function read(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">) {
  const a = await read(params);
  return meta("/insights/" + a.slug, a, a.image, "article");
}
export default async function Guide({ params }: PageProps<"/insights/[slug]">) {
  const a = await read(params);
  const related = services.filter((s) => pilots[s.slug].guide === a.slug);
  return (
    <>
      <Schema
        data={{
          "@type": "Article",
          headline: a.title,
          description: a.description,
          author: provider,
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
