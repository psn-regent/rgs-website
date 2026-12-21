import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Crumbs, Enquire } from "@/components/ui";
import { pages, number } from "@/content/site";
import { meta } from "@/lib/seo";

export const metadata = meta("/team", pages.team, "workshop");

const colleagues = [
  [
    "Digital Services",
    "A new evening course needs a clear promise. Our writers and designers check the timetable with the course team before putting the first advert in front of an applicant.",
    "digital-marketing",
  ],
  [
    "Admissions Support Services",
    "When an application arrives, our operations colleagues check the evidence against the college’s criteria and prepare the file for a decision. After acceptance, they check the learner is on the right course and intake.",
    "admissions-support",
  ],
  [
    "Technology & Operations",
    "Our developers and learning colleagues trace the enrolment into the online classroom. They check what an evening student can actually open from a phone on the way to work.",
    "digital-learning",
  ],
  [
    "IT & Infrastructure Services",
    "A student calls just before the first class. Our support colleagues check the account and the class link, agree how to get back in touch and stay with the issue until the student has a clear next step.",
    "campus-support",
  ],
];

export default function Team() {
  return (
    <>
      <section className="people-top wrap">
        <Crumbs
          items={[
            ["About us", "/about"],
            ["Our team", "/team"],
          ]}
        />
        <div className="people-title">
          <div>
            <p className="kicker">People at RGS</p>
            <h1>{pages.team.h1}</h1>
          </div>
          <p className="lead">
            From Kochi, we work alongside campus teams. A single student
            question can bring a developer, an admissions colleague and a
            designer to the same table.
          </p>
        </div>
        <div className="leadership">
          <div className="portrait">
            <Image
              src="/icon.png"
              alt=""
              width={432}
              height={432}
              className="portrait-mark"
              unoptimized
              priority
            />
          </div>
          <div className="story">
            <p className="kicker">Executive leadership</p>
            <h2>Manoj George</h2>
            <strong className="director-role">
              Chief Executive Officer &amp; Director
            </strong>
            <p>
              Manoj leads Regent Global Services in Kochi, bringing together the
              teams responsible for technology, operations, digital services and
              IT infrastructure.
            </p>
            <p>
              Their work comes together at the start of every term, when a
              promise made on a course page has to match what a student finds in
              the classroom.
            </p>
            <Link className="text-link" href="/about">
              How we work <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="night">
        <div className="wrap section team-journey">
          <div data-reveal>
            <p className="kicker">A course launch</p>
            <h2>Behind one evening class.</h2>
            <p className="lead">
              Follow an evening course from the first advert to the classroom
              door.
            </p>
            <Image
              src="/art/workshop.webp"
              width={1536}
              height={1024}
              alt=""
              unoptimized
              className="photo"
            />
          </div>
          <div>
            {colleagues.map(([title, body, slug], i) => (
              <div className="team-entry" key={slug} data-reveal>
                <span aria-hidden="true">{number(i)}</span>
                <div>
                  <h3>
                    <Link href={"/services/" + slug}>
                      {title}
                      <ArrowUpRight size={21} />
                    </Link>
                  </h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section split story">
        <div data-reveal>
          <p className="kicker">Careers in Kochi</p>
          <h2>Where would you step in?</h2>
        </div>
        <div data-reveal>
          <p>
            Perhaps you’re the person who spots a mismatch between two lists, or
            the one who finds a clearer way to explain an offer. Explore the
            work our colleagues do and see which roles are open.
          </p>
          <Link href="/careers" className="text-link">
            Explore careers <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
      <Enquire />
    </>
  );
}
