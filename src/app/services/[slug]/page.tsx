import { Brief } from "@/components/brief";
import { pilots } from "@/content/pilots";
import { articles } from "@/content/articles";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Plus, ArrowRight } from "lucide-react";
import { Crumbs, Art, Enquire } from "@/components/ui";
import { services, serviceBySlug } from "@/content/services";
import { number, site } from "@/content/site";
import { meta, Schema, provider } from "@/lib/seo";
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
async function get(params: Promise<{ slug: string }>) {
  return serviceBySlug((await params).slug) ?? notFound();
}
export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">) {
  const s = await get(params);
  return meta("/services/" + s.slug, s, s.image);
}
export default async function Detail({
  params,
}: PageProps<"/services/[slug]">) {
  const s = await get(params);
  const pilot = pilots[s.slug];
  const guide = articles.find((a) => a.slug === pilot.guide)!;
  const path = "/services/" + s.slug;
  const related = serviceBySlug(s.related)!;
  return (
    <>
      <Schema
        data={{
          "@type": "Service",
          name: s.h1,
          url: site.origin + path,
          description: s.description,
          provider,
        }}
      />
      <section className="tint inner-head">
        <div className="wrap">
          <Crumbs
            items={[
              ["Services", "/services"],
              [s.name, path],
            ]}
          />
          <div className="inside-head detail">
            <div>
              <h1>{s.h1}</h1>
              <p className="lead">{s.intro}</p>
              <Link
                href={"/contact?service=" + encodeURIComponent(s.name)}
                className="pill"
              >
                Talk to our team <ArrowUpRight />
              </Link>
            </div>
            <Art image={s.image} priority />
          </div>
        </div>
      </section>
      <section className="wrap section split example" data-reveal>
        <div>
          <p className="kicker">In practice</p>
          <h2>{s.example[0]}</h2>
        </div>
        <p>{s.example[1]}</p>
      </section>
      <section className="tint">
        <div className="wrap section">
          <h2>How we can help</h2>
          <div className="scope">
            {s.scope.map(([title, body], i) => (
              <div key={title} data-reveal>
                <span className="index">{number(i)}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="night">
        <div className="wrap section split pilot">
          <section data-reveal>
            <p className="kicker">A possible first project</p>
            <h2>{pilot.title}</h2>
            <p>{pilot.trial}</p>
            <h3>What to review together</h3>
            <p>{pilot.review}</p>
          </section>
          <Brief key={s.slug} service={s.name} priorities={pilot.priorities} />
        </div>
      </div>
      <div className="wrap section split questions">
        <section data-reveal>
          <p className="kicker">Getting started</p>
          <h2>Our first conversation</h2>
          <p>{s.handover}</p>
          <div className="guide">
            <p className="kicker">Related guide</p>
            <Link className="text-link" href={"/insights/" + guide.slug}>
              {guide.title}
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </section>
        <section data-reveal>
          <h2>Common questions</h2>
          {s.faq.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      </div>
      <div className="wrap related flex justify-between flex-wrap gap-4">
        <Link className="text-link" href="/services">
          All services <ArrowRight size={18} />
        </Link>
        <Link className="text-link" href={"/services/" + s.related}>
          Related service · {related.name} <ArrowUpRight size={18} />
        </Link>
      </div>
      <Enquire service={s.name} />
    </>
  );
}
