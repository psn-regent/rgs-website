"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { AnimatedArt } from "@/components/animated-art";
import { PlatformSection } from "./platform-section";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  ClipboardCheck,
  Database,
  FileCheck2,
  FileSearch,
  FolderOpen,
  Mail,
  MailCheck,
  MessagesSquare,
  Headset,
  ClipboardList,
  Monitor,
  PanelsTopLeft,
  PencilRuler,
  PlugZap,
  Route,
  Search,
  Send,
  UserRound,
  Waypoints,
} from "lucide-react";
import { number } from "@/content/site";
import type { Service } from "@/content/services";
import { LineArt } from "@/components/line-art";

type Chapter = { heading: string; scope: Service["scope"] };

// Keep every stage in the initial HTML and only announce the chosen one.
function Caption({
  scope,
  active,
  id,
}: {
  scope: Service["scope"];
  active: number;
  id: string;
}) {
  return (
    <div
      className="stage-caption"
      id={id}
      aria-live="polite"
      aria-atomic="true"
    >
      {scope.map(([title, body], i) => (
        <div key={title} hidden={active !== i}>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
    </div>
  );
}

const build = [
  { icon: Route, label: "Research", note: "Map the booking journey" },
  { icon: PencilRuler, label: "Design", note: "Test the page with a keyboard" },
  { icon: PlugZap, label: "Development", note: "Connect the booking calendar" },
  {
    icon: ChartNoAxesCombined,
    label: "Launch",
    note: "Review completed bookings",
  },
];

function SiteStudy({ active }: { active: number }) {
  return (
    <div key={active} className="site-study" aria-hidden>
      <div className="study-top">
        <i />
        <i />
        <i />
        <span>{build[active].note}</span>
      </div>
      {active === 0 ? (
        <div className="site-plan">
          <div>
            <Search />
            Search
          </div>
          <span />
          <div>
            <PanelsTopLeft />
            Service page
          </div>
          <span />
          <div className="plan-pair">
            <div>
              <CalendarDays />
              Book
            </div>
            <div>
              <MessagesSquare />
              Ask a question
            </div>
          </div>
        </div>
      ) : active === 1 ? (
        <div className="site-design">
          <Image
            alt=""
            src="/art/story-atrium.webp"
            width={1024}
            height={502}
            unoptimized
          />
          <div>
            <strong>Design consultation</strong>
            <span>
              Choose a time <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
      ) : active === 2 ? (
        <div className="site-sync">
          {(
            [
              ["Time selected", CalendarDays],
              ["Slot reserved", Database],
              ["Email sent", MailCheck],
            ] as const
          ).map(([label, Icon]) => (
            <div key={label}>
              <Icon />
              <span>{label}</span>
              <Check size={18} />
            </div>
          ))}
        </div>
      ) : (
        <div className="site-metrics">
          <strong>Booking journey</strong>
          {["Service page visits", "Time selections", "Confirmed bookings"].map(
            (label, i) => (
              <div key={label}>
                <span>{label}</span>
                <i style={{ width: [100, 73, 56][i] + "%" }} />
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}

export function BuildStages({ heading, scope }: Chapter) {
  const [active, set] = useState(0);
  const id = useId();
  return (
    <section className="night build-show">
      <div className="wrap section">
        <p className="kicker">The website project</p>
        <h2>{heading}</h2>
        <div className="workbench">
          <div role="group" aria-label="Website project stages">
            {build.map(({ icon: Icon, label }, i) => (
              <button
                key={label}
                aria-pressed={active === i}
                aria-controls={id}
                onClick={() => set(i)}
              >
                <span>{number(i)}</span>
                <Icon size={22} />
                {label}
                <ArrowRight size={19} />
              </button>
            ))}
          </div>
          <div className="design-board">
            <div className="study-grid">
              <SiteStudy active={active} />
            </div>
            <div className="board-copy">
              <span className="stage-label">
                Phase {number(active)} / {number(scope.length - 1)}
              </span>
              <Caption scope={scope} active={active} id={id} />
              <button
                className="text-link"
                onClick={() => set((active + 1) % scope.length)}
              >
                {active === scope.length - 1
                  ? "Back to research"
                  : "Next phase"}{" "}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const cases = {
  admissions: [
    {
      label: "Review",
      icon: FileSearch,
      subject: "Application checklist",
      records: [
        "Course and intake confirmed",
        "Identity checked",
        "Certificate date missing",
      ],
    },
    {
      label: "Support",
      icon: MessagesSquare,
      subject: "Applicant update",
      records: [
        "Explain the missing item",
        "Share upload instructions",
        "Confirm receipt",
      ],
    },
    {
      label: "Interview",
      icon: Headset,
      subject: "Interview record",
      records: [
        "Application released for interview",
        "Time and joining details confirmed",
        "Responses recorded for review",
      ],
    },
    {
      label: "Assessment",
      icon: ClipboardList,
      subject: "Invigilator’s record",
      records: [
        "Session scheduled",
        "Attendance confirmed",
        "Assessment completed without interruption",
      ],
    },
    {
      label: "Offer",
      icon: Mail,
      subject: "Offer preparation",
      records: [
        "College decision recorded",
        "Conditions confirmed",
        "Letter ready for approval",
      ],
    },
    {
      label: "Handover",
      icon: ClipboardCheck,
      subject: "End of day summary",
      records: [
        "Open applications",
        "Upcoming deadlines",
        "Cases for the admissions lead",
      ],
    },
  ],
  bpo: [
    {
      label: "Define",
      icon: FolderOpen,
      subject: "Order queue",
      records: [
        "Identify urgent orders",
        "Check the cut-off time",
        "Confirm approval limits",
      ],
    },
    {
      label: "Check",
      icon: FileCheck2,
      subject: "Purchase order",
      records: [
        "Match the reference",
        "Check the quantity",
        "Compare delivery dates",
      ],
    },
    {
      label: "Follow up",
      icon: Send,
      subject: "Date discrepancy",
      records: [
        "Note the conflicting dates",
        "Ask the buyer to confirm",
        "Record the reply",
      ],
    },
    {
      label: "Review",
      icon: BadgeCheck,
      subject: "Daily handover",
      records: [
        "Confirm completed orders",
        "List outstanding approvals",
        "Identify repeat issues",
      ],
    },
  ],
};

export function CasePath({
  heading,
  scope,
  kind,
}: Chapter & { kind: keyof typeof cases }) {
  const [active, set] = useState(0);
  const id = useId();
  const steps = cases[kind];
  const selected = steps[active];
  return (
    <PlatformSection
      className="case-path tint"
      id={kind === "admissions" ? "admissions-journey" : "back-office-process"}
    >
      <div className="wrap section">
        <p className="kicker">
          {kind === "admissions" ? "Admissions journey" : "Back-office process"}
        </p>
        <h2>{heading}</h2>
        <div
          role="group"
          aria-label={heading}
          className="case-stops"
          style={{
            gridTemplateColumns:
              "repeat(var(--columns, " + steps.length + "), minmax(0,1fr))",
          }}
        >
          {steps.map(({ icon: Icon, label }, i) => (
            <button
              key={label}
              aria-pressed={active === i}
              aria-controls={id}
              onClick={() => set(i)}
              data-passed={i < active}
            >
              <span>
                <Icon size={24} />
              </span>
              {label}
            </button>
          ))}
        </div>
        <div className="case-view">
          <div className="case-copy">
            <span className="stage-label">
              Step {number(active)} / {number(steps.length - 1)}
            </span>
            <Caption scope={scope} active={active} id={id} />
            <button
              className="text-link"
              onClick={() => set((active + 1) % steps.length)}
            >
              {active === steps.length - 1 ? "Start again" : "Next step"}
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="case-pocket">
            <div className="sample-sheet" key={active}>
              <div>
                <selected.icon size={22} />
                <span>Example</span>
              </div>
              <strong>{selected.subject}</strong>
              {selected.records.map((line) => (
                <div key={line}>
                  <Check size={16} />
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PlatformSection>
  );
}

const connections = [
  {
    label: "Records",
    icon: Database,
    path: "M310 158 C190 158 265 67 103 67",
    example:
      "Registry approves the transfer once and keeps the original attendance history.",
  },
  {
    label: "Portals",
    icon: Monitor,
    path: "M310 158 C430 158 355 67 517 67",
    example:
      "The student sees the new timetable. The course administrator can also see who authorised the change.",
  },
  {
    label: "Integrations",
    icon: Waypoints,
    path: "M310 158 C190 158 265 249 103 249",
    example:
      "The new group reaches the learning platform. A missing module code goes to a named team for review.",
  },
  {
    label: "Reports",
    icon: ChartNoAxesCombined,
    path: "M310 158 C430 158 355 249 517 249",
    example:
      "A comparison across the two class lists catches missing or duplicate registrations before reporting.",
  },
];

export function SystemMap({ heading, scope }: Chapter) {
  const [active, set] = useState(0);
  const id = useId();
  return (
    <PlatformSection className="wrap section system-map" id="system-map">
      <p className="kicker">Student systems</p>
      <h2>{heading}</h2>
      <div className="map-split">
        <div
          className="map-network"
          data-art-trigger
          role="group"
          aria-label="Explore the system connections"
        >
          <LineArt className="map-wires" viewBox="0 0 620 316">
            {connections.map(({ path }, i) => (
              <path
                key={path}
                d={path}
                stroke={active === i ? "#7ffff2" : "#83ccdd68"}
                strokeWidth={active === i ? 2 : 1.5}
                strokeDasharray={active === i ? undefined : "4 5"}
              />
            ))}
          </LineArt>
          <AnimatedArt image="platforms" className="map-hub" />
          {connections.map(({ label, icon: Icon }, i) => (
            <button
              key={label}
              aria-pressed={active === i}
              aria-controls={id}
              onClick={() => set(i)}
            >
              <Icon size={22} />
              {label}
            </button>
          ))}
        </div>
        <div>
          <Caption scope={scope} active={active} id={id} />
          <div className="map-example" key={active}>
            <UserRound size={21} />
            <div>
              <strong>Example programme transfer</strong>
              <p>{connections[active].example}</p>
            </div>
          </div>
        </div>
      </div>
    </PlatformSection>
  );
}
