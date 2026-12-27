import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AccordionItem } from "@/components/accordion-item";
import { Crumbs, Art } from "@/components/ui";
import { PlatformLink } from "./platforms";
import { PlatformSection } from "./platform-section";
import { BrandStudio } from "./studio";
import { ChapterTrack } from "./chapter-track";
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
  web: ["Web design & app development", "From first sketch to launch"],
  marketing: [
    "Creative & digital services",
    "From brand identity to paid media",
  ],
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
      <PlatformLink layout={s.layout} />
      {s.layout === "web" && (
        <a className="text-link" href="#development">
          Explore what we build <ArrowDown size={18} />
        </a>
      )}
      {s.layout === "marketing" && (
        <a className="text-link" href="#brand-studio">
          Explore brand design <ArrowDown size={18} />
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
            <div className="field-note">
              <h3>Planning a new site?</h3>
              <p>
                List the systems that need to work on opening day, who can reach
                the equipment on site and which tasks can continue if a
                connection fails. We can use that list to plan a rehearsal.
              </p>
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
                  <Art image="launch" priority />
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
          <BrandStudio />
          <FollowUp />
        </>
      );
  }
}

export function Example({ s }: { s: Service }) {
  const images: Record<string, string> = {
    admissions: "story-paperwork",
    records: "story-atrium",
    web: "story-mobile",
  };
  const withPhoto = !!images[s.layout];
  return (
    <PlatformSection
      className={withPhoto ? "photo-example" : "case-note"}
      id="example"
    >
      <div className="wrap section split story">
        {withPhoto ? (
          <div className="case-visual" data-reveal data-art-trigger>
            <Image
              alt=""
              unoptimized
              src={"/art/" + images[s.layout] + ".webp"}
              width={1024}
              height={502}
              className="photo"
            />
            <div className="case-badge">
              <Art image={s.image} />
            </div>
          </div>
        ) : (
          <Art image={s.image} />
        )}
        <div data-reveal>
          <p className="kicker">
            {s.layout === "platforms" || s.layout === "learning"
              ? "Example helpdesk ticket"
              : "In practice"}
          </p>
          <h2>{s.example[0]}</h2>
          <p>{s.example[1]}</p>
          <div className="field-note">
            <h3>What to check next</h3>
            <p>{s.nextCheck}</p>
          </div>
        </div>
      </div>
    </PlatformSection>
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
        <PlatformSection
          className={s.layout === "records" ? "night" : "tint"}
          id="timeline"
        >
          <div className="wrap section svc-track">
            <div>
              {title}
              <Art image={s.image} />
            </div>
            <ChapterTrack>{entries}</ChapterTrack>
          </div>
        </PlatformSection>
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
            <div className="field-note">
              {s.layout === "marketing" ? (
                <>
                  <h3>Will it still look like your brand?</h3>
                  <p>
                    Put a profile picture, a printed invitation and a mobile
                    advert side by side. Even when the full logo won’t fit, the
                    type, colour and imagery should tell people who they’re
                    hearing from.
                  </p>
                </>
              ) : (
                <>
                  <h3>When a call needs a specialist</h3>
                  <p>
                    Agree a fallback for a busy line. A colleague who takes over
                    should know what the caller needs, which checks are complete
                    and when a reply is due.
                  </p>
                </>
              )}
            </div>
          </div>
          <div>
            {s.scope.map(([name, body], i) => (
              <AccordionItem
                key={name}
                initialOpen={i === 0}
                label={
                  <>
                    <span className="index">{number(i)}</span>
                    {name}
                  </>
                }
              >
                <p>{body}</p>
              </AccordionItem>
            ))}
          </div>
        </section>
      );
  }
}
