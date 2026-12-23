import { FooterTide, EnquiryRibbons, RingLights } from "./currents";
import { CopyEmail, FooterRule } from "./footer-controls";
import { categories } from "./service-menu";
import { TimeBridge } from "./time-bridge";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  ChevronRight,
  Phone,
  MapPin,
  ShieldCheck,
  Accessibility,
} from "lucide-react";
import { Schema } from "@/lib/seo";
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
      {image && <RingLights />}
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
      <EnquiryRibbons />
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
      </div>
      <div className="footer-directory">
        <div className="footer-waves">
          <FooterTide />
        </div>
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <div>
              <Link href="/" className="logo">
                <Image
                  src="/regent-white.svg"
                  width={1005}
                  height={324}
                  alt="Regent Global Services home"
                  unoptimized
                />
              </Link>
              <p>
                Technology, digital services and business support across
                industries.
              </p>
            </div>
            <address>
              <div className="footer-email">
                <a id="footer-email" href={"mailto:" + site.email}>
                  <span className="footer-label">{site.email}</span>
                  <ArrowUpRight size={20} aria-hidden />
                </a>
                <CopyEmail />
              </div>
              <a href={"tel:" + site.phone.replaceAll(" ", "")}>
                <Phone size={17} aria-hidden />
                <span className="footer-label">{site.phone}</span>
              </a>
              <a
                className="footer-location"
                href={
                  "https://www.google.com/maps/search/?api=1&query=" +
                  encodeURIComponent(site.office.join(", "))
                }
              >
                <MapPin size={19} aria-hidden />
                <span>
                  <span className="footer-label">
                    {site.office[0]},{" "}
                    <span className="inline-block">{site.office[1]}</span>
                    <br />
                    {site.office[2]}
                  </span>{" "}
                  <ArrowUpRight size={15} aria-hidden />
                </span>
              </a>
            </address>
          </div>
          <nav aria-label="Company" className="footer-company">
            <h2 className="kicker">Company</h2>
            <ul>
              {[
                ["/about", "About us"],
                ["/team", "Our team"],
                ["/sustainability", "Sustainability"],
                ["/products/empsure", "EmpSure"],
                ["/insights", "Insights"],
                ["/careers", "Careers"],
                ["/contact", "Contact us"],
              ].map(([url, label]) => (
                <li key={url}>
                  <Link href={url}>
                    <span className="footer-label">{label}</span>
                    <ArrowUpRight size={16} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services" className="footer-services">
            <h2 className="kicker">Services</h2>
            <ul>
              {menuServices.map(({ slug, name }) => {
                const [Icon] = categories[slug as keyof typeof categories];
                return (
                  <li key={slug}>
                    <Link href={"/services/" + slug}>
                      <Icon size={20} strokeWidth={1.65} aria-hidden />
                      <span>{name}</span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link className="footer-all" href="/services">
                  <span className="footer-label">View all services</span>
                  <ArrowRight size={18} aria-hidden />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <FooterRule />
      <div className="wrap foot-end">
        <small>
          © {new Date().getFullYear()} Regent Global Services Pvt. Ltd.
        </small>
        <nav aria-label="Website policies">
          <Link href="/privacy">
            <ShieldCheck size={17} aria-hidden />
            <span className="footer-label">Privacy</span>
          </Link>
          <Link href="/accessibility">
            <Accessibility size={18} aria-hidden />
            <span className="footer-label">Accessibility</span>
          </Link>
        </nav>
        <a href="#top" className="footer-up" aria-label="Back to top">
          <span>Back to top</span>
          <span aria-hidden="true">
            <ArrowUp size={18} />
          </span>
        </a>
      </div>
    </footer>
  );
}
