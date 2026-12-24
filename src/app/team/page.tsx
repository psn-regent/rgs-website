import { Highlights } from "@/components/highlights";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  MessagesSquare,
  Lightbulb,
  Handshake,
} from "lucide-react";
import { Questions } from "@/components/chapters";
import { Crumbs, Enquire } from "@/components/ui";
import { pages, number } from "@/content/site";
import { meta } from "@/lib/seo";
import { Flow, Light } from "@/components/currents";
import { Teamwork } from "./teamwork";
import styles from "./team.module.css";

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
            <p className="lead">
              We bring developers, designers, analysts and service specialists
              to the same table. The people who build your systems work with the
              people who use them to support your customers.
            </p>
            <div className={styles.jump}>
              <a className="pill" href="#teams">
                Explore our teams <ArrowDown size={18} />
              </a>
              <a className="text-link" href="#leadership">
                CEO’s message <ArrowDown size={18} />
              </a>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image
              src="/art/workshop.webp"
              width={1536}
              height={1024}
              alt=""
              unoptimized
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="night" id="teams">
        <div className="wrap section team-journey">
          <div data-reveal>
            <p className="kicker">Our team at a glance</p>
            <h2>Meet the teams behind the work.</h2>
            <p className="lead">
              Three departments work alongside our admissions specialists and
              colleagues in HR and business support. Together they deliver nine
              services and develop EmpSure, our people management platform.
            </p>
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
      <Teamwork />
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
      <section className={`leadership night ${styles.letter}`} id="leadership">
        <Flow className={styles.lines} viewBox="0 0 900 330">
          {Array.from({ length: 13 }, (_, i) => {
            const d = `M-20 ${40 + i * 14} C300 ${410 - i * 9} 470 ${-80 + i * 19} 920 ${310 + i * 11}`;
            return (
              <g key={i}>
                <path d={d} stroke="#6ce8df" strokeOpacity=".25" />
                {i % 4 === 0 && (
                  <Light path={d} phase={12 + i * 5} seconds={23 + i} />
                )}
              </g>
            );
          })}
        </Flow>
        <div className={`wrap section ${styles.correspondence}`}>
          <div data-reveal>
            <Image
              src="/regent-mark-white.svg"
              alt=""
              width={45}
              height={54}
              unoptimized
            />
            <h2>
              A message from <em className="ink">our CEO.</em>
            </h2>
            <p className={styles.byline}>
              <strong>Manoj George</strong>
              Chief Executive Officer &amp; Director
            </p>
          </div>
          <div className={styles.message} data-reveal>
            <p>
              Much of the work we do at Regent Global Services carries our
              clients’ names. It is their reputation that people associate with
              the quality of that work. I consider the trust they place in us to
              be our greatest responsibility.
            </p>
            <p>
              Our experience in education has shaped my view of what a
              technology partner should be. When an institution changes the way
              it serves its students, the decisions made by its leadership, the
              systems it chooses and the people who run them must work in
              concert. We have built RGS around that understanding, bringing
              technology and business operations together in one team.
            </p>
            <p>
              With EmpSure, we have taken a further step. Building a product of
              our own gives our people a voice in the future of the technology
              they create. It also gives us a deeper appreciation of the
              decisions our clients face when they invest in a platform they
              will depend on for years.
            </p>
            <p>
              My ambition is to build a company that offers talented people in
              Kochi the opportunity to shape how organisations around the world
              work. To our colleagues and to the clients who have entrusted us
              with a part of their business, thank you for making that ambition
              possible.
            </p>
          </div>
        </div>
      </section>
      <section className={`wrap section ${styles.coaching}`}>
        <div data-reveal>
          <p className="kicker">Learning from each other</p>
          <h2>
            What makes a useful <em className="editorial">handover?</em>
          </h2>
          <p className="lead">
            One way to coach a new colleague is to swap seats. Read their notes
            as the person starting the next shift. Can you keep a promise to a
            customer without asking them to tell the story again?
          </p>
          <p className="mt-5">
            Try covering the original email. If the next person cannot tell who
            is due to call, by when and with what information, put those details
            in the first line of the handover.
          </p>
        </div>
        <div className={styles.notes} data-reveal>
          <h3>A practice case</h3>
          <p>“Customer called about a return. Waiting for the warehouse.”</p>
          <h3>After a colleague’s review</h3>
          <p>
            “The courier collected the parcel on Tuesday. The warehouse will
            check the returns register by 2 pm UK time. The afternoon support
            lead will call the customer by 3 pm, even if the search is still
            open.”
          </p>
          <p>
            One detail matters most here. The customer knows when they’ll hear
            from us, even if we’re still looking for an answer.
          </p>
        </div>
      </section>
      <div className="tint">
        <Questions
          label="Life at RGS"
          heading="How we work and grow together"
          intro="A colleague who’s new to a task often notices the step everyone else takes for granted. Asking them to explain it back gives both people a chance to improve the instructions."
          example={[
            "A useful question in a review",
            "“How would I know this worked?” A developer might show a successful submission. A support colleague can check whether the confirmation tells the customer what happens next.",
          ]}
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
          <p className="lead">
            A customer books a visit, picks a time and gets two reminders with
            different addresses. Which part of the problem would you tackle
            first?
          </p>
          <Link href="/careers" className="text-link">
            Explore careers <ArrowUpRight size={19} />
          </Link>
        </div>
        <div data-reveal>
          <div className="field-note">
            <h3>Help the person on the phone</h3>
            <p>
              Confirm the right location with the branch, send the directions
              and check whether anyone else is travelling there today.
            </p>
          </div>
          <div className="field-note">
            <h3>Trace the difference</h3>
            <p>
              Compare the address in the booking with the one the reminder uses.
              An old template can survive a change of premises.
            </p>
          </div>
          <div className="field-note">
            <h3>Make the next visit easier</h3>
            <p>
              Put the entrance, map and arrival instructions together. Ask a
              colleague who has never been there to follow them.
            </p>
          </div>
        </div>
      </section>
      <Enquire />
    </>
  );
}
