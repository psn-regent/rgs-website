import { Highlights } from "@/components/highlights";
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
          <p>
            Consider a supplier who needs to sign and return a form. Moving it
            online saves paper in our office. What does the supplier now have to
            do?
          </p>
          <div className="field-note">
            <h3>Try the whole task on a phone</h3>
            <p>
              Open the request, attach a document and keep a copy of the
              confirmation. Where would someone need a printer, a second device
              or help from a colleague?
            </p>
          </div>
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
          <div className="field-note">
            <h3>If the connection drops</h3>
            <p>
              Try again on a slow connection. Can the supplier tell whether the
              form arrived, or will they send a second copy just in case?
            </p>
          </div>
          <Link className="text-link" href="/accessibility">
            Accessibility at RGS <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <div className="tint">
        <Questions
          label="Our priorities"
          heading="What guides our decisions"
          intro="We consider who gains time, who takes on extra work and what happens to the resources we already have. The answers can change which option makes sense."
          example={[
            "Before replacing a laptop",
            "Check which tasks it struggles with, whether a repair would help and how long it can still receive updates. A device that can safely serve another team has a different future from one that can no longer be supported.",
          ]}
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
        <Highlights items={priorities} />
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
            <div className="field-note">
              <h3>Before you count the saving</h3>
              <p>
                Follow a copy to its last reader. If they use it to approve a
                payment, agree where they’ll find the approval record once the
                paper copy goes.
              </p>
            </div>
          </div>
          <PaperEstimate />
        </div>
      </section>
      <section className="wrap section split story">
        <div data-reveal>
          <p className="kicker">Measuring progress</p>
          <h2>How would we know it helped?</h2>
          <table className="usage-comparison">
            <caption>Example monthly figures</caption>
            <thead>
              <tr>
                <th scope="col">Measure</th>
                <th scope="col">Before</th>
                <th scope="col">After</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Requests</th>
                <td>400</td>
                <td>300</td>
              </tr>
              <tr>
                <th scope="row">Sheets used</th>
                <td>800</td>
                <td>600</td>
              </tr>
              <tr>
                <th scope="row">Sheets per request</th>
                <td>2</td>
                <td>2</td>
              </tr>
            </tbody>
          </table>
          <div className="field-note">
            <h3>Compare like with like</h3>
            <p>
              The lower total here comes from fewer requests. Each request still
              takes two sheets. The next place to look is the extra copy made at
              approval.
            </p>
          </div>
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
            <div className="field-note">
              <h3>A practical test for a new page</h3>
              <p>
                Give someone an older phone and a task, such as finding the
                right application form. Ask where they had to wait, zoom in or
                start again. That gives each team something concrete to improve.
              </p>
            </div>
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
