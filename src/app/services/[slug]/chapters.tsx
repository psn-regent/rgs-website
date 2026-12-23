import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Cable,
  PanelsTopLeft,
  Plus,
  Workflow,
} from "lucide-react";
import { Crumbs, Art } from "@/components/ui";
import { FinderThreads } from "@/components/currents";
import type { Service } from "@/content/services";
import { number } from "@/content/site";
import { BuildStages, CasePath, SystemMap } from "./showcase";
import {
  Queue,
  Connections,
  Classroom,
  Intake,
  Register,
  Incident,
  CallDesk,
  Preview,
  FollowUp,
} from "./demos";

const headings: Record<Service["layout"], [string, string]> = {
  bpo: ["Back-office support", "How we run a shared queue"],
  platforms: ["Higher education", "Where the systems connect"],
  learning: ["Digital learning", "Inside a teaching term"],
  admissions: ["UK admissions", "From application to offer"],
  records: ["Data management", "From raw data to a reliable report"],
  it: ["IT service desk", "Inside the support desk"],
  "campus-support": ["Customer support", "What happens after hello?"],
  web: ["Web design & development", "From first sketch to launch"],
  marketing: ["Digital marketing", "Campaigns from brief to review"],
};
export function Opening({ s }: { s: Service }) {
  const crumb = (
    <Crumbs
      items={[
        ["Services", "/services"],
        [s.name, "/services/" + s.slug],
      ]}
    />
  );
  const title = (
    <div className="service-title">
      <p className="kicker">{headings[s.layout][0]}</p>
      <h1>{s.h1}</h1>
    </div>
  );
  const summary = (
    <div className="service-copy">
      <p className="lead">{s.intro}</p>
      <Link
        className="pill"
        href={"/contact?service=" + encodeURIComponent(s.name)}
      >
        Talk to our team <ArrowUpRight size={19} />
      </Link>
      {s.layout === "platforms" && (
        <a className="text-link" href="#sits-vision">
          SITS:Vision support <ArrowDown size={18} aria-hidden />
        </a>
      )}
    </div>
  );
  const pitch = (
    <div>
      {title}
      {summary}
    </div>
  );
  switch (s.layout) {
    case "bpo":
      return (
        <section className="svc-top tint">
          <div className="wrap">
            {crumb}
            <div className="svc-split">
              {pitch}
              <Queue />
            </div>
          </div>
        </section>
      );
    case "platforms":
      return (
        <section className="svc-top map-top">
          <div className="wrap">
            {crumb}
            <div className="svc-split">
              {pitch}
              <Connections />
            </div>
          </div>
        </section>
      );
    case "learning":
      return (
        <section className="svc-top learn-top">
          <div className="wrap">
            {crumb}
            <div className="svc-split">
              <Classroom />
              {pitch}
            </div>
          </div>
        </section>
      );
    case "admissions":
      return (
        <section className="svc-top intake-top">
          <div className="wrap">
            {crumb}
            <div className="svc-centre">{pitch}</div>
          </div>
          <Intake />
        </section>
      );
    case "records":
      return (
        <section className="svc-top record-top">
          <div className="wrap">
            {crumb}
            <div className="record-sheet">
              <div className="record-intro">
                {title}
                {summary}
              </div>
              <Register />
            </div>
          </div>
        </section>
      );
    case "it":
      return (
        <>
          <section className="svc-top it-top wrap">
            {crumb}
            <div className="svc-split">
              {title}
              {summary}
            </div>
          </section>
          <Incident />
        </>
      );
    case "campus-support":
      return (
        <section className="svc-top campus-top">
          <div className="wrap">
            {crumb}
            <div className="svc-centre">{title}</div>
            <div className="svc-split">
              <CallDesk />
              {summary}
            </div>
          </div>
        </section>
      );
    case "web":
      return (
        <section className="svc-top web-top">
          <div className="wrap">
            {crumb}
            <div className="svc-split">
              {pitch}
              <Preview />
            </div>
          </div>
        </section>
      );
    case "marketing":
      return (
        <>
          <section className="svc-top creative-top">
            <div className="wrap">
              {crumb}
              <div className="svc-split">
                <a className="poster" href="#campaign">
                  <Image
                    src="/art/launch.webp"
                    priority
                    alt=""
                    unoptimized
                    width={920}
                    height={920}
                  />
                  <div>
                    Product
                    <br />
                    <em>launch.</em>
                  </div>
                  <span>
                    Explore the campaign <ArrowUpRight />
                  </span>
                </a>
                {pitch}
              </div>
            </div>
          </section>
          <FollowUp />
        </>
      );
  }
}
const sitsWork = [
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
];

