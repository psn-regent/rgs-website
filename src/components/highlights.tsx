import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { AccordionItem } from "./accordion-item";
import Link from "next/link";
import { number } from "@/content/site";
import { Flow } from "./currents";

type Highlight = {
  icon: LucideIcon;
  title: string;
  body: string;
} & ({ example: string } | { href: string; label: string });

function Emblem({ icon: Icon, index }: { icon: LucideIcon; index: number }) {
  return (
    <div className="emblem" aria-hidden="true">
      <span className="emblem-index">{number(index)}</span>
      <Flow className="stardust" viewBox="0 0 440 188">
        {[0, 1, 2].map((layer) => (
          <g
            key={layer}
            className="dust"
            style={{ animationDelay: -4 * layer + "s" }}
          >
            {Array.from({ length: 18 }, (_, i) => {
              const n = i + layer * 18 + index * 17;
              return (
                <circle
                  key={i}
                  cx={((n * 79 + 13) % 429) + 5}
                  cy={((n * n * 37 + 13 * n) % 171) + 9}
                  r={[0.85, 1.4, 2, 1][n % 4]}
                  opacity={0.17 + (n % 5) * 0.09}
                />
              );
            })}
          </g>
        ))}
      </Flow>
      <div className="emblem-orbit">
        <span />
        <span />
      </div>
      <div className="emblem-core">
        <span />
        <span />
        <span>
          <Icon size={48} strokeWidth={1.55} />
        </span>
      </div>
    </div>
  );
}

export function Highlights({ items }: { items: Highlight[] }) {
  return (
    <div className="highlights" id="highlights">
      {items.map((item, i) => (
        <article key={item.title} data-reveal>
          <Emblem index={i} icon={item.icon} />
          <div className="highlight-copy">
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            {"example" in item ? (
              <AccordionItem
                className="worked-example"
                label={
                  <>
                    See an example
                    <span className="sr-only"> of {item.title}</span>
                  </>
                }
              >
                <p>{item.example}</p>
              </AccordionItem>
            ) : (
              <Link className="text-link" href={item.href}>
                {item.label}
                <ArrowUpRight size={18} />
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
