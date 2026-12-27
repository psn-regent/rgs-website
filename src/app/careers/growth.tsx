"use client";

import { useState } from "react";
import { CodeXml, PenTool, MessagesSquare } from "lucide-react";
import styles from "./careers.module.css";

const examples = [
  {
    icon: CodeXml,
    name: "Engineering",
    title: "A second click",
    task: "A customer taps Submit twice on a slow connection and gets two receipts. You disable the button after the first tap.",
    question:
      "What if the first request went through, but the customer never saw the confirmation?",
    skill:
      "You learn to test an interrupted request with a colleague and make a retry safe. That same test helps with registrations, bookings and payments.",
  },
  {
    icon: PenTool,
    name: "Design",
    title: "An easier choice",
    task: "You’ve designed a course page with two study options. Both look clear on your monitor. On a phone, the fees sit several screens below the dates.",
    question:
      "Could someone compare the cost and the start date without having to remember what was on the previous screen?",
    skill:
      "You try a compact comparison with a colleague who hasn’t seen the design. Watching where they pause teaches you what to put together next time.",
  },
  {
    icon: MessagesSquare,
    name: "Operations",
    title: "A clearer reply",
    task: "An applicant sends the same document back after a request for a clearer copy. You ask a colleague to read the original message.",
    question:
      "Would you know which part of the document we couldn’t read, or how to send a replacement?",
    skill:
      "You rewrite the request to name the missing detail and explain the next step. That gives you a useful way to review other messages before sending them.",
  },
];

export function Growth() {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];
  return (
    <section
      className={"wrap section split " + styles.growth}
      id="learning"
      aria-labelledby="growth-title"
    >
      <div data-reveal>
        <p className="kicker">Learning &amp; development</p>
        <h2 id="growth-title">
          What a second pair of{" "}
          <em className="editorial">eyes can teach you.</em>
        </h2>
        <p className="lead">
          One of the best ways to learn here is to show someone a piece of work
          while you can still change it. A colleague in another role will often
          ask a question you hadn’t considered.
        </p>
        <p className={styles.prompt}>Choose a team to see an example.</p>
        <div
          className={styles.switches}
          role="group"
          aria-label="Learning examples"
        >
          {examples.map(({ name, icon: Icon }, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
              aria-controls="learning-example"
            >
              <Icon size={19} aria-hidden />
              {name}
            </button>
          ))}
        </div>
      </div>
      <div
        className={styles.notebook}
        id="learning-example"
        aria-live="polite"
        aria-atomic="true"
      >
        <div key={example.name}>
          <p className="kicker">{example.name} example</p>
          <h3>{example.title}</h3>
          <p>{example.task}</p>
          <div className={styles.feedback}>
            <MessagesSquare size={24} aria-hidden />
            <p>{example.question}</p>
          </div>
          <h4>What you take forward</h4>
          <p>{example.skill}</p>
        </div>
      </div>
    </section>
  );
}
