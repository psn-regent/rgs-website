import { Disciplines } from "./disciplines";
import { Questions } from "@/components/chapters";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MoveDown,
  ListChecks,
  MessagesSquare,
  GraduationCap,
} from "lucide-react";
import { Crumbs, Enquire } from "@/components/ui";
import { meta } from "@/lib/seo";
import { pages } from "@/content/site";
export const metadata = meta("/about", pages.about, "kochi");
export default function About() {
  return (
    <>
      <section className="about-intro">
        <div className="wrap">
          <Crumbs items={[["About us", "/about"]]} />
          <div className="company-title">
            <div>
              <p className="kicker">Regent Global Services</p>
              <h1>{pages.about.h1}</h1>
            </div>
            <div>
              <p>
                We’re a team in Kochi, India, working with colleges and
                universities on the technology and everyday decisions that shape
                a student’s experience.
              </p>
              <div className="flex flex-wrap gap-x-6">
                <a className="text-link" href="#perspective">
                  Get to know us <MoveDown size={17} />
                </a>
                <Link className="text-link" href="/team">
                  Our team <ArrowUpRight size={17} />
                </Link>
                <Link className="text-link" href="/sustainability">
                  Sustainability <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="waterfront">
          <Image
            src="/art/kochi.webp"
            alt=""
            width={2172}
            height={724}
            unoptimized
            priority
          />
          <span>
            <MapPin size={18} /> Kochi, Kerala
          </span>
        </div>
      </section>
      <div className="wrap section split story" id="perspective">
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
      <Disciplines />
      <section className="wrap section split story workshop">
        <Image
          src="/art/workshop.webp"
          width={1536}
          height={1024}
          unoptimized
          className="photo"
          alt="Two colleagues mapping a process on paper"
        />
        <div data-reveal>
          <p className="kicker">How we start</p>
          <h2>Show us the last case that got stuck.</h2>
          <p>
            Imagine a learner has changed course. Their new timetable is
            correct, yet an automated message says they missed yesterday’s
            class. Everyone who touched the record followed their instructions.
            Where did the process break?
          </p>
          <p>
            In a first workshop we draw that journey with colleagues who use the
            system every day. A line between two boxes might stand for a manual
            export, a scheduled update or a phone call. We ask who notices if it
            never happens.
          </p>
          <p>
            That gives both teams a practical first test. In this example, we’d
            try a transfer just before the attendance report runs and check the
            messages sent afterwards.
          </p>
          <Link href="/insights/programme-transfer" className="text-link">
            Follow a sample transfer <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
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
      <section className="wrap section quality">
        <p className="kicker">What matters to us</p>
        <h2>
          Three signs the work is <em className="editorial">helping.</em>
        </h2>
        <div className="steps">
          <div data-reveal>
            <span className="tile">
              <MessagesSquare />
            </span>
            <h3>A student asks once</h3>
            <p>
              We look for cases where a learner had to repeat a question or send
              a document twice. A clearer first reply can spare someone a second
              call on a deadline day.
            </p>
          </div>
          <div data-reveal>
            <span className="tile">
              <ListChecks />
            </span>
            <h3>The next shift can act</h3>
            <p>
              A useful handover tells a colleague what changed, which action is
              still open and when to check back. We test the notes by asking
              someone else to pick up the case.
            </p>
          </div>
          <div data-reveal>
            <span className="tile">
              <GraduationCap />
            </span>
            <h3>The fix reaches the class</h3>
            <p>
              A completed import is one checkpoint. We also check whether a
              learner can find the correct room, join the right session or
              submit their work before the deadline.
            </p>
          </div>
        </div>
      </section>
      <div className="tint">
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
      </div>
      <section className="wrap section split story">
        <div data-reveal>
          <p className="kicker">Careers in Kochi</p>
          <h2>Bring a different perspective.</h2>
          <p>
            A designer might notice the instruction everyone skips. A colleague
            answering calls might hear the same question five times in one
            morning. Put them in the same conversation and a small edit to a
            form can change the day for a whole intake.
          </p>
          <p>
            If you like following a problem beyond your own desk, explore the
            kinds of work our teams do and the roles currently open at RGS.
          </p>
          <Link href="/careers" className="text-link">
            Explore careers at RGS <ArrowUpRight size={18} />
          </Link>
        </div>
        <Image
          src="/art/campus.webp"
          width={1536}
          height={1024}
          className="photo"
          alt=""
          unoptimized
        />
      </section>
      <Enquire />
    </>
  );
}
