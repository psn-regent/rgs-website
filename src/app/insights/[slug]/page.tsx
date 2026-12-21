import { services } from "@/content/services";
import { pilots } from "@/content/pilots";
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
  return (await publicArticle((await params).slug)) ?? notFound();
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
  const related = services.filter((s) => pilots[s.slug].guide === a.slug);
  const sections = a.body.split(/\r?\n\s*\r?\n/);
  const headings = sections.flatMap((part, i) =>
    part.startsWith("## ") ? [{ id: "part-" + i, title: part.slice(3) }] : [],
  );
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
        <div
          className={
            headings.length
              ? "wrap section catalogue"
              : "wrap section prose-page"
          }
        >
          {headings.length > 0 && (
            <nav aria-label="In this guide">
              <h2>In this guide</h2>
              {headings.map((item) => (
                <a key={item.id} href={"#" + item.id}>
                  {item.title}
                </a>
              ))}
            </nav>
          )}
          <div className="article">
            {sections.map((part, i) =>
              part.startsWith("## ") ? (
                <div id={"part-" + i} className="guide-heading" key={i}>
                  <h2>{part.slice(3)}</h2>
                </div>
              ) : (
                <p key={i}>{part}</p>
              ),
            )}
            {related.length > 0 && (
              <aside className="guide">
                <p className="kicker">Explore this work</p>
                {related.map((s) => (
                  <div key={s.slug}>
                    <Link className="text-link" href={"/services/" + s.slug}>
                      {s.name}
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                ))}
              </aside>
            )}
            <Link className="text-link" href="/insights">
              All insights <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </article>
      <Enquire />
    </>
  );
}
