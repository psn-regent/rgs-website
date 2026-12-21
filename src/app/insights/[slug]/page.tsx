import { notFound } from "next/navigation";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import { publicArticle } from "@/lib/publishing";
import { site } from "@/content/site";
import { Crumbs, Art, Enquire } from "@/components/ui";
import { meta, provider, Schema } from "@/lib/seo";
async function read(params: Promise<{ slug: string }>) {
  await connection();
  return publicArticle((await params).slug) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">) {
  const a = await read(params);
  return meta("/insights/" + a.slug, a, a.image, "article");
}
export default async function Article({
  params,
}: PageProps<"/insights/[slug]">) {
  const a = await read(params);
  const path = "/insights/" + a.slug;
  return (
    <>
      <Schema
        data={{
          "@type": "Article",
          headline: a.title,
          description: a.description,
          author: provider,
          publisher: provider,
          mainEntityOfPage: site.origin + path,
          image: site.origin + "/art/" + a.image + ".webp",
        }}
      />
      <article>
        <div className="tint inner-head">
          <div className="wrap">
            <Crumbs
              items={[
                ["Insights", "/insights"],
                [a.category, path],
              ]}
            />
            <div className="inside-head detail">
              <div>
                <p className="kicker">{a.category}</p>
                <h1>{a.title}</h1>
                <p className="lead">{a.description}</p>
              </div>
              <Art image={a.image} priority />
            </div>
          </div>
        </div>
        <div className="wrap section article prose-page">
          {a.body
            .split(/\r?\n\s*\r?\n/)
            .map((part, i) =>
              part.startsWith("## ") ? (
                <h2 key={i}>{part.slice(3)}</h2>
              ) : (
                <p key={i}>{part}</p>
              ),
            )}
          <Link className="text-link" href="/insights">
            All insights <ArrowRight size={18} />
          </Link>
        </div>
      </article>
      <Enquire />
    </>
  );
}
