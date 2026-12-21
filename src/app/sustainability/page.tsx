import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Files,
  MonitorSmartphone,
  Wrench,
} from "lucide-react";
import { Questions } from "@/components/chapters";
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
    body: "If a supplier has already provided a document, can a verified status answer the next team’s question? Start with the checks that create avoidable copies.",
    href: "/services/data-management",
    label: "Data management",
  },
  {
    icon: MonitorSmartphone,
    title: "Make pages lighter",
    body: "Someone checking a delivery time on mobile data needs a quick answer. Show it on the page, size images for the screen and make large downloads optional.",
    href: "/services/web-development",
    label: "Web development",
  },
  {
    icon: Wrench,
    title: "Keep equipment useful",
    body: "When an office computer slows down, check its software, storage and repair options before replacing it. Keep the age of the device and its remaining security support in the decision.",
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
                The way we design a form, look after equipment or plan a shift
                can change how much time, energy and material a task takes. At
                RGS, we start with the decisions we can influence.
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
      <section className="wrap section split story">
        <div data-reveal>
          <p className="kicker">Our commitment</p>
          <h2>Who benefits from the change?</h2>
        </div>
        <div data-reveal>
          <p>
            Reducing office printing helps little if a customer has to print the
            same document at home. A quicker online service can still exclude
            someone who uses a screen reader or shares a phone.
          </p>
          <p>
            We aim to reduce avoidable waste, treat people fairly and explain
            the trade-offs behind our choices. That means hearing from the
            people most affected before deciding whether a change is worth
            keeping.
          </p>
          <Link className="text-link" href="/accessibility">
            Accessibility at RGS <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <div className="tint">
        <Questions
          label="Our priorities"
          heading="What guides our decisions"
          items={[
            [
              "Environmental responsibility",
              "Look at the whole life of a purchase. Can equipment be repaired, safely reassigned or returned through a suitable recycling route? A replacement decision should include what happens to the old device.",
            ],
            [
              "People and workplace culture",
              "Bring colleagues into the design of their working day. When planning coverage across time zones, consider shift boundaries, handover time and the effect of recurring late requests.",
            ],
            [
              "Responsible technology",
              "Keep essential information easy to reach on modest devices and slower connections. Test digital services with different input methods and offer another route when someone needs help.",
            ],
            [
              "Ethics and accountability",
              "Be clear about who can approve a change and how to question it. If a form asks for personal information, identify who needs it and why before keeping that field.",
            ],
            [
              "Community and partnerships",
              "We welcome proposals from local organisations that could use our digital skills. A useful starting point could be a practical workshop, a review of an inaccessible form or help making a community service easier to find.",
            ],
          ]}
        />
      </div>
      <section className="wrap section">
        <div className="section-top" data-reveal>
          <div>
            <p className="kicker">Practical initiatives</p>
            <h2>Small changes in everyday work.</h2>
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
              Imagine a form that gets printed twice for each request. If you
              remove the second copy, how many sheets could you save in a month?
            </p>
            <p>
              Adjust the example to match your process. The estimate assumes one
              duplicate per request and uses sheets per copy, so count both
              sides of a double-sided sheet as one.
            </p>
          </div>
          <PaperEstimate />
        </div>
      </section>
      <section className="wrap section split story">
        <div data-reveal>
          <p className="kicker">Measuring progress</p>
          <h2>How would we know it helped?</h2>
        </div>
        <div data-reveal>
          <p>
            Try the change on a single form. Keep a printed option for anyone
            who needs one and check that the digital version works with a
            keyboard, a screen reader and a phone.
          </p>
          <p>
            Compare two similar months. Look at actual paper use per request,
            how often people ask for help and how many forms come back
            incomplete. Check whether the change shifted work onto customers or
            colleagues.
          </p>
          <p>
            The calculator estimates a possible saving from the figures you
            choose. Actual results need a starting measurement and a follow-up
            under comparable conditions.
          </p>
        </div>
      </section>
      <section className="tint">
        <div className="wrap section split story">
          <div data-reveal>
            <p className="kicker">People behind the work</p>
            <h2>Shared responsibility at RGS.</h2>
            <p>
              One team can spot an opportunity. Another can check whether it
              works in practice.
            </p>
            <Link href="/team" className="text-link">
              Meet our team <ArrowUpRight size={18} />
            </Link>
          </div>
          <div data-reveal>
            <h3>Technology and IT</h3>
            <p>
              Developers can measure the size of a page. IT colleagues can check
              how it performs on older equipment and flag when a repair could
              extend the life of a device.
            </p>
            <h3 className="mt-8">Operations and people</h3>
            <p>
              Operations and HR colleagues can identify repeat paperwork, invite
              feedback on workloads and make space for people who need a
              different way to complete a task.
            </p>
            <h3 className="mt-8">Digital services and partners</h3>
            <p>
              Writers and designers can turn complex instructions into
              accessible information. Partners can help test the result with the
              people who will use it.
            </p>
          </div>
        </div>
      </section>
      <Enquire />
    </>
  );
}
