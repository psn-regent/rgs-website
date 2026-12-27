import { Suspense } from "react";
import { Questions } from "@/components/chapters";
import { SocialLinks } from "@/components/social-links";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Clock3,
  MessagesSquare,
  ShieldCheck,
  ArrowDown,
} from "lucide-react";
import { TopicPicker } from "./topic-picker";
import styles from "./contact.module.css";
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
              <div className={styles.shortcuts}>
                <a className="text-link" href="#times">
                  <Clock3 size={19} />
                  Compare London & Kochi times
                </a>
                <a className="text-link" href="#social">
                  Social profiles <ArrowDown aria-hidden size={18} />
                </a>
              </div>
            </div>
            <Suspense fallback={<Draft initial="" pending />}>
              <Enquiry />
            </Suspense>
          </div>
        </div>
      </section>
      <section
        className={"wrap section split " + styles.topics}
        id="topics"
        aria-labelledby="topics-title"
      >
        <div data-reveal>
          <p className="kicker">Choose a topic</p>
          <h2 id="topics-title">
            What brings you <em className="editorial">here?</em>
          </h2>
          <p className="lead">
            Choose the closest match and we’ll select it in the form above. You
            can change it there, and anything you’ve written will stay in place.
          </p>
          <div className={styles.support}>
            <h3>Already working with us?</h3>
            <p>
              For an urgent issue, use the support channel agreed with your
              team. If you have a ticket open, reply there so the person helping
              you can see the history.
            </p>
          </div>
        </div>
        <TopicPicker />
      </section>
      <section className="night visit" id="office">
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
      <section className="tint" id="next-steps" aria-labelledby="next-title">
        <div className={"wrap section split " + styles.next}>
          <div data-reveal>
            <p className="kicker">After you get in touch</p>
            <h2 id="next-title">
              What happens <em className="editorial">next?</em>
            </h2>
            <p className="lead">
              A first enquiry can be short. For a new project, these are the
              things we’ll work out with you.
            </p>
            <ol className={styles.steps}>
              <li>
                <h3>Who needs to be involved?</h3>
                <p>
                  We look at who uses the service and where the difficulty
                  starts. That helps us bring the right colleagues into the
                  conversation.
                </p>
              </li>
              <li>
                <h3>What needs to stay in place?</h3>
                <p>
                  We ask about existing systems, commitments and deadlines. A
                  date you can’t move can change the order of the work.
                </p>
              </li>
              <li>
                <h3>What can we do first?</h3>
                <p>
                  We agree a useful next step. That might be reviewing one page
                  together, mapping a handover or preparing an estimate.
                </p>
              </li>
            </ol>
          </div>
          <div className={styles.exchange} data-reveal>
            <p className="kicker">
              <MessagesSquare size={23} aria-hidden />
              Example conversation
            </p>
            <div>
              <h3>Your enquiry</h3>
              <p>
                “We’re replacing our website before the next intake.
                Applications still need to go into our existing student system.
                Where should we start?”
              </p>
            </div>
            <div>
              <h3>Our first question</h3>
              <p>
                “Where does an applicant move from reading about a course to
                creating a record? Could we walk through that step with someone
                from admissions?”
              </p>
            </div>
            <p className={styles.note}>
              <ShieldCheck size={22} aria-hidden />A blank form or a fictional
              example is enough. Please keep real applicant details out of your
              message.
            </p>
          </div>
        </div>
      </section>
      <section
        className={"wrap section split " + styles.social}
        id="social"
        aria-labelledby="social-title"
      >
        <div data-reveal>
          <p className="kicker">Social media</p>
          <h2 id="social-title">
            Follow <em className="editorial">Regent.</em>
          </h2>
          <p className="lead">
            Find company news, the people behind our work and updates from RGS.
            Seen a job post in your feed? Check the latest listing here before
            you apply.
          </p>
          {/* Use a document navigation so the browser waits for streamed vacancies. */}
          <a className="text-link" href="/careers#opportunities">
            Check open roles <ArrowUpRight size={18} aria-hidden />
          </a>
          <div className={styles.photo}>
            <Image
              src="/art/story-mobile.webp"
              alt=""
              width={1024}
              height={502}
              unoptimized
            />
          </div>
        </div>
        <div data-reveal>
          <SocialLinks />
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
