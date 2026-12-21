import Link from "next/link";
import { Journey, Explorer } from "@/components/explorers";
import { Approach, PostGrid, Questions } from "@/components/chapters";
import { articles } from "@/content/articles";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { home, number } from "@/content/site";
import { services } from "@/content/services";
import { Art, Enquire } from "@/components/ui";
import { Hero } from "@/components/hero";
import { meta } from "@/lib/seo";
export const metadata = meta("/", home, "lightbook");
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
        <PostGrid posts={articles.slice(0, 3)} home />
      </section>
      <div className="border-t border-[#c8d9e5]">
        <Questions
          label="Before we start"
          heading="Questions from campus teams"
          items={[
            [
              "Can we start with a single intake?",
              "Yes. Choose one programme, a start date and the work that takes the most time. For example, we can agree a document checklist, practise a few cases and review a small queue with your admissions lead.",
            ],
            [
              "Who makes decisions about students?",
              "Your institution sets the rules and retains academic and admissions decisions. We can prepare a file, identify what is missing and route an exception to the person you nominate.",
            ],
            [
              "How would a UK team work with Kochi?",
              "We plan around your teaching day, time zone and cut-off times. A shared handover can show what moved, what needs a decision and when the applicant or student expects to hear back.",
            ],
            [
              "Do we have to change our systems?",
              "Start with the software your team already uses. We can map the existing process, check what your suppliers allow and identify where a configuration change or a clearer set of instructions would help.",
            ],
            [
              "What should we share for a first conversation?",
              "A public course link, a blank checklist or an invented example is enough. Please leave personal records, account details and live documents out of the enquiry.",
            ],
          ]}
        />
      </div>
      <Enquire />
    </>
  );
}
