import { Highlights } from "@/components/highlights";
import {
  ArrowUpRight,
  Clock3,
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
    Clock3,
    "Agree when to meet",
    "We agree when our working hours overlap, which tasks RGS can handle independently and who to contact when a decision can’t wait.",
    "A London team keeps 10 to 11 am free for decisions. Outside that hour, RGS can verify orders and flag price changes for approval.",
  ],
  [
    MessagesSquare,
    "Test a handover",
    "Take a sample order that arrives after your office closes. We check the details and flag any questions for your team to answer when they start work.",
    "An order arrives at 7 pm in London. The next morning, the team finds the order reference, the address check and one question about delivery.",
  ],
  [
    CheckCheck,
    "Check the next shift can act",
    "We review the first few handovers together. Can the next person see what’s done, who owns the next step and when the customer expects a reply?",
    "A colleague picks up the order without a call. They can see who will confirm delivery and when the customer needs an update.",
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
        <Highlights
          items={steps.map(([icon, title, body, example]) => ({
            icon,
            title,
            body,
            example,
          }))}
        />
      </div>
    </section>
  );
}
export function Questions({
  label,
  heading,
  intro,
  example,
  items,
}: {
  label: string;
  heading: string;
  intro: string;
  example: [string, string];
  items: string[][];
}) {
  return (
    <section className="wrap section split questions question-guide">
      <div data-reveal>
        <p className="kicker">{label}</p>
        <h2>{heading}</h2>
        <p className="question-intro">{intro}</p>
        <div className="field-note">
          <h3>{example[0]}</h3>
          <p>{example[1]}</p>
        </div>
      </div>
      <div>
        {items.map(([q, a], i) => (
          <details name="page-accordion" key={q} open={i === 0}>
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
