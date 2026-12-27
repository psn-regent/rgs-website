import Link from "next/link";
import {
  ArrowUpRight,
  CodeXml,
  Database,
  Layers,
  PanelsTopLeft,
} from "lucide-react";
import { PlatformSection } from "./platform-section";
import css from "./studio.module.css";

const stack = [
  [
    PanelsTopLeft,
    "HTML, CSS, WordPress & Strapi",
    "HTML gives each page its structure and CSS adapts the layout to different screens. We build editable sites with WordPress and use Strapi as a headless CMS when websites and apps share content through an API.",
  ],
  [
    Layers,
    "React & Next.js",
    "We use React to build interactive interfaces from reusable components. Next.js adds routing, server rendering and static page generation, so we can tailor how each page loads and updates.",
  ],
  [
    CodeXml,
    "Node.js & NestJS",
    "Node.js runs JavaScript on the server. We use NestJS to organise TypeScript APIs into modules, with separate code for handling requests, validating data and applying business rules.",
  ],
  [
    Database,
    "PostgreSQL & MongoDB",
    "PostgreSQL links records in relational tables and supports transactions that keep related changes together. MongoDB stores documents with nested fields, useful for catalogues where attributes vary by product.",
  ],
] as const;

export function Technology() {
  return (
    <PlatformSection className="night" id="technology">
      <div className={"wrap section " + css.stack}>
        <div>
          <p className="kicker">Design &amp; engineering</p>
          <h2>
            Behind the <em className="ink">interface.</em>
          </h2>
          <p className={css.lead}>
            We design the interface, build the services behind it and choose how
            your data is stored. Here’s where each technology fits.
          </p>
          <div className={css.built}>
            <h3>Built by RGS</h3>
            <p>
              EmpSure is our own employee portal. It brings hiring, onboarding,
              attendance, leave and payroll together, with different views for
              employees, managers and HR.
            </p>
            <Link className="text-link" href="/products/empsure">
              Explore EmpSure <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <div>
          {stack.map(([Icon, title, body]) => (
            <div key={title} className={css.layer} data-icon-area>
              <Icon size={26} aria-hidden />
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PlatformSection>
  );
}
