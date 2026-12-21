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
    label: "Data & operations",
    icon: Layers,
    title: "Which record can we trust?",
    description:
      "Operations colleagues compare the records used by sales, finance and fulfilment. They agree which details can be updated directly and which belong with the account owner.",
    example:
      "When two suppliers share a trading name, we check their identifiers before combining any records.",
    links: ["data-management", "business-process-outsourcing"],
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
    label: "IT & customer support",
    icon: Headphones,
    title: "Who can resolve this before opening time?",
    description:
      "Colleagues answering calls can spot a pattern before the individual tickets reach a technician. Our support teams connect reports across buildings, record what has been tried and agree who will update the caller.",
    example:
      "A failed card terminal and an office unable to sign in may be signs of the same network fault.",
    links: ["managed-it", "customer-support"],
  },
  {
    label: "Creative & digital",
    icon: PenTool,
    title: "Does the next page keep the promise?",
    description:
      "Designers, developers and campaign colleagues follow a visitor from the first advert to the sales conversation. They check the offer, the booking process and the first reply.",
    example:
      "If the campaign offers an evening appointment, the booking form should carry that choice through to confirmation.",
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