export function SitsSupport() {
  return (
    <section
      className="night sits-support"
      id="sits-vision"
      aria-labelledby="sits-title"
    >
      <FinderThreads />
      <div className="wrap section split">
        <div data-reveal>
          <p className="kicker">Platform expertise</p>
          <h2 id="sits-title">
            SITS:Vision <em className="ink">support</em>
          </h2>
          <p className="lead">
            We provide SITS:Vision support to the{" "}
            <strong>UK College of Business and Computing (UKCBC)</strong>.
          </p>
          <p>
            Our team works across Tribal’s student record system and its
            e:Vision portal. We can trace a problem from the form a student sees
            to the rule or record behind it.
          </p>
        </div>
        <div className="sits-work" data-reveal>
          {sitsWork.map(({ icon: Icon, title, body }) => (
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
    </section>
  );
}

export function Example({ s }: { s: Service }) {
  const images: Record<string, string> = {
    admissions: "story-paperwork",
    records: "story-atrium",
    web: "story-mobile",
  };
  const withPhoto = !!images[s.layout];
  return (
    <section className={withPhoto ? "photo-example" : "case-note"}>
      <div className="wrap section split story">
        {withPhoto ? (
          <Image
            alt=""
            unoptimized
            src={"/art/" + images[s.layout] + ".webp"}
            width={1024}
            height={502}
            className="photo"
            data-reveal
          />
        ) : (
          <Art image={s.image} />
        )}
        <div data-reveal>
          <p className="kicker">
            {s.layout === "platforms"
              ? "Example helpdesk ticket"
              : "In practice"}
          </p>
          <h2>{s.example[0]}</h2>
          <p>{s.example[1]}</p>
        </div>
      </div>
    </section>
  );
}
export function Capabilities({ s }: { s: Service }) {
  const title = <h2>{headings[s.layout][1]}</h2>;
  const entries = s.scope.map(([name, body], i) => (
    <div key={name} data-reveal>
      <span className="index">{number(i)}</span>
      <h3>{name}</h3>
      <p>{body}</p>
    </div>
  ));
  switch (s.layout) {
    case "learning":
    case "records":
      return (
        <section className={s.layout === "records" ? "night" : "tint"}>
          <div className="wrap section svc-track">
            <div>
              {title}
              <Art image={s.image} />
            </div>
            <div className="chapters-track">{entries}</div>
          </div>
        </section>
      );
    case "platforms":
      return <SystemMap heading={headings[s.layout][1]} scope={s.scope} />;
    case "it":
      return (
        <section className="wrap section svc-matrix">
          {title}
          <div>{entries}</div>
        </section>
      );
    case "bpo":
    case "admissions":
      return (
        <CasePath
          heading={headings[s.layout][1]}
          scope={s.scope}
          kind={s.layout}
        />
      );
    case "web":
      return <BuildStages heading={headings[s.layout][1]} scope={s.scope} />;
    case "campus-support":
    case "marketing":
      return (
        <section className="wrap section split svc-panels">
          <div>
            {title}
            <p>{s.overview}</p>
          </div>
          <div>
            {s.scope.map(([name, body], i) => (
              <details name="page-accordion" key={name} open={i === 0}>
                <summary>
                  <span className="index">{number(i)}</span>
                  {name}
                  <Plus size={22} />
                </summary>
                <p>{body}</p>
              </details>
            ))}
          </div>
        </section>
      );
  }
}
