import { Questions } from "@/components/chapters";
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
      <section className="night">
        <div className="wrap section split story">
          <div data-reveal>
            <p className="kicker">Behind the scenes</p>
            <h2>What a handover looks like.</h2>
            <p>
              Imagine a UK college is about to close applications for an autumn
              intake. One course still has open questions about entry evidence.
              Here’s how a shared day could work.
            </p>
          </div>
          <ol className="handover" data-reveal>
            <li>
              <h3>Before the UK day starts</h3>
              <p>
                Colleagues in Kochi group overnight enquiries by course. A
                recurring question about a certificate goes to the top of the
                review list.
              </p>
            </li>
            <li>
              <h3>During the overlap</h3>
              <p>
                The college confirms which evidence it can accept. We walk
                through a fictional application together and agree wording the
                team can use.
              </p>
            </li>
            <li>
              <h3>Back on campus</h3>
              <p>
                The admissions lead gets a short list of decisions still open.
                The web team has an example of the confusing wording and a
                replacement to review.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <Questions
        label="Our working principles"
        heading="What we agree with you first"
        items={[
          [
            "Who has the final say?",
            "The college names the owners of its policies, academic decisions and public information. We agree what our team can complete independently and write down the cases that need a named person on campus.",
          ],
          [
            "What does the team need to see?",
            "We start with fictional examples and blank forms. For live work we define the tasks, systems and permissions with the appropriate lead, including how to change or remove access when responsibilities move.",
          ],
          [
            "How will we know the work is useful?",
            "Choose a measure close to the student’s experience. For admissions that could be repeated requests for the same document. For digital learning it might be how many access cases return after the first reply.",
          ],
          [
            "What happens when the process changes?",
            "We keep a worked example alongside the instructions. When an intake rule changes, both teams can try the same case, compare answers and update the guidance before the next handover.",
          ],
        ]}
      />
      <Enquire />
    </>
  );
}
