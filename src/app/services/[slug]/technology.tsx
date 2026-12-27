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
    "For a small site that rarely changes, a few HTML and CSS pages can be enough. WordPress gives editors control over pages. Strapi lets a website and app share content through an API.",
  ],
  [
    Layers,
    "React & Next.js",
    "We design the interface around the people using it. A search page, booking form and account dashboard can share controls, typography and feedback while each has its own layout.",
  ],
  [
    CodeXml,
    "Node.js & NestJS",
    "We build the services behind the screens. When a manager approves a request, the server checks their permissions, records the decision and passes the update to the right system.",
  ],
  [
    Database,
    "PostgreSQL & MongoDB",
    "We choose storage around the records you keep. Linked requests, balances and approvals suit a relational model. A catalogue with different attributes for every product family may suit documents.",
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
            We choose technology around who needs to make changes, how often the
            data moves and what happens when a connection fails.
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
