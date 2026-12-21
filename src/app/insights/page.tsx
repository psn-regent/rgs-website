import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import { Art, Enquire, PageHead } from "@/components/ui";
import { pages } from "@/content/site";
import { publishedArticles } from "@/lib/publishing";
import { meta } from "@/lib/seo";
export const metadata = meta("/insights", pages.insights, "learning");
export default async function Insights() {
  await connection();
  return (
    <>
      <PageHead path="/insights" label="Insights" {...pages.insights} />
      <div className="wrap section post-grid">
        {publishedArticles().map((a) => (
          <article key={a.slug} data-reveal>
            <Link href={"/insights/" + a.slug}>
              <div className="tint">
                <Art image={a.image} />
              </div>
              <p className="kicker">{a.category}</p>
              <h2>{a.title}</h2>
              <p>{a.description}</p>
              <span className="text-link">
                Read article <ArrowUpRight size={18} />
              </span>
            </Link>
          </article>
        ))}
      </div>
      <Enquire />
    </>
  );
}
