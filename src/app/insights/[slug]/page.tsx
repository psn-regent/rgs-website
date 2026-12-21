import { services } from "@/content/services";
import { pilots } from "@/content/pilots";
import { notFound } from "next/navigation";
import { Story } from "@/components/story";
import { readStory } from "@/lib/story";
import { connection } from "next/server";

import { publicArticle } from "@/lib/publishing";
import { site } from "@/content/site";
import { Crumbs, Enquire } from "@/components/ui";
import { meta, provider, Schema } from "@/lib/seo";
async function read(params: Promise<{ slug: string }>) {
  await connection();
  return (await publicArticle((await params).slug)) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">) {
  const a = await read(params);
  const story = readStory(a.body);
  return meta(
    "/insights/" + a.slug,
    {
      title: story.seoTitle || a.title,
      description: story.seoDescription || a.description,
    },
    a.image,
    "article",
  );
}
export default async function Article({
  params,
}: PageProps<"/insights/[slug]">) {
  const a = await read(params);
  const story = readStory(a.body);
  const related = services.filter((s) =>
    story.service ? s.slug === story.service : pilots[s.slug].guide === a.slug,
  );
  const path = "/insights/" + a.slug;
  return (
    <>
      <Schema
        data={{
          "@type": "Article",
          headline: a.title,
          description: a.description,
          author: story.author
            ? { "@type": "Person", name: story.author }
            : provider,
          datePublished: story.publishedAt,
          articleSection: a.category,
          publisher: provider,
          mainEntityOfPage: site.origin + path,
          image: site.origin + "/art/" + a.image + ".webp",
        }}
      />
      <Story
        article={a}
        story={story}
        related={related}
        crumbs={
          <Crumbs
            items={[
              ["Insights", "/insights"],
              [a.category, path],
            ]}
          />
        }
      />
      <Enquire />
    </>
  );
}
