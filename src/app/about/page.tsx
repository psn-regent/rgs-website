import { Highlights } from "@/components/highlights";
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
                From Kochi, India, we help organisations across industries run
                their technology, attract customers and manage the work that
                follows an enquiry. We also build and support systems for
                education.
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
          <h2>Your customer sees one company.</h2>
          <p>
            The website says a booking has changed. The confirmation email shows
            the old date. The person who calls to check shouldn’t need to know
            which team looks after which system.
          </p>
          <p>
            At Regent Global Services, the colleague who answers that call can
            work with the developer who built the form and the team that keeps
            the schedule up to date. That’s how a repeated question becomes a
            practical fix.
          </p>
          <Link className="text-link" href="/team">
            Follow a booking with our team <ArrowRight size={18} />
          </Link>
        </section>
        <section data-reveal>
          <p className="kicker">Working across borders</p>
          <h2>One process at a time.</h2>
          <p>
            For a UK business, a good place to start might be the weeks before a
            product launch. We agree which tasks our team in Kochi will handle,
            when our working hours overlap and who can resolve exceptions.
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
            A supplier has changed its trading name. Purchasing has the new
            details but finance still uses the old ones. Two entries now appear
            on the monthly report. Where did the second record come from?
          </p>
          <p>
            In a first workshop we draw that journey with colleagues who use the
            system every day. A line between two boxes might stand for a manual
            export, a scheduled update or a phone call. We ask who notices if it
            never happens.
          </p>
          <p>
            Our first test would be to run the same change again on a sample
            record. We check that previous orders stay attached and that the
            supplier appears once on the next report.
          </p>
          <Link href="/insights/clean-records" className="text-link">
            Explore the record checks <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="night">
        <div className="wrap section split story">
          <div data-reveal>
            <p className="kicker">An example from education</p>
            <h2>What a handover looks like.</h2>
            <p>
              Imagine a UK college is about to close applications for an autumn
              intake. One course still has open questions about entry evidence.
              Here’s how a shared day could work.
            </p>
            <div className="field-note">
              <h3>The decision we need</h3>
              <p>
                Can an applicant upload a provisional certificate while they
                wait for the original? The answer affects the reply, the
                document checklist and the guidance on the course page.
              </p>
            </div>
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
            <li>
              <h3>At the next handover</h3>
              <p>
                We check whether applicants who asked the original question
                received an answer and whether anyone still needs a review
                before the deadline.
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
        <Highlights
          items={[
            {
              icon: MessagesSquare,
              title: "A customer asks once",
              body: "We look for cases where someone had to repeat a question or send a document twice. A clearer first reply can spare someone a second call on a deadline day.",
              example:
                "A customer sends a receipt with a refund request. The colleague who approves it can open that same receipt directly from the case.",
            },
            {
              icon: ListChecks,
              title: "The next shift can act",
              body: "A useful handover tells a colleague what changed, which action is still open and when to check back. We test the notes by asking someone else to pick up the case.",
              example:
                "An evening note says the courier has the parcel, the tracking link is missing and the morning team should call by 9 am.",
            },
            {
              icon: GraduationCap,
              title: "The fix reaches the customer",
              body: "A completed import is one checkpoint. We also check whether a customer can see the correct date, find the booking and make the change they need.",
              example:
                "A timetable import succeeds. We sign in with a test account to check that the new room also appears in the student’s calendar.",
            },
          ]}
        />
      </section>
      <div className="tint">
        <Questions
          label="Our working principles"
          heading="What we agree with you first"
          intro="Two people should be able to read the same request and reach the same decision. We test the instructions on an ordinary case and one that sits just outside the rules."
          example={[
            "A change after dispatch",
            "An address correction is routine until a parcel leaves the warehouse. At that point, the team needs to know who can contact the carrier, what to tell the customer and when to check back.",
          ]}
          items={[
            [
              "Who has the final say?",
              "Your organisation sets its policies and names the people responsible for approvals. We agree what our team can complete independently and write down the cases that need your nominated lead.",
            ],
            [
              "What does the team need to see?",
              "We start with fictional examples and blank forms. For live work we define the tasks, systems and permissions with the appropriate lead, including how to change or remove access when responsibilities move.",
            ],
            [
              "How will we know the work is useful?",
              "Choose a measure that reflects someone’s experience. That might be repeat requests for the same document or the number of calls a customer makes before an issue is resolved.",
            ],
            [
              "What happens when the process changes?",
              "We keep a worked example alongside the instructions. When an approval rule changes, both teams can try the same case, compare answers and update the guidance before the next handover.",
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
            form can change the day for everyone who uses it.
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
