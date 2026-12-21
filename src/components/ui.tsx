import { TimeBridge } from "./time-bridge";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ArrowUp, ChevronRight } from "lucide-react";
import { Schema } from "@/lib/seo";
import { studioEnabled } from "@/lib/hosting";
import { site } from "@/content/site";
import { menuServices } from "@/content/services";

export function Art({
  image,
  priority = false,
}: {
  image: string;
  priority?: boolean;
}) {
  if (image.startsWith("story-"))
    return (
      <Image
        src={"/art/" + image + ".webp"}
        unoptimized
        width={1024}
        height={502}
        priority={priority}
        alt=""
        className="editorial-photo"
      />
    );
  return (
    <Image
      src={"/art/" + image + ".webp"}
      unoptimized
      width={627}
      height={627}
      priority={priority}
      alt=""
      className="glass"
    />
  );
}
export function Crumbs({ items }: { items: [string, string][] }) {
  const trail = [["Home", "/"], ...items];
  return (
    <>
      <Schema
        data={{
          "@type": "BreadcrumbList",
          itemListElement: trail.map(([name, url], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: site.origin + url,
          })),
        }}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        {trail.map(([name, url], i) =>
          i === trail.length - 1 ? (
            <span key={url} aria-current="page">
              {name}
            </span>
          ) : (
            <span key={url}>
              <Link href={url}>{name}</Link>
              <ChevronRight aria-hidden size={14} />
            </span>
          ),
        )}
      </nav>
    </>
  );
}
export function PageHead({
  path,
  label,
  h1,
  description,
  image,
}: {
  path: string;
  label: string;
  h1: string;
  description: string;
  image?: string;
}) {
  return (
    <section className="tint inner-head">
      <div className="wrap">
        <Crumbs items={[[label, path]]} />
        <div className="inside-head">
          <div>
            <h1>{h1}</h1>
            <p className="lead">{description}</p>
          </div>
          {image && <Art image={image} priority />}
        </div>
      </div>
    </section>
  );
}
export function Enquire({ service }: { service?: string }) {
  return (
    <section className="enquire">
      <svg
        viewBox="0 0 960 300"
        fill="none"
        aria-hidden
        preserveAspectRatio="none"
        className="ribbons"
      >
        {Array.from({ length: 30 }, (_, i) => (
          <path
            key={i}
            stroke="#80f1e4"
            strokeWidth="1"
            opacity=".34"
            d={`M0 ${350 + i * 4} Q360 ${425 - i * 8} 490 ${195 + i * 4} T990 ${-60 + i * 8}`}
          />
        ))}
      </svg>
      <div
        className="wrap flex flex-wrap justify-between items-center gap-8"
        data-reveal
      >
        <h2>
          {service
            ? "Talk to us about " +
              service.charAt(0).toLowerCase() +
              service.slice(1) +
              "."
            : "Where could your team use a hand?"}
        </h2>
        <Link
          href={
            service
              ? "/contact?service=" + encodeURIComponent(service)
              : "/contact"
          }
          className="pill light"
        >
          Start a conversation <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <TimeBridge />
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo">
              <Image
                src="/regent.png"
                width={1099}
                height={354}
                alt="Regent Global Services home"
                unoptimized
              />
            </Link>
            <p className="foot-story">
              Technology, digital services and business support across
              industries.
            </p>
            <p>
              {site.office.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </p>
            <a className="text-link" href={"mailto:" + site.email}>
              {site.email} <ArrowUpRight size={16} />
            </a>
            <div>
              <a
                href={"tel:" + site.phone.replaceAll(" ", "")}
                className="text-link"
              >
                {site.phone}
              </a>
            </div>
          </div>
          <nav aria-label="Company">
            <h2>Company</h2>
            {[
              ["/about", "About us"],
              ["/team", "Our team"],
              ["/sustainability", "Sustainability"],
              ["/products/empsure", "EmpSure"],
              ["/insights", "Insights"],
              ["/careers", "Careers"],
              ["/contact", "Contact us"],
            ].map(([url, label]) => (
              <Link href={url} key={url}>
                {label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Services">
            <h2>
              <Link href="/services">
                Services <ArrowRight size={16} />
              </Link>
            </h2>
            <div>
              {menuServices.map((s) => (
                <Link href={"/services/" + s.slug} key={s.slug}>
                  {s.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
        <div className="foot-end flex items-center flex-wrap">
          <small>
            © {new Date().getFullYear()} Regent Global Services Pvt. Ltd.
          </small>
          <Link href="/privacy">Privacy</Link>
          <Link href="/accessibility">Accessibility</Link>
          {/* Enter Studio in a fresh document, even from its own footer. */}
          {studioEnabled && <a href="/studio">Staff login</a>}
          <a href="#top" aria-label="Back to top" className="circle">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
