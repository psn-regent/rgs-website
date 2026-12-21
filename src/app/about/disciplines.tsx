"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Layers,
  Headphones,
  Code2,
  PenTool,
  ArrowRight,
} from "lucide-react";
import { menuServices } from "@/content/services";

const disciplines = [
  {
    label: "Student operations",
    icon: Layers,
    title: "What has the applicant already told us?",
    description:
      "Admissions and registry colleagues follow a file from the first upload to a confirmed place. They look for requests a student has already answered, check the evidence against your rules and flag decisions for a named person on campus.",
    example:
      "When two applications share a name, we check the identifiers before a change reaches the register.",
    links: ["admissions-support", "student-records"],
  },
  {
    label: "Platforms & learning",
    icon: Code2,
    title: "What does the learner see after sign-in?",
    description:
      "Developers and learning platform specialists work backwards from the screen a student sees. They follow each field into the student record, check when it changes and use a test account to confirm the result.",
    example:
      "A tutor can see the seminar. A student in the new group cannot. We check both views before the class opens.",
    links: ["student-management-systems", "digital-learning"],
  },
  {
    label: "IT & campus support",
    icon: Headphones,
    title: "Who can resolve this before class?",
    description:
      "Colleagues answering calls can spot a pattern before the individual tickets reach a technician. Our support teams connect reports across buildings, record what has been tried and agree who will update the caller.",
    example:
      "A tutor reporting a blank screen and a student unable to sign in may be describing the same network fault.",
    links: ["managed-it", "campus-support"],
  },
  {
    label: "Creative & recruitment",
    icon: PenTool,
    title: "Does the next page keep the promise?",
    description:
      "Designers, developers and campaign colleagues look at the route from an advert to an application. They compare course details with the admissions team and follow the first reply back to the applicant.",
    example:
      "If the campaign offers evening study, the application form should carry that choice through to confirmation.",
    links: ["web-development", "digital-marketing"],
  },
];

export function Disciplines() {
  const [index, choose] = useState(0);
  const team = disciplines[index];
  return (
    <section className="tint">
      <div className="wrap section">
        <p className="kicker">Inside RGS</p>
        <h2>
          Meet the teams <em className="editorial">through their work.</em>
        </h2>
        <div className="team-grid">
          <div role="group" aria-label="Explore the teams">
            {disciplines.map(({ label, icon: Icon }, i) => (
              <button
                key={label}
                aria-pressed={index === i}
                onClick={() => choose(i)}
              >
                <Icon size={21} />
                {label}
                <ArrowRight size={19} />
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <div key={index} className="team-profile">
              <h3>{team.title}</h3>
              <p>{team.description}</p>
              <p>{team.example}</p>
              <div className="flex gap-x-6 flex-wrap">
                {team.links.map((slug) => (
                  <Link
                    key={slug}
                    href={"/services/" + slug}
                    className="text-link"
                  >
                    {menuServices.find((s) => s.slug === slug)?.name}
                    <ArrowUpRight size={17} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
