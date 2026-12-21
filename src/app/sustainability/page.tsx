import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Files,
  MonitorSmartphone,
  Wrench,
} from "lucide-react";
import { Crumbs, Enquire } from "@/components/ui";
import { pages } from "@/content/site";
import { meta } from "@/lib/seo";
import { PaperEstimate } from "./paper-estimate";

export const metadata = meta(
  "/sustainability",
  pages.sustainability,
  "backwaters",
);
const priorities = [
  {
    icon: Files,
    title: "Ask once",
    body: "When two departments need the same certificate, check whether the second team can use a verified status. It may save a student another trip to a printer and keep an extra copy out of an inbox.",
    href: "/services/admissions-support",
    label: "Admissions support",
  },
  {
    icon: MonitorSmartphone,
    title: "Make pages lighter",
    body: "A student checking a deadline on mobile data needs the date quickly. Put it on the page, size images for the screen and make large downloads optional.",
    href: "/services/web-development",
    label: "Web development",
  },
  {
    icon: Wrench,
    title: "Keep equipment useful",
    body: "When a classroom computer slows down, check its software, storage and repair options before replacing it. Keep the age of the device and its remaining security support in the decision.",
    href: "/services/managed-it",
    label: "Managed IT",
  },
];
export default function Sustainability() {
  return (
    <>
      <section className="eco-top">
        <div className="wrap">
          <Crumbs
            items={[
              ["About us", "/about"],
              ["Sustainability", "/sustainability"],
            ]}
          />
          <div className="eco-hero">
            <div>
              <p className="kicker">Sustainability</p>
              <h1>{pages.sustainability.h1}</h1>
              <p className="lead">
                An extra printout takes seconds. Repeat it for every student,
                every term, and it’s worth asking why the second copy exists.
              </p>
              <a href="#paper" className="text-link">
                Try the paper calculator <ArrowDown size={18} />
              </a>
            </div>
            <div>
              <Image
                src="/art/backwaters.webp"
                width={1260}
                height={840}
                priority
                unoptimized
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker">Where we can help</p>
            <h2>Three places to start.</h2>
          </div>
        </div>
        <div className="steps priorities">
          {priorities.map(({ icon: Icon, title, body, href, label }) => (
            <div key={title} data-reveal>
              <span className="tile">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
              <Link href={href} className="text-link">
                {label}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section className="night" id="paper">
        <div className="wrap section split">
          <div className="story">
            <p className="kicker">Paper calculator</p>
            <h2>What would one fewer copy change?</h2>
            <p>
              Imagine a form that gets printed twice for every applicant. If the
              second copy can be removed, how many sheets could you avoid using
              in one intake?
            </p>
            <p>
              Adjust the example to match your process. The estimate assumes one
              duplicate per person and uses sheets per copy, so count both sides
              of a double-sided sheet as one.
            </p>
          </div>
          <PaperEstimate />
        </div>
      </section>
      <section className="wrap section split story">
        <div data-reveal>
          <p className="kicker">Checking the result</p>
          <h2>Does it work for everyone?</h2>
        </div>
        <div data-reveal>
          <p>
            Try the change on a single form. Keep a printed option for anyone
            who needs one and check that the digital version works with a
            keyboard, a screen reader and a phone.
          </p>
          <p>
            Compare actual printing, repeat requests and completion problems
            over two similar intakes. If students now have to print the form at
            home, the waste has simply moved.
          </p>
          <Link href="/accessibility" className="text-link">
            Accessibility at RGS <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <Enquire />
    </>
  );
}
