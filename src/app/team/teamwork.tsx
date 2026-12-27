"use client";

import { useState } from "react";
import {
  ArrowRight,
  Headset,
  CodeXml,
  PanelsTopLeft,
  ClipboardCheck,
} from "lucide-react";
import styles from "./team.module.css";

const steps = [
  {
    role: "Customer support",
    icon: Headset,
    title: "Is there a second booking?",
    detail:
      "A caller has received two confirmations for the same visit. Support checks both references, confirms there is only one appointment and agrees when to call back.",
    outcome:
      "The customer can keep the appointment. We still need to explain the extra email.",
  },
  {
    role: "Operations",
    icon: ClipboardCheck,
    title: "Who else might be affected?",
    detail:
      "Operations compares recent bookings with the messages sent for each one. The duplicates all follow a change of appointment time. The team gives developers a test case with fictional details.",
    outcome:
      "The team has a way to reproduce the problem without sharing a customer’s information.",
  },
  {
    role: "Development",
    icon: CodeXml,
    title: "What happens when the time changes?",
    detail:
      "In the test system, rescheduling triggers both the new booking email and the change notice. A developer separates the rules and checks new bookings, changes and cancellations.",
    outcome:
      "Each action now produces one message in the test system, including when someone changes the time twice.",
  },
  {
    role: "Digital services",
    icon: PanelsTopLeft,
    title: "Can the customer tell what changed?",
    detail:
      "A writer puts the new date in the subject line and labels the old time clearly in the message. Support reads the revised email on a phone, checks the live change and calls the customer back.",
    outcome:
      "The caller knows which time to keep. Operations can check the next batch for repeat messages.",
  },
];

export function Teamwork() {
  const [selected, select] = useState(0);
  const current = steps[selected];
  return (
    <section className="tint">
      <div className={`wrap section ${styles.collaboration}`}>
        <div data-reveal>
          <p className="kicker">An example of teamwork</p>
          <h2>
            One appointment. <em className="editorial">Two confirmations.</em>
          </h2>
          <p className="lead">
            Follow a booking query from the first phone call to the change a
            customer sees in their inbox.
          </p>
          <div className={styles.messages}>
            <p className="kicker">The customer’s inbox</p>
            <p>
              Booking confirmed <strong>Friday, 10 am</strong>
            </p>
            <p>
              Appointment changed <strong>Friday, 2 pm</strong>
            </p>
          </div>
        </div>
        <div className={styles.desk} data-reveal>
          <div
            className={styles.roles}
            role="group"
            aria-label="Follow the query by team"
          >
            {steps.map(({ role, icon: Icon }, i) => (
              <button
                type="button"
                key={role}
                aria-pressed={selected === i}
                aria-controls="team-example"
                onClick={() => select(i)}
              >
                <Icon size={19} aria-hidden />
                {role}
              </button>
            ))}
          </div>
          <div id="team-example" aria-live="polite" aria-atomic="true">
            <div key={current.role} className={styles.answer}>
              <p className="kicker">
                Step {selected + 1} of {steps.length}
              </p>
              <h3>{current.title}</h3>
              <p>{current.detail}</p>
              <p className={styles.outcome}>{current.outcome}</p>
            </div>
          </div>
          <button
            type="button"
            className="text-link mt-5"
            aria-controls="team-example"
            onClick={() => select((selected + 1) % steps.length)}
          >
            {selected === steps.length - 1
              ? "Return to the first call"
              : "Next · " + steps[selected + 1].role}{" "}
            <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
