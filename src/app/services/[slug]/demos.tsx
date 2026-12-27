"use client";
import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  CircleCheck,
  Database,
  FileCheck2,
  FileSearch,
  BriefcaseBusiness,
  GraduationCap,
  Headphones,
  ListChecks,
  Mail,
  Monitor,
  Network,
  PhoneIncoming,
  Radio,
  Smartphone,
  Wifi,
} from "lucide-react";

function Choices({
  name,
  items,
  active,
  choose,
}: {
  name: string;
  items: string[];
  active: number;
  choose: (value: number) => void;
}) {
  return (
    <div role="group" aria-label={name} className="choice-bar">
      {items.map((item, i) => (
        <button
          key={item}
          aria-pressed={i === active}
          onClick={() => choose(i)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
export function Connections() {
  const [change, set] = useState(0);
  const flows = [
    [
      "Group B approved",
      "Group B listed",
      "New seminar visible",
      "One approved move updates the future timetable and opens the new seminar. Earlier attendance stays with Group A.",
    ],
    [
      "Group B approved",
      "Group B listed",
      "Review needed",
      "The timetable has changed but the new module code is missing. Send the exception to the course team before retrying that one enrolment.",
    ],
  ];
  const data = flows[change];
  return (
    <div className="transfer-demo">
      <p className="mini-label">Example · Group transfer</p>
      <Choices
        name="Transfer scenario"
        items={["Successful sync", "Missing module"]}
        active={change}
        choose={set}
      />
      <div aria-live="polite" key={change} className="demo-entry">
        <div className="node-chain">
          {[Database, CalendarDays, GraduationCap].map((Icon, i) => (
            <div key={i}>
              <span>
                <Icon size={25} />
              </span>
              <strong>{["Registry", "Timetable", "Learning"][i]}</strong>
              <small>{data[i]}</small>
            </div>
          ))}
        </div>
        <p>{data[3]}</p>
      </div>
    </div>
  );
}
export function Classroom() {
  const [role, set] = useState(0);
  return (
    <div className="classroom">
      <Image
        priority
        unoptimized
        width={1024}
        height={502}
        alt=""
        src="/art/story-lecture.webp"
      />
      <div className="class-card">
        <Choices
          name="View the module as"
          items={["Student view", "Tutor view"]}
          active={role}
          choose={set}
        />
        <div aria-live="polite" key={role} className="demo-entry">
          <strong>
            {role ? "Module setup · Week 1" : "My course · Week 1"}
          </strong>
          {(role
            ? [
                "Release the reading list",
                "Check the Group B link",
                "Preview the submission window",
              ]
            : [
                "Read the module guide",
                "Join the Group B seminar",
                "Open the first assignment",
              ]
          ).map((text) => (
            <p key={text}>
              <CircleCheck size={17} />
              {text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
const queue = [
  {
    name: "Complete file",
    icon: FileCheck2,
    action: "Release for interview",
    detail:
      "The documents and identity checks are complete. This course requires an interview. Release the file, arrange a time with the applicant and send the joining instructions.",
  },
  {
    name: "Missing evidence",
    icon: FileSearch,
    action: "Ask for one item",
    detail:
      "The results are visible but the award date is missing. Request the dated certificate, record the follow-up and leave the rest of the application intact.",
  },
  {
    name: "Unfamiliar award",
    icon: GraduationCap,
    action: "Refer to the college",
    detail:
      "The qualification falls outside the agreed checklist. Record exactly what needs a decision and refer it to the institution’s admissions lead.",
  },
];
export function Intake() {
  const [index, set] = useState(0);
  return (
    <section className="wrap queue">
      <h2>Try a sample admissions queue</h2>
      <div role="group" aria-label="Application files">
        {queue.map(({ name, icon: Icon }, i) => (
          <button key={name} aria-pressed={i === index} onClick={() => set(i)}>
            <Icon />
            {name}
            <ArrowRight size={19} />
          </button>
        ))}
      </div>
      <div className="queue-result" aria-live="polite">
        <h3>{queue[index].action}</h3>
        <p key={index} className="demo-entry">
          {queue[index].detail}
        </p>
      </div>
    </section>
  );
}
export function Register() {
  const [after, set] = useState(0);
  const values = after
    ? ["Verified", "One", "Matched", "Retained"]
    : ["Review", "Two", "Mismatch", "Retained"];
  return (
    <div className="registry">
      <p className="mini-label">
        <ListChecks size={19} />
        Sample record
      </p>
      <Choices
        name="Supplier checks"
        items={["Before review", "After review"]}
        active={after}
        choose={set}
      />
      <dl key={after} aria-live="polite" className="demo-entry">
        {["Status", "Entries", "Tax ID", "Order history"].map((key, i) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{values[i]}</dd>
          </div>
        ))}
      </dl>
      <small>Example · Supplier register</small>
    </div>
  );
}
export function Incident() {
  const [level, set] = useState(0);
  const data = [
    [
      "One device",
      "Check the account and device",
      "If colleagues are connected, confirm whether this user can sign in on another approved device before escalating.",
      "Note the last successful sign-in and whether the same account works elsewhere. This helps the next technician separate an account issue from a device fault.",
    ],
    [
      "One room",
      "Compare nearby rooms",
      "Record the room, time and affected devices. Ask the local technician to check the local connection.",
      "Offer an alternative room if one is available. Test the original room with the equipment the group will use before sending them back.",
    ],
    [
      "Several rooms",
      "Coordinate a shared incident",
      "Link the reports, notify the network lead and give reception a time for the next update so colleagues can plan around the interruption.",
      "Keep one incident reference for the building. Ask a colleague in each affected area to confirm service has returned before closing all the reports.",
    ],
  ];
  return (
    <section className="night it-lab">
      <Image
        src="/art/story-network.webp"
        alt=""
        unoptimized
        priority
        width={1024}
        height={502}
      />
      <div className="wrap">
        <div className="incident">
          <p className="kicker">Incident exercise</p>
          <h2>Who’s offline?</h2>
          <div className="impact" role="group" aria-label="Scope of the outage">
            {[Wifi, Radio, Network].map((Icon, i) => (
              <button key={i} onClick={() => set(i)} aria-pressed={level === i}>
                <Icon size={19} />
                {data[i][0]}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <div className="demo-entry" key={level}>
              <h3>{data[level][1]}</h3>
              <p>{data[level][2]}</p>
              <p className="mt-4">{data[level][3]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function CallDesk() {
  const [call, set] = useState(0);
  const calls = [
    [
      "Which entrance should I use for my visit?",
      "Check the appointment details. If the building has several entrances, confirm the right one with reception while the caller is still on the line.",
    ],
    [
      "Has my order been dispatched?",
      "Explain the approved way to track a delivery. Follow the agreed identity checks before discussing account details.",
    ],
    [
      "I can’t reach your sales team.",
      "Confirm the best callback route, log the question and give the caller the next update time agreed with the department.",
    ],
  ];
  return (
    <div className="switchboard">
      <div aria-hidden className="sound">
        <span>
          <Headphones size={30} />
        </span>
        {Array.from({ length: 44 }, (_, i) => (
          <i
            key={i}
            style={{
              height:
                15 +
                Math.abs(
                  Math.round(85 * Math.sin(i * 0.39) * Math.cos(i * 0.75)),
                ) +
                "%",
              animationDelay: i * 0.025 + "s",
            }}
          />
        ))}
      </div>
      <Choices
        name="Sample enquiry"
        items={["Visit", "Order", "Callback"]}
        active={call}
        choose={set}
      />
      <div aria-live="polite">
        <div className="demo-entry" key={call}>
          <p>
            <PhoneIncoming size={19} />
            {calls[call][0]}
          </p>
          <p>{calls[call][1]}</p>
        </div>
      </div>
    </div>
  );
}
export function Preview() {
  const [mobile, set] = useState(false);
  return (
    <div className="preview-area">
      <div
        className="device"
        role="group"
        aria-label="Sample booking page width"
      >
        <button aria-pressed={!mobile} onClick={() => set(false)}>
          <Monitor size={18} />
          Desktop
        </button>
        <button aria-pressed={mobile} onClick={() => set(true)}>
          <Smartphone size={17} />
          Mobile
        </button>
      </div>
      <div className="browser-frame" data-phone={mobile}>
        <div aria-hidden className="browser-bar">
          <i />
          <i />
          <i />
        </div>
        <div className="course-tile">
          <Image
            src="/art/story-atrium.webp"
            width={1024}
            height={502}
            priority
            unoptimized
            alt=""
          />
          <div>
            <small>Sample booking</small>
            <strong>Design consultation</strong>
            <p>Online · 30 minutes</p>
            <span>Choose a time</span>
          </div>
        </div>
      </div>
      <p aria-live="polite">
        {mobile
          ? "On a phone, the duration and booking link stay together in a single column."
          : "Try the mobile view to see how the same service adapts."}
      </p>
    </div>
  );
}
const outreach = [
  [
    "Attended",
    "Your product guide is ready",
    "Send the information promised at the demonstration and offer a conversation with a specialist.",
    "Check which product the visitor asked about. A link to the relevant specification saves them searching the full catalogue again.",
  ],
  [
    "Missed it",
    "Watch the demonstration",
    "Share a recording and the next live date. Check preferences before contacting anyone.",
    "Leave out any reference to a conversation at the event. Give the recipient a choice between watching in their own time and joining the next session.",
  ],
  [
    "Booked",
    "Your call is booked",
    "Confirm the appointment and stop sending invitations to book a call.",
    "Show the date in the recipient’s time zone and include a way to reschedule. Pass their original question to the colleague taking the call.",
  ],
];
export function FollowUp() {
  const [choice, set] = useState(0);
  const Icons = [Mail, CalendarDays, CircleCheck],
    Icon = Icons[choice];
  return (
    <section id="campaign" className="night outreach">
      <div className="wrap section split">
        <div>
          <p className="kicker">Campaign workshop</p>
          <h2>One event. Three different follow-ups.</h2>
          <p>
            A buyer who booked a call during a demonstration is about to get an
            email asking them to book the same call. Which message should they
            receive instead?
          </p>
          <p className="mb-5">
            Choose what happened at the event to see a follow-up for that
            visitor.
          </p>
          <Choices
            name="Product demonstration outcome"
            items={outreach.map((o) => o[0])}
            active={choice}
            choose={set}
          />
        </div>
        <div aria-live="polite" className="mail-card">
          <div key={choice} className="demo-entry">
            <Icon size={30} />
            <p className="kicker">Suggested subject</p>
            <h3>{outreach[choice][1]}</h3>
            <p>{outreach[choice][2]}</p>
            <div className="field-note">
              <h3>Before sending</h3>
              <p>{outreach[choice][3]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Queue() {
  const [active, choose] = useState(0);
  const examples = [
    [
      "Complete file",
      "Check the required fields, record the evidence and mark the file ready for review.",
      "Check the order against stock and confirm dispatch.",
    ],
    [
      "Missing item",
      "Request just the missing purchase order number and set a follow-up date.",
      "Decide whether to hold the stock if the reference arrives late.",
    ],
    [
      "Conflicting dates",
      "Pause the update and flag both dates with their sources for the order manager.",
      "Confirm the correct date and authorise the record change.",
    ],
  ];
  return (
    <div className="handoff-card">
      <p className="kicker">Sample work queue</p>
      <Choices
        name="Choose a case"
        items={examples.map(([label]) => label)}
        active={active}
        choose={choose}
      />
      <div aria-live="polite" aria-atomic="true">
        <dl key={active}>
          <div>
            <dt>
              <ListChecks size={22} />
              RGS team
            </dt>
            <dd>{examples[active][1]}</dd>
          </div>
          <div>
            <dt>
              <BriefcaseBusiness size={22} />
              Your organisation
            </dt>
            <dd>{examples[active][2]}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
