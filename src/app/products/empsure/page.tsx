import { AccordionItem } from "@/components/accordion-item";
import { Highlights } from "@/components/highlights";
import Link from "next/link";
import {
  ArrowUpRight,
  UsersRound,
  CalendarDays,
  ReceiptText,
} from "lucide-react";
import { Crumbs } from "@/components/ui";
import { pages, site, number } from "@/content/site";
import { meta, provider, Schema } from "@/lib/seo";
import { Preview } from "./preview";

const path = "/products/empsure";
const productSite = "https://empsure.com/";
const perspectives = [
  {
    icon: UsersRound,
    title: "For employees",
    description:
      "Check a leave balance, request time away and follow the decision. When a payslip raises a question, the employee can refer to the dates and hours behind it.",
    path: "product/leave/",
    link: "Explore leave and holidays",
  },
  {
    icon: CalendarDays,
    title: "For managers",
    description:
      "See which roles are open, where candidates are in the hiring process and what has to happen before a new colleague joins the team.",
    path: "product/recruitment/",
    link: "Explore hiring and planning",
  },
  {
    icon: ReceiptText,
    title: "For HR and payroll",
    description:
      "Review the attendance records and approved changes that affect a pay period. Resolve discrepancies before releasing payslips and keep a record of the adjustment.",
    path: "product/payroll/",
    link: "Explore payroll and payslips",
  },
];
const page = pages["products/empsure"];
export const metadata = meta(path, page, "platforms");
const areas = [
  [
    "Hiring & onboarding",
    "Publish an opening, follow applicants through review and organise the documents and first-day tasks that come with an accepted offer.",
  ],
  [
    "Core HR & employee support",
    "Keep employee details, documents and approvals together. Give staff a route to raise HR questions and follow up on a request.",
  ],
  [
    "Attendance, shifts & leave",
    "Plan cover, check clock-ins and review overtime. Managers can consider a leave request alongside the hours and shifts already planned.",
  ],
  [
    "Pay & expenses",
    "Review the time and expense records behind a payment. Employees can check their payslips and raise a question about an entry.",
  ],
  [
    "Learning & performance",
    "Bring goals, reviews, skills and recognition into the same conversation so development continues after induction.",
  ],
  [
    "Reporting & integrations",
    "Explore workforce and attendance patterns. Identify the tools that need to exchange information and agree who can access the records.",
  ],
];
export default function EmpSure() {
  return (
    <>
      <Schema
        data={{
          "@type": "SoftwareApplication",
          name: page.h1,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          publisher: provider,
          sameAs: productSite,
          url: site.origin + path,
          description: page.description,
        }}
      />
      <section className="product-top">
        <div className="wrap">
          <Crumbs items={[[page.h1, path]]} />
          <div className="product-grid">
            <div>
              <p className="kicker">An RGS product</p>
              <h1>{page.h1}</h1>
              <p className="product-line">
                People management, <em className="editorial">from day one.</em>
              </p>
              <p className="lead">
                Bring hiring, onboarding, attendance and pay into one HR
                platform. Give employees a place to ask for what they need and
                managers the context to respond.
              </p>
              <div className="product-links">
                <a className="pill" href={productSite}>
                  Visit EmpSure <ArrowUpRight size={19} />
                </a>
                <Link href="/contact?product=EmpSure" className="text-link">
                  Request a demo <ArrowUpRight size={19} />
                </Link>
              </div>
            </div>
            <Preview />
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker">Who uses EmpSure</p>
            <h2>
              One workplace, <em className="editorial">different needs.</em>
            </h2>
          </div>
        </div>
        <Highlights
          items={perspectives.map(
            ({ icon, title, description, path, link }) => ({
              icon,
              title,
              body: description,
              href: productSite + path,
              label: link,
            }),
          )}
        />
      </section>
      <section className="night">
        <div className="wrap section team-journey">
          <div data-reveal>
            <p className="kicker">An example from a service team</p>
            <h2>A new branch opens in June.</h2>
            <p className="lead">
              The manager needs cover for the first weekend. HR is preparing
              offers. Payroll needs the right start dates. Follow the decisions
              that connect them.
            </p>
          </div>
          <div>
            {[
              [
                "Before the first shift",
                "The manager opens a support role and follows applicants through interviews and selection. Once the offer is accepted, HR can prepare the joining documents and assign induction tasks.",
              ],
              [
                "When the plan changes",
                "A starter asks to join a week later. The manager checks who can cover the shift while HR updates the start date and reviews the tasks that depend on it.",
              ],
              [
                "At the first pay run",
                "Payroll checks the effective date, actual hours and approved overtime. If a shift is missing, the team can raise the question with the manager before the pay period closes.",
              ],
            ].map(([title, body], i) => (
              <div key={title} className="team-entry" data-reveal>
                <span aria-hidden>{number(i)}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section split product-areas">
        <div data-reveal>
          <p className="kicker">Inside EmpSure</p>
          <h2>One record through a working life.</h2>
          <p className="lead">
            A change of role can affect reporting lines, shift patterns and pay.
            Explore the work that connects HR, managers and finance.
          </p>
          <a className="text-link mt-5" href={productSite + "product/"}>
            Browse the EmpSure product guide <ArrowUpRight size={18} />
          </a>
        </div>
        <div data-reveal>
          {areas.map(([title, body], i) => (
            <AccordionItem
              key={title}
              initialOpen={i === 0}
              label={
                <>
                  <span className="index">{number(i)}</span>
                  {title}
                </>
              }
            >
              <p>{body}</p>
            </AccordionItem>
          ))}
        </div>
      </section>
      <section className="night">
        <div className="wrap section split story">
          <div data-reveal>
            <p className="kicker">A closer look</p>
            <h2>Bring a real question to the demo.</h2>
            <p>
              Choose a handover that regularly brings people back to HR. Bring
              the sequence of events, who should approve each step and the point
              where people lose track.
            </p>
            <div className="field-note">
              <h3>Try changing a start date</h3>
              <p>
                Move a new starter’s first day back by a week. Ask which
                onboarding tasks need a new date, who can make that change and
                what the employee sees afterwards.
              </p>
            </div>
          </div>
          <div data-reveal>
            <h3>Follow a pending approval</h3>
            <p>
              How does a leave request move between two managers when an
              employee changes teams? Pick a situation your team knows well. We
              can walk through it with sample records, from the employee’s view
              to the manager’s next step.
            </p>
            <h3 className="mt-8">What to take back to HR</h3>
            <p>
              Keep a note of which steps already match your policy, what needs
              configuration and which questions need a decision from your team.
            </p>
            <p>
              Tell us which process you want to see and roughly how many people
              it involves. Please leave employee details out of your message.
            </p>
            <div className="flex flex-wrap gap-x-6">
              <a href={productSite + "contact/"} className="text-link">
                Contact the EmpSure team <ArrowUpRight size={18} />
              </a>
              <a className="text-link" href={productSite + "pricing/"}>
                View India pricing <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
