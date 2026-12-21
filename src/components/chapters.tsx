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
    "Map the handover",
    "Walk us through a case that gets stuck. Together we identify what can move to Kochi, which decisions stay with you and when someone needs a reply.",
  ],
  [
    MessagesSquare,
    "Rehearse a busy day",
    "Use fictional cases to practise a routine request, a missing document and a decision that can’t wait. Agree who takes each one during UK working hours.",
  ],
  [
    CheckCheck,
    "Review the exceptions",
    "Start with a single project or queue. Review reopened cases, repeated requests and waiting times together before deciding whether to extend the work.",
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
              From Kochi to <em className="editorial">your team.</em>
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
