import Link from "next/link";
import { Suspense } from "react";
import { readingList } from "@/lib/publications";
import { Journey, Explorer } from "@/components/explorers";
import { Approach, PostGrid, Questions } from "@/components/chapters";
import { articles } from "@/content/articles";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { home, number } from "@/content/site";
import { services } from "@/content/services";
import { Art, Enquire } from "@/components/ui";
import { Hero } from "@/components/hero";
import { ServiceStatement } from "@/components/service-statement";
import { meta } from "@/lib/seo";
export const metadata = meta("/", home, home.slides[0].image);
async function RecentInsights() {
  const posts = await readingList();
  return <PostGrid posts={posts.slice(0, 3)} home />;
}
export default function Home() {
  return (
    <>
      <Hero />
      <Journey />
      <Explorer />
      <section className="section wrap" id="services" aria-labelledby="what">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker">Our services</p>
            <h2 id="what">{home.servicesHeading}</h2>
          </div>
          <Link href="/services" className="text-link">
            View all services <ArrowRight size={20} />
          </Link>
        </div>
        <div>
          {services.map((s, i) => (
            <section key={s.slug} className="service-band" data-reveal>
              <Link href={"/services/" + s.slug}>
                <span className="index" aria-hidden="true">
                  {number(i)}
                </span>
                <Art image={s.image} />
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <span className="circle">
                  <ArrowUpRight />
                </span>
              </Link>
            </section>
          ))}
        </div>
      </section>
      <ServiceStatement {...home.serviceStatement} />
      <Approach />
      <section className="wrap section">
        <div className="section-top">
          <div>
            <p className="kicker">Insights</p>
            <h2>
              Notes from <em className="editorial">the work.</em>
            </h2>
          </div>
          <Link className="text-link" href="/insights">
            Browse all insights <ArrowRight size={20} />
          </Link>
        </div>
        <Suspense fallback={<PostGrid posts={articles.slice(0, 3)} home />}>
          <RecentInsights />
        </Suspense>
      </section>
      <div className="border-t border-[#c8d9e5]">
        <Questions
          label="Common questions"
          heading="Before we work together"
          intro="You can come to us with a problem before you’ve decided what to buy. Pick one recent example and walk us through what happened, from the first request to the final reply."
          example={[
            "What counts as a faster reply?",
            "A buyer asks for a price on Monday. An automatic email arrives in seconds, but the quote takes until Thursday. We’d trace where the request waited and measure the time until the buyer had a price they could act on.",
          ]}
          items={[
            [
              "What happens after we get in touch?",
              "We’ll ask who handles the work, how often the problem occurs and what you’ve already tried. Together we’ll identify a first task, who needs to be involved and how you’ll judge the result.",
            ],
            [
              "Do you work outside education?",
              "Yes. Our IT, web development, marketing, data management, customer support and outsourcing services are available across industries. We also specialise in student management systems, learning platforms and admissions for education providers.",
            ],
            [
              "Can we start with one task?",
              "Choose one part of the customer journey, such as a quote request. We’ll follow it through your website, inbox and first reply, then agree the smallest change worth testing.",
            ],
            [
              "Can you work around UK business hours?",
              "Yes. We agree a daily window in UK local time for calls and decisions, and plan for the seasonal clock changes.",
            ],
            [
              "Do we have to change our systems?",
              "Start with the software your team already uses. We can map the existing process, check what your suppliers allow and identify where a configuration change or a clearer set of instructions would help.",
            ],
            [
              "What should we share for a first conversation?",
              "A public web page, a blank checklist or an invented example is enough. Please leave personal records, account details and live documents out of the enquiry.",
            ],
            [
              "How do we compare the cost of different options?",
              "Give us an approximate monthly volume, the busiest period and the hours you need covered. We can then separate the work needed to get started from the support you would need each month.",
            ],
          ]}
        />
      </div>
      <Enquire />
    </>
  );
}
