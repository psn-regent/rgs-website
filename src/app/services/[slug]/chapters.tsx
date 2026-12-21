import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { Crumbs, Art } from "@/components/ui";
import type { Service } from "@/content/services";
import { number } from "@/content/site";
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
  bpo: ["Education BPO", "How we run a shared queue"],
  platforms: ["Systems integration", "Where the systems connect"],
  learning: ["Digital learning", "Inside a teaching term"],
  admissions: ["UK admissions", "From application to offer"],
  records: ["Registry operations", "A record through the academic year"],
  it: ["IT service desk", "Inside the support desk"],
  "campus-support": ["Campus services", "What happens after hello?"],
  web: ["Web design & development", "From first sketch to launch"],
  marketing: ["Student recruitment", "Campaigns from brief to review"],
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
                    src="/art/story-open-day.webp"
                    priority
                    alt=""
                    unoptimized
                    width={1024}
                    height={502}
                  />
                  <div>
                    Campus
                    <br />
                    <em>open day.</em>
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
export function Example({ s }: { s: Service }) {
  const images: Record<string, string> = {
    admissions: "story-paperwork",
    records: "story-atrium",
    "campus-support": "campus",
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
          <p className="kicker">In practice</p>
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
    case "it":
      return (
        <section className="wrap section svc-matrix">
          {title}
          <div>{entries}</div>
        </section>
      );
    case "bpo":
    case "admissions":
    case "web":
      return (
        <section className="tint">
          <div className="wrap section">
            {title}
            <div className="stage-cards">{entries}</div>
          </div>
        </section>
      );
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
              <details key={name} open={i === 0}>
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
