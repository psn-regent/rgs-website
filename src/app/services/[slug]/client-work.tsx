import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  FileText,
  Globe2,
  Headphones,
  Monitor,
  Network,
  PhoneCall,
  School,
  Server,
  UserRound,
} from "lucide-react";
import type { Service } from "@/content/services";
import { PlatformSection } from "./platform-section";
import css from "./client-work.module.css";

const client = "UK College of Business and Computing (UKCBC)";

function Related({ slug, children }: { slug: string; children: string }) {
  return (
    <Link className="text-link" href={"/services/" + slug + "#ukcbc"}>
      {children}
      <ArrowUpRight size={18} aria-hidden />
    </Link>
  );
}

function Register() {
  return (
    <div className={css.registry}>
      <div>
        <p className="kicker">Student records</p>
        <h2>
          A course changes. <em className="editorial">What follows?</em>
        </h2>
        <p>
          We support SITS:Vision at the {client}. A change to a student’s record
          can affect what a tutor sees in class and what the student can open
          online.
        </p>
        <Related slug="digital-learning">
          Our Moodle and Blackboard work
        </Related>
      </div>
      <div className={css.file}>
        <p className="kicker">
          <FileText aria-hidden /> Example transfer record
        </p>
        <dl>
          <dt>Previous course</dt>
          <dd>
            Keep the original registration and marks available for the academic
            history.
          </dd>
          <dt>Effective date</dt>
          <dd>
            Compare the end of the old registration with the start of the new
            one. A gap can explain a missing class.
          </dd>
          <dt>New course</dt>
          <dd>
            Check the modules on the new record against the class list and the
            student’s online timetable.
          </dd>
        </dl>
      </div>
    </div>
  );
}

function Classroom() {
  return (
    <div className={css.classroom}>
      <p className="kicker">Digital learning</p>
      <h2>
        One assignment, <em className="editorial">two views.</em>
      </h2>
      <p>
        We support Moodle and Blackboard for the {client}. Consider a student
        who can open a module but can’t see the submission link.
      </p>
      <div className={css.desks}>
        <div>
          <h3>
            <BookOpen aria-hidden />
            Tutor view
          </h3>
          <p>
            Which group should see the assignment? Check the release date, group
            restrictions and deadline against the tutor’s instructions.
          </p>
        </div>
        <div>
          <h3>
            <UserRound aria-hidden />
            Student view
          </h3>
          <p>
            Use a test account in the same group. Follow the route from the
            course page to the submission link, then check the receipt.
          </p>
        </div>
      </div>
      <Related slug="student-management-systems">Our SITS:Vision work</Related>
    </div>
  );
}

function Admissions() {
  return (
    <div className={css.admissions}>
      <p className="kicker">Admissions support</p>
      <h2>
        What makes an application{" "}
        <em className="editorial">ready for review?</em>
      </h2>
      <p>
        Our work for the {client} includes admissions support. A missing page in
        a transcript illustrates how we can help an applicant and the person
        reviewing their file.
      </p>
      <div className={css.checklist}>
        <div>
          <h3>Example file check</h3>
          <ul>
            <li>
              <Check aria-hidden />
              Match the document to the application.
            </li>
            <li>
              <Check aria-hidden />
              Identify the exact page the reviewer needs.
            </li>
            <li>
              <Check aria-hidden />
              Explain how to supply it and by when.
            </li>
          </ul>
        </div>
        <aside>
          <School size={36} aria-hidden />
          <h3>The college’s decision</h3>
          <p>
            Once the file is complete, the admissions team can assess the
            evidence. A question about eligibility goes to an authorised
            decision maker.
          </p>
        </aside>
      </div>
    </div>
  );
}

function NetworkCheck() {
  return (
    <div className={css.diagnostic}>
      <div>
        <p className="kicker">IT support</p>
        <h2>
          How far does the fault <em className="editorial">reach?</em>
        </h2>
        <p>
          We provide managed IT and infrastructure support to the {client}.
          Imagine a tutor loses access to a teaching resource just before class.
        </p>
        <p>
          Each answer narrows the search and tells the support team who else
          might need an update.
        </p>
      </div>
      <ol aria-label="Example diagnostic checks">
        <li>
          <Monitor aria-hidden />
          <div>
            <h3>One device</h3>
            <p>Can the tutor open the same resource on another computer?</p>
          </div>
        </li>
        <li>
          <Network aria-hidden />
          <div>
            <h3>One room</h3>
            <p>Do colleagues on the same network see the same error?</p>
          </div>
        </li>
        <li>
          <Server aria-hidden />
          <div>
            <h3>Across locations</h3>
            <p>
              Can someone outside the campus reach the service? Check shared
              systems and supplier notices.
            </p>
          </div>
        </li>
      </ol>
    </div>
  );
}

