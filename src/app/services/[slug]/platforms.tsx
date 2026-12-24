import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpenCheck,
  Cable,
  ClipboardCheck,
  PanelsTopLeft,
  UsersRound,
  Workflow,
} from "lucide-react";
import { FinderThreads } from "@/components/currents";
import type { Service } from "@/content/services";
import { PlatformSection } from "./platform-section";

const expertise = {
  platforms: {
    name: "SITS:Vision",
    anchor: "sits-vision",
    lead: "We help UK higher education institutions implement SITS:Vision, build new workflows and support staff and students.",
    detail:
      "Our team works across Tribal’s student record system and its e:Vision portal. We can trace a problem from the form a student sees to the rule or record behind it.",
    work: [
      {
        icon: PanelsTopLeft,
        title: "e:Vision forms and dashboards",
        body: "We develop online applications, enrolment forms and assessment pages. A staff dashboard can bring an applicant’s course choices, documents and outstanding tasks into one view.",
      },
      {
        icon: Workflow,
        title: "SITS Task Manager workflows",
        body: "We build workflows around your approval rules. For example, when an applicant uploads missing evidence, the application can go straight back to the admissions team for review.",
      },
      {
        icon: Cable,
        title: "StuTalk and Moodle integration",
        body: "We use StuTalk to move data into and out of SITS. We also connect SITS to Moodle so student and staff accounts, courses and enrolments stay in sync.",
      },
    ],
    client:
      "UKCBC is a long-standing RGS client. We support the college’s SITS:Vision student record system alongside the learning platforms its tutors and students use.",
    related: "/services/digital-learning#ukcbc",
    question: "What follows a course transfer?",
    example:
      "After a course change, registry needs the effective date, the tutor needs a current class list and the student still needs access to earlier work.",
    check:
      "Compare the dates on both registrations first. A missing class can be a timing issue even when both records are correct.",
    link: "Our Moodle and Blackboard work",
  },
  learning: {
    name: "Moodle",
    anchor: "moodle",
    lead: "We help UK higher education institutions run Moodle from the first course enrolment to the release of final marks.",
    detail:
      "When a tutor reports a problem, our helpdesk checks whether it affects one student, a seminar group or the whole module. That tells us where to look and who needs an update.",
    work: [
      {
        icon: BookOpenCheck,
        title: "Course rollover",
        body: "We prepare the next intake’s course from an approved template, update dates and check links. Tutors can reuse teaching materials while last year’s submissions stay separate.",
      },
      {
        icon: UsersRound,
        title: "Enrolment and group access",
        body: "We match module codes in your student record system to Moodle courses. When a student changes groups, we check they can see the new group’s activities and still reach their earlier feedback.",
      },
      {
        icon: ClipboardCheck,
        title: "Gradebook checks",
        body: "We set up grade categories and weightings with the module lead. Before marks go live, we use sample grades to check the calculation and confirm what students will see.",
      },
    ],
    client:
      "We support both Moodle and Blackboard for UKCBC. Our long-standing work with the college also covers SITS:Vision, its student record system.",
    related: "/services/student-management-systems#ukcbc",
    question: "Where’s the assignment?",
    example:
      "A student can see a module but has no submission link. Their seminar group and the release date can both affect what appears.",
    check:
      "Check the registration. Use a test account in the same group to compare the link and deadline with the tutor’s instructions.",
    link: "Our SITS:Vision work",
  },
};

type Props = { layout: Service["layout"] };

function platformFor(layout: Props["layout"]) {
  return layout === "platforms" || layout === "learning"
    ? expertise[layout]
    : null;
}

export function PlatformLink({ layout }: Props) {
  const platform = platformFor(layout);
  if (!platform) return null;
  return (
    <a className="text-link" href={`#${platform.anchor}`}>
      {platform.name} support <ArrowDown size={18} aria-hidden />
    </a>
  );
}

export function PlatformSupport({ layout }: Props) {
  const platform = platformFor(layout);
  if (!platform) return null;
  const { name, anchor, lead, detail, work, client, related, link } = platform;
  return (
    <>
      <PlatformSection
        className="night platform-support"
        id={anchor}
        aria-labelledby="platform-title"
      >
        <FinderThreads />
        <div className="wrap section split">
          <div data-reveal>
            <p className="kicker">Platform expertise</p>
            <h2 id="platform-title">
              {name} <em className="ink">support</em>
            </h2>
            <p className="lead">{lead}</p>
            <p>{detail}</p>
          </div>
          <div className="platform-work" data-reveal>
            {work.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon size={24} aria-hidden />
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PlatformSection>
      <PlatformSection
        id="ukcbc"
        className="wrap split client-spotlight"
        aria-labelledby="client-title"
      >
        <div data-reveal>
          <p className="kicker">Client spotlight</p>
          <h2 id="client-title">
            UK College of Business and Computing{" "}
            <em className="editorial">(UKCBC)</em>
          </h2>
          <p className="mt-5">{client}</p>
          <Link className="text-link" href={related}>
            {link} <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
        <div className="support-example" data-reveal>
          <p className="kicker">Example support query</p>
          <h3>{platform.question}</h3>
          <p>{platform.example}</p>
          <p>{platform.check}</p>
        </div>
      </PlatformSection>
    </>
  );
}
