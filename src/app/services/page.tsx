import { Explorer } from "@/components/explorers";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Art, PageHead, Enquire } from "@/components/ui";
import { services } from "@/content/services";
import { number, pages, site } from "@/content/site";
import { meta, Schema } from "@/lib/seo";
export const metadata = meta("/services", pages.services, "platforms");
export default function Services() {
  return (
    <>
      <PageHead
        path="/services"
        label="Services"
        {...pages.services}
        image="platforms"
        action={["Find a service for your situation", "#service-finder"]}
      />
      <Explorer />
      <Schema
        data={{
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.name,
            url: site.origin + "/services/" + s.slug,
          })),
        }}
      />
      <div className="wrap section catalogue">
        <nav aria-label="Jump to a service">
          <h2>Find a service</h2>
          {services.map((s, i) => (
            <a href={"#" + s.slug} key={s.slug}>
              <span className="index">{number(i)}</span>
              {s.name}
            </a>
          ))}
        </nav>
        <div>
          {services.map((s) => (
            <section
              key={s.slug}
              id={s.slug}
              className="catalogue-item"
              data-art-trigger
              data-reveal
            >
              <div className="flex items-center gap-5">
                <Art image={s.image} />
                <h2>{s.name}</h2>
              </div>
              <p>{s.overview}</p>
              <ul>
                {(
                  s.highlights ?? s.scope.slice(0, 3).map(([title]) => title)
                ).map((title) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
              <Link className="text-link" href={"/services/" + s.slug}>
                Explore {s.name.charAt(0).toLowerCase() + s.name.slice(1)}{" "}
                <ArrowUpRight size={20} />
              </Link>
            </section>
          ))}
        </div>
      </div>
      <Enquire />
    </>
  );
}
