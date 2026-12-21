import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Crumbs, Enquire } from "@/components/ui";
import { meta } from "@/lib/seo";
import { pages } from "@/content/site";
export const metadata = meta("/about", pages.about, "campus");
export default function About() {
  return (
    <>
      <section className="tint inner-head">
        <div className="wrap">
          <Crumbs items={[["About us", "/about"]]} />
          <div className="split about-start">
            <div>
              <p className="kicker">About Regent Global Services</p>
              <h1>{pages.about.h1}</h1>
              <p className="lead">
                From our base in Kochi, India, we work with colleges and
                universities on the technology and daily tasks that shape a
                student’s experience.
              </p>
            </div>
            <Image
              src="/art/campus.webp"
              width={1536}
              height={1024}
              priority
              unoptimized
              alt=""
              className="photo"
            />
          </div>
        </div>
      </section>
      <div className="wrap section split story">
        <section data-reveal>
          <p className="kicker">Our perspective</p>
          <h2>A student sees one college.</h2>
          <p>
            Behind a single login sit admissions officers, registry staff,
            tutors and an IT team. When a student cannot see a module, they
            rarely know which team to ask. They shouldn’t have to.
          </p>
          <p>
            That is why Regent Global Services (RGS) puts people who build
            student systems alongside those who run them. A question from the
            switchboard can lead us to a confusing form. A missing class list
            can point to the way a course was set up.
          </p>
        </section>
        <section data-reveal>
          <p className="kicker">Working across borders</p>
          <h2>One process at a time.</h2>
          <p>
            For a UK college, a good starting point might be the weeks before
            September enrolment. We agree which tasks our team in Kochi will
            handle, when our working hours overlap and who on campus can resolve
            exceptions.
          </p>
          <p>
            We walk through sample cases, agree what a good outcome looks like
            and review the first handovers together. Those practical details
            give both teams a way to see what’s working.
          </p>
          <Link href="/services" className="text-link">
            See how we can help <ArrowRight size={18} />
          </Link>
        </section>
      </div>
      <Enquire />
    </>
  );
}
