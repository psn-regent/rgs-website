"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  MessageSquareText,
  Compass,
} from "lucide-react";
import { menuServices } from "@/content/services";
import { journey, situations, teams } from "@/content/scenarios";
import { number } from "@/content/site";
import { FinderThreads } from "./currents";

function ServiceLink({ slug }: { slug: string }) {
  const service = menuServices.find((s) => s.slug === slug)!;
  return (
    <Link className="text-link" href={"/services/" + slug}>
      {service.name}
      <ArrowUpRight size={18} />
    </Link>
  );
}

export function Journey() {
  const [index, select] = useState(0);
  const current = journey[index];
  return (
    <section
      className="wrap section journey"
      id="journey"
      aria-labelledby="journey-heading"
    >
      <div data-reveal>
        <p className="kicker">Working with RGS</p>
        <h2 id="journey-heading">
          Where do leads
          <br /> <em className="editorial">go missing?</em>
        </h2>
        <p className="lead">
          In this example, a UK business asks RGS why some quote requests go
          unanswered. Follow the investigation from the first call to the fix
          and the follow-up.
        </p>
        <div
          className="switches"
          role="group"
          aria-label="Stages of the client project"
        >
          {journey.map(({ stage }, i) => (
            <button
              key={stage}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {stage}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="scene-text" key={current.stage}>
            <h3>{current.title}</h3>
            <p>{current.behind}</p>
            {!current.service ? (
              <Link href="/contact" className="text-link">
                Tell us about your challenge <ArrowUpRight size={18} />
              </Link>
            ) : (
              <ServiceLink slug={current.service} />
            )}
          </div>
        </div>
      </div>
      <div className="campus-shot" data-reveal>
        <Image
          src="/art/workshop.webp"
          alt=""
          width={1536}
          height={1024}
          unoptimized
          className="photo"
        />
        <div className="message" aria-live="polite" aria-atomic="true">
          <div>
            <MessageSquareText size={17} aria-hidden="true" />
            {current.label}
            <span>
              {number(index)} / {String(journey.length).padStart(2, "0")}
            </span>
          </div>
          <p key={index}>{current.note}</p>
        </div>
      </div>
    </section>
  );
}
export function Explorer({ careers = false }: { careers?: boolean }) {
  const [index, select] = useState(0);
  const options = careers ? teams : situations;
  const item = options[index];
  return (
    <section
      className="night explorer"
      id={careers ? "team-examples" : "service-finder"}
      aria-labelledby="explore-title"
    >
      {careers && <FinderThreads />}
      <div className="wrap section">
        <p className="kicker">
          {careers ? "Inside the work" : "Service finder"}
        </p>
        <h2 id="explore-title">
          {careers ? "What could you work on?" : "What’s getting in the way?"}
        </h2>
        <p className="lead">
          {careers
            ? "Explore a sample task for each team. These examples describe the work and are separate from current vacancies."
            : "Choose a problem your organisation faces. We’ll show you what to check first and which RGS services could help."}
        </p>
        <div className="explore-grid">
          <div role="group" aria-label={careers ? "Teams" : "Your challenge"}>
            {options.map(({ label }, i) => (
              <button
                key={label}
                onClick={() => select(i)}
                aria-pressed={i === index}
              >
                <span>{number(i)}</span>
                {label}
                {i === index ? <ArrowDownRight /> : <ArrowRight />}
              </button>
            ))}
          </div>
          <div className="answer" aria-live="polite" aria-atomic="true">
            <div key={index}>
              <h3>{item.action}</h3>
              <p>{item.intro}</p>
              <div className="focus-note">
                <Compass size={22} />
                <p>
                  {careers && <strong>Portfolio idea. </strong>}
                  {item.check}
                </p>
              </div>
              {!careers && (
                <div className="matches">
                  {situations[index].recommendation.map((slug) => (
                    <ServiceLink key={slug} slug={slug} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
