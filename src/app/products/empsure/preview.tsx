"use client";
import { useState } from "react";
import Image from "next/image";
import {
  UserRoundPlus,
  CalendarDays,
  ReceiptText,
  CircleCheck,
  Clock3,
} from "lucide-react";
const stages = [
  {
    label: "Joining",
    icon: UserRoundPlus,
    title: "First-day checklist",
    rows: [
      "Offer accepted",
      "Joining documents received",
      "Manager welcome meeting",
    ],
    next: "The new starter can see what’s ready and who to meet next.",
  },
  {
    label: "Leave",
    icon: CalendarDays,
    title: "Annual leave request",
    rows: ["Dates submitted", "Team cover reviewed", "Manager decision"],
    next: "The manager can check cover before confirming the request.",
  },
  {
    label: "Pay",
    icon: ReceiptText,
    title: "Monthly pay review",
    rows: ["Hours confirmed", "Expenses approved", "Payslip release"],
    next: "Payroll can review approved entries before releasing the payslip.",
  },
];
export function Preview() {
  const [index, select] = useState(0);
  const stage = stages[index];
  return (
    <div className="product-frame">
      <div className="product-panel">
        <div className="product-brand">
          <Image
            src="/empsure.svg"
            width={132}
            height={29}
            alt="EmpSure"
            unoptimized
          />
          <span>Example workflow</span>
        </div>
        <div className="choice-bar" role="group" aria-label="Example workflow">
          {stages.map(({ label, icon: Icon }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div key={index} className="demo-entry">
            <h2>{stage.title}</h2>
            <ul>
              {stage.rows.map((task, i) => (
                <li key={task}>
                  {i === 2 ? (
                    <Clock3 aria-hidden size={22} />
                  ) : (
                    <CircleCheck aria-hidden size={22} />
                  )}{" "}
                  <span>
                    <span className="sr-only">
                      {i === 2 ? "Pending" : "Complete"}{" "}
                    </span>
                    {task}
                  </span>
                </li>
              ))}
            </ul>
            <p>{stage.next}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
