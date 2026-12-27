"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Layers,
  MonitorSmartphone,
  Route,
} from "lucide-react";
import styles from "./contact.module.css";

const options = [
  {
    topic: "General enquiry",
    title: "Projects & partnerships",
    description:
      "Tell us what you want to change, even if it crosses several services.",
    icon: Route,
  },
  {
    topic: "EmpSure",
    title: "EmpSure",
    description:
      "Ask about the employee portal or discuss a workflow with our team.",
    icon: Layers,
  },
  {
    topic: "Careers",
    title: "Careers",
    description:
      "Name the role and ask about the work, hours or application process.",
    icon: BriefcaseBusiness,
  },
  {
    topic: "Website accessibility",
    title: "Website accessibility",
    description:
      "Tell us which page you were on and what you were trying to do.",
    icon: MonitorSmartphone,
  },
];

export function TopicPicker() {
  function pick(topic: string) {
    // The select is uncontrolled. Keep the mounted form, including the
    // visitor’s draft, name, email and verification state.
    const field = document.getElementById("contact-topic");
    if (!(field instanceof HTMLSelectElement)) return;
    if (!field.matches(":disabled")) {
      field.value = topic;
      field.dispatchEvent(new Event("change", { bubbles: true }));
      field.focus({ preventScroll: true });
    }
    const intro = field.closest(".contact-intro");
    if (intro && intro.clientHeight <= innerHeight + 1) {
      window.scrollTo({ top: 0 });
    } else {
      field.scrollIntoView({ block: "center" });
    }
  }
  return (
    <div
      className={styles.options}
      role="group"
      aria-label="Choose an enquiry topic"
      data-reveal
    >
      {options.map(({ topic, title, description, icon: Icon }) => (
        <button
          type="button"
          key={topic}
          aria-controls="contact-topic"
          onClick={() => pick(topic)}
        >
          <Icon size={27} aria-hidden />
          <span>
            <strong>{title}</strong>
            {description}
          </span>
          <ArrowUpRight size={21} aria-hidden />
        </button>
      ))}
    </div>
  );
}
