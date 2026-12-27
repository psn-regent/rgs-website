import { Suspense } from "react";
import { Questions } from "@/components/chapters";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight, Clock3 } from "lucide-react";
import { site, pages } from "@/content/site";
import { Crumbs } from "@/components/ui";
import { Draft, Enquiry } from "./draft";
import { meta } from "@/lib/seo";
export const metadata = meta("/contact", pages.contact);
export default function Contact() {
  return (
    <>
      <section className="contact-intro">
        <div className="wrap">
          <Crumbs items={[["Contact", "/contact"]]} />
          <div className="conversation">
            <div className="contact-title">
              <p className="kicker">Contact Regent Global Services</p>
              <h1>
                {pages.contact.h1.split(" ")[0]}{" "}
                <em className="editorial">
                  {pages.contact.h1.split(" ").slice(1).join(" ")}
                </em>
              </h1>
              <p className="lead">{pages.contact.description}</p>
              <address>
                <a href={"mailto:" + site.email}>
                  <span>
                    <Mail size={22} />
                  </span>
                  <div>
                    <small>Email our team</small>
                    {site.email}
                  </div>
                  <ArrowUpRight size={20} />
                </a>
                <a href={"tel:" + site.phone.replaceAll(" ", "")}>
                  <span>
                    <Phone size={22} />
                  </span>
                  <div>
                    <small>Call Kochi</small>
                    {site.phone}
                  </div>
                  <ArrowUpRight size={20} />
                </a>
              </address>
              <a className="text-link" href="#times">
                <Clock3 size={19} />
                Compare London & Kochi times
              </a>
            </div>
            <Suspense fallback={<Draft initial="" pending />}>
              <Enquiry />
            </Suspense>
          </div>
        </div>
      </section>
      <section className="night visit">
        <Image
          src="/art/kochi.webp"
          width={2172}
          height={724}
          unoptimized
          alt=""
        />
        <div className="wrap section">
          <p className="kicker">Where we work</p>
          <h2>Our Kochi office</h2>
          <address>
            {site.office.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </address>
          <p className="office-visit">
            Planning a visit? Share your preferred date and who you’re meeting
            so we can confirm the meeting point and any access arrangements
            before you travel.
          </p>
          <a
            className="text-link"
            href={
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(site.office.join(", "))
            }
          >
            <MapPin size={19} />
            View on Google Maps
            <ArrowUpRight size={18} />
          </a>
          <div className="remote-meeting">
            <h3>Meeting online?</h3>
            <p>
              Include your city and two convenient times in your enquiry. We’ll
              use your time zone when we agree a meeting.
            </p>
            <a className="text-link" href="#times">
              <Clock3 size={18} aria-hidden />
              Find a time across time zones
            </a>
          </div>
        </div>
      </section>
      <div>
        <Questions
          label="Planning the conversation"
          heading="Who should be involved?"
          intro="The colleague who first notices a problem and the person who can approve a change may be in different teams. A short account from each can save a meeting."
          example={[
            "A useful first message",
            "“Our sales team receives quote requests from three branches. Two people sometimes reply to the same buyer. Could we review how enquiries are assigned before our next campaign?”",
          ]}
          items={[
            [
              "We’re exploring a UK partnership. Where do we begin?",
              "Start with the person responsible for the work and a colleague who handles it day to day. Include a couple of suitable times with your time zone. You can compare London and Kochi times below.",
            ],
            [
              "The issue crosses departments. Which topic should I pick?",
              "Choose the place where someone first notices the problem, or use General enquiry. Tell us what happens just before and after that point so we can involve the appropriate teams.",
            ],
            [
              "Can I send an example from a live case?",
              "Please use fictional data and leave out customer identifiers, personal documents, account details and screenshots of live systems. If a later review needs access, we’ll discuss the route with your nominated lead.",
            ],
            [
              "I’m a student looking for help with a record. Who can help?",
              "Please use your institution’s official student support channel. Your college or university can verify your identity and check the details of an individual case.",
            ],
          ]}
        />
      </div>
    </>
  );
}
