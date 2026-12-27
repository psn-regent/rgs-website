import { ClientWork } from "./client-work";
import { Opening, Example, Capabilities } from "./chapters";
import { Development } from "./studio";
import { Technology } from "./technology";
import { PlatformSupport } from "./platforms";
import { Brief } from "@/components/brief";
import { pilots } from "@/content/pilots";
import { delivery } from "@/content/delivery";
import { Delivery } from "./delivery";
import { Review } from "./review";
import { articles } from "@/content/articles";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { AccordionItem } from "@/components/accordion-item";
import { Enquire } from "@/components/ui";
import { services, serviceBySlug } from "@/content/services";
import { site } from "@/content/site";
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
  const practice = delivery[s.layout];
  const guide = articles.find((a) => a.slug === pilot.guide)!;
  const path = "/services/" + s.slug;
  const scopeFirst = [
    "platforms",
    "admissions",
    "it",
    "campus-support",
  ].includes(s.layout);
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
      <div className={"service-page service-" + s.layout}>
        <Opening s={s} />
        {s.layout === "web" && <Development />}
        {scopeFirst ? <Capabilities s={s} /> : <Example s={s} />}
        <PlatformSupport layout={s.layout} />
        {scopeFirst ? <Example s={s} /> : <Capabilities s={s} />}
        {s.layout === "web" && <Technology />}
        <ClientWork layout={s.layout} />
        <Delivery practice={practice} />
        <div
          className={
            ["records", "web", "campus-support"].includes(s.layout)
              ? "bright-pilot"
              : "night"
          }
        >
          <div className="wrap section split pilot">
            <section data-reveal>
              <p className="kicker">A possible first project</p>
              <h2>{pilot.title}</h2>
              <p>{pilot.trial}</p>
              <h3>What to review together</h3>
              <p>{pilot.review}</p>
              <div className="field-note">
                <h3>One more test</h3>
                <p>{pilot.challenge}</p>
              </div>
            </section>
            <Brief
              key={s.slug}
              service={s.name}
              priorities={pilot.priorities}
            />
          </div>
        </div>

        <Review key={s.slug} review={practice.review} />
        <div className="wrap section split questions">
          <section data-reveal>
            <p className="kicker">Getting started</p>
            <h2>Our first conversation</h2>
            <p>{s.handover}</p>
            <div className="guide">
              <p className="kicker">Related guide</p>
              <p>{guide.description}</p>
              <Link className="text-link" href={"/insights/" + guide.slug}>
                {guide.title}
                <ArrowUpRight size={20} />
              </Link>
            </div>
          </section>
          <section data-reveal>
            <h2>Common questions</h2>
            {s.faq.map(([question, answer]) => (
              <AccordionItem key={question} label={question}>
                <p>{answer}</p>
              </AccordionItem>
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
      </div>
      <Enquire service={s.name} />
    </>
  );
}
