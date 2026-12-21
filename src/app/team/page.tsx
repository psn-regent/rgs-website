import { Highlights } from "@/components/highlights";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  MessagesSquare,
  Lightbulb,
  Handshake,
} from "lucide-react";
import { Questions } from "@/components/chapters";
import { Crumbs, Enquire } from "@/components/ui";
import { pages, number } from "@/content/site";
import { meta } from "@/lib/seo";

export const metadata = meta("/team", pages.team, "workshop");

const colleagues = [
  [
    "Technology & Operations",
    "Our developers and operations specialists connect the systems people use every day. When an order changes, they check the update reaches the right screen, the right report and the next person in the process.",
    "data-management",
  ],
  [
    "Digital Services",
    "Writers, designers, marketers and web developers turn a business goal into a journey a customer can follow. They work with the people handling enquiries to see where the message needs to be clearer.",
    "digital-marketing",
  ],
  [
    "IT & Infrastructure Services",
    "Our IT colleagues support the devices, accounts and networks behind each working day. They bring related reports together so a wider fault can be recognised and explained quickly.",
    "managed-it",
  ],
  [
    "Admissions Support Services",
    "Our education specialists work alongside admissions teams to check applications, follow up on missing evidence and organise the files that need a decision.",
    "admissions-support",
  ],
];
const values = [
  [
    MessagesSquare,
    "Listen first",
    "The person who uses the system every morning often knows exactly where it gets in the way. We give them the first word in a review.",
    "Before changing a form, a developer watches a colleague use it. The slowest step turns out to be finding a reference in another system.",
  ],
  [
    Handshake,
    "Own the next step",
    "A handover includes a name and a time to follow up. A colleague should know who to ask, and a customer should know when to expect an answer.",
    "When a customer reports a missing confirmation, one colleague owns the reply while the technical team checks the delivery logs.",
  ],
  [
    Lightbulb,
    "Share what works",
    "An unusual case can teach the whole team. We turn a useful discovery into a worked example that the next person can try.",
    "After a tricky import, the team saves a fictional example and a quick check that catches the same issue next time.",
  ],
] as const;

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
            Our colleagues in Kochi build software, run business processes,
            support customers and shape digital campaigns. What brings us
            together is a curiosity about how other people work.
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
              His priorities include the direction of the business,
              relationships with clients and the growth of the people who
              deliver the work. That means bringing the right specialists into a
              conversation early and keeping responsibility clear as a project
              grows.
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
            <p className="kicker">Our team at a glance</p>
            <h2>Meet the teams behind the work.</h2>
            <p className="lead">
              Three departments work alongside our admissions specialists and
              colleagues in HR and business support. Together they deliver nine
              services and develop EmpSure, our people management platform.
            </p>
            <Image
              src="/art/workshop.webp"
              width={1536}
              height={1024}
              alt=""
              unoptimized
              className="photo"
            />
            <Link className="text-link mt-4" href="/products/empsure">
              Discover EmpSure <ArrowUpRight size={18} />
            </Link>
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
      <section className="wrap section">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker">Our values</p>
            <h2>
              What colleagues can <em className="editorial">expect.</em>
            </h2>
          </div>
        </div>
        <Highlights
          items={values.map(([icon, title, body, example]) => ({
            icon,
            title,
            body,
            example,
          }))}
        />
      </section>
      <div className="tint">
        <Questions
          label="Life at RGS"
          heading="How we work and grow together"
          items={[
            [
              "Collaboration across disciplines",
              "A designer sits down with a colleague who answers calls. They read the same enquiry, compare what the caller understood with what the page actually said and try a clearer version together.",
            ],
            [
              "Learning on the job",
              "We value people who can talk through an unfamiliar problem. Pairing a new colleague with someone who handles the work gives both a chance to question the usual way of doing things.",
            ],
            [
              "Respect for different perspectives",
              "Someone testing a form with a keyboard may find a problem its designer never saw. We want that feedback early enough to change the experience.",
            ],
            [
              "Accountability in difficult moments",
              "When a deadline is at risk, the useful conversation starts with what changed, who it affects and what is still possible. We want colleagues to feel able to raise that concern early.",
            ],
          ]}
        />
      </div>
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