function Call() {
  return (
    <div className={css.call}>
      <div>
        <p className="kicker">Switchboard support</p>
        <h2>
          The question behind <em className="editorial">the call.</em>
        </h2>
        <p>
          We handle enquiries and switchboard support for the {client}. A caller
          may know exactly what they need without knowing which department to
          ask for.
        </p>
      </div>
      <div className={css.dialogue}>
        <p className="kicker">An example conversation</p>
        <p>
          <PhoneCall aria-hidden />
          Could you put me through to admissions? I’ve already sent my
          documents.
        </p>
        <p>
          <Headphones aria-hidden />
          Of course. Do you need to check they arrived, or have you been asked
          for another document?
        </p>
        <p>
          <PhoneCall aria-hidden />
          I’d like to check they arrived before the deadline.
        </p>
      </div>
      <div className={css.handoff}>
        <h3>What the next colleague needs</h3>
        <p>
          A receipt check, the deadline and an agreed way to reply. The
          applicant can pick up the conversation where they left off.
        </p>
      </div>
    </div>
  );
}

function Website() {
  return (
    <div className={css.site}>
      <div className={css.preview}>
        <p>
          <Globe2 aria-hidden />
          Example course page
        </p>
        <div>
          <CalendarDays size={34} aria-hidden />
          <h3>Study options</h3>
          <dl>
            <dt>Attendance</dt>
            <dd>Part-time</dd>
            <dt>Teaching</dt>
            <dd>Evenings</dd>
            <dt>Location</dt>
            <dd>On campus</dd>
          </dl>
          <p>Next step · Check entry requirements</p>
        </div>
      </div>
      <div>
        <p className="kicker">Website design &amp; development</p>
        <h2>
          “Can I study around <em className="editorial">my shifts?”</em>
        </h2>
        <p>
          We provide website design and development services to the {client}. A
          prospective student comparing courses on a phone is a useful test of a
          page’s structure.
        </p>
        <p>
          Put attendance, teaching hours and location together. Someone who can
          make the timetable work can then check the entry requirements before
          starting an application.
        </p>
        <Related slug="admissions-support">
          From the website to admissions
        </Related>
      </div>
    </div>
  );
}

function Campaign() {
  return (
    <div className={css.campaign}>
      <p className="kicker">Digital marketing &amp; creative</p>
      <div>
        <h2>
          One invitation. <em className="editorial">Three moments.</em>
        </h2>
        <p>
          We provide digital marketing and creative services to the {client}.
          Here’s how an open day invitation could work across three formats.
        </p>
      </div>
      <ol>
        <li>
          <h3>Social post</h3>
          <p>
            Lead with a reason to visit. Meet the tutors and see where you’ll
            study.
          </p>
        </li>
        <li>
          <h3>Event page</h3>
          <p>
            Show the available sessions, the campus and what visitors can ask
            about.
          </p>
        </li>
        <li>
          <h3>Confirmation</h3>
          <p>
            Give visitors their chosen time, directions and a way to rearrange.
          </p>
        </li>
      </ol>
    </div>
  );
}

const stories = {
  platforms: Register,
  learning: Classroom,
  admissions: Admissions,
  it: NetworkCheck,
  "campus-support": Call,
  web: Website,
  marketing: Campaign,
  records: null,
  bpo: null,
};

export function ClientWork({ layout }: { layout: Service["layout"] }) {
  const Story = stories[layout];
  if (!Story) return null;
  const dark = layout === "it" || layout === "learning";
  return (
    <PlatformSection
      id="ukcbc"
      aria-label={client}
      className={"section " + css.feature + (dark ? " night" : "")}
    >
      <div className="wrap" data-reveal>
        <Story />
      </div>
    </PlatformSection>
  );
}
