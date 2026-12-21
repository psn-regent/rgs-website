import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { Crumbs } from "@/components/ui";
import { pages, site, number } from "@/content/site";
import { meta, provider, Schema } from "@/lib/seo";
import { Preview } from "./preview";

const path = "/products/empsure";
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
              <Link href="/contact?product=EmpSure" className="pill">
                Request a demo <ArrowUpRight size={19} />
              </Link>
            </div>
            <Preview />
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
        </div>
        <div data-reveal>
          {areas.map(([title, body], i) => (
            <details key={title} open={i === 0}>
              <summary>
                <span className="index">{number(i)}</span>
                {title}
                <Plus size={21} />
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="night">
        <div className="wrap section split story">
          <div data-reveal>
            <p className="kicker">A closer look</p>
            <h2>Bring a real question to the demo.</h2>
          </div>
          <div data-reveal>
            <p>
              What happens if a new starter changes their joining date after the
              first rota has been published? Pick a situation your team knows
              well. We can walk through it with sample records, from the
              employee’s view to the manager’s next step.
            </p>
            <p>
              Tell us which process you want to see and roughly how many people
              it involves. Please leave employee details out of your message.
            </p>
            <Link href="/contact?product=EmpSure" className="text-link">
              Talk to us about EmpSure <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
