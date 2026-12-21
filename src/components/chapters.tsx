import {
  ArrowUpRight,
  GitBranch,
  CheckCheck,
  MessagesSquare,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { Art } from "./ui";
import type { Article } from "@/content/articles";
export function PostGrid({
  posts,
  home = false,
}: {
  posts: Omit<Article, "body">[];
  home?: boolean;
}) {
  const Heading = home ? "h3" : "h2";
  return (
    <div className="post-grid">
      {posts.map((a) => (
        <article key={a.slug} data-reveal>
          <Link href={"/insights/" + a.slug}>
            <div className="tint">
              <Art image={a.image} />
            </div>
            <p className="kicker">{a.category}</p>
            <Heading>{a.title}</Heading>
            <p>{a.description}</p>
            <span className="text-link">
              Read article <ArrowUpRight size={18} />
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}
const steps = [
  [
    GitBranch,
    "Agree when to meet",
    "We agree when our working hours overlap, which tasks RGS can handle independently and who to contact when a decision can’t wait.",
  ],
  [
    MessagesSquare,
    "Test a handover",
    "Take a sample order that arrives after your office closes. We check the details and flag any questions for your team to answer when they start work.",
  ],
  [
    CheckCheck,
    "Check the next shift can act",
    "We review the first few handovers together. Can the next person see what’s done, who owns the next step and when the customer expects a reply?",
  ],
] as const;
export function Approach() {
  return (
    <section className="tint">
      <div className="wrap section">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker">Working across time zones</p>
            <h2>
              How we work around <em className="editorial">your hours.</em>
            </h2>
          </div>
          <Link className="text-link" href="/about">
            How we work <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="steps">
          {steps.map(([Icon, title, body]) => (
            <div key={title} data-reveal>
              <span className="tile">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Questions({
  label,
  heading,
  items,
}: {
  label: string;
  heading: string;
  items: string[][];
}) {
  return (
    <section className="wrap section split questions">
      <div>
        <p className="kicker">{label}</p>
        <h2>{heading}</h2>
      </div>
      <div>
        {items.map(([q, a]) => (
          <details name="page-accordion" key={q}>
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
