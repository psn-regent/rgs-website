import { Explorer } from "@/components/explorers";
import { connection } from "next/server";
import { Questions } from "@/components/chapters";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  MessagesSquare,
  MonitorSmartphone,
  Clock3,
  CalendarDays,
} from "lucide-react";
import { Highlights } from "@/components/highlights";
import { Growth } from "./growth";
import styles from "./careers.module.css";
import { AccordionItem } from "@/components/accordion-item";
import { vacancies } from "@/lib/vacancies";
import { PageHead } from "@/components/ui";
import { pages, site } from "@/content/site";
import { meta } from "@/lib/seo";
export const metadata = meta("/careers", pages.careers, "admissions");
export default async function Careers() {
  await connection();
  const jobs = await vacancies();
  return (
    <>
      <PageHead
        path="/careers"
        label="Careers"
        {...pages.careers}
        image="admissions"
        action={["See current opportunities", "#opportunities"]}
      />
      <section
        className={"wrap section split " + styles.life}
        id="life-at-rgs"
        aria-labelledby="life-title"
      >
        <div className={styles.workshop} data-reveal>
          <Image
            src="/art/workshop.webp"
            alt=""
            width={1200}
            height={900}
            unoptimized
          />
        </div>
        <div data-reveal>
          <p className="kicker">Life at RGS</p>
          <h2 id="life-title">
            Work with the people who{" "}
            <em className="editorial">use what you build.</em>
          </h2>
          <p className="lead">
            At RGS, the person who can tell you whether an idea works might be a
            colleague in the next team.
          </p>
          <p>
            Take EmpSure, the employee portal we built. A new starter wants to
            know what to bring on day one. HR needs to see which documents have
            arrived. Both depend on the same screen making sense.
          </p>
          <p>
            That gives a designer, a developer and an HR colleague something to
            work out together. If you enjoy seeing how people use your work and
            hearing what you missed, you’ll recognise the appeal.
          </p>
          <div className={styles.links}>
            <Link className="text-link" href="/team">
              Meet our team <ArrowUpRight size={18} />
            </Link>
            <Link className="text-link" href="/products/empsure">
              Explore EmpSure <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <Explorer careers />
      <Growth />
      <section
        className="tint"
        id="inclusion"
        aria-labelledby="inclusion-title"
      >
        <div className={"wrap section " + styles.inclusion}>
          <div className="section-top" data-reveal>
            <div>
              <p className="kicker">Diversity &amp; inclusion</p>
              <h2 id="inclusion-title">
                More than one way to <em className="editorial">contribute.</em>
              </h2>
            </div>
          </div>
          <Highlights
            items={[
              {
                icon: BookOpen,
                title: "Different routes in",
                body: "Experience can come from a degree, a career change, a personal project or time spent helping a community. Tell us what that experience taught you about the work.",
                example:
                  "Someone moving from retail into support might explain how they handled a difficult return, worked out what went wrong and kept the customer informed.",
              },
              {
                icon: MessagesSquare,
                title: "Space to speak up",
                body: "Some people think out loud. Others want to read the details first. A sketch, a written note or a question after a meeting can change a decision.",
                example:
                  "When reviewing a new form, a colleague who answers calls might spot a phrase that customers regularly misunderstand. A note on the draft gives the designer a chance to fix it.",
              },
              {
                icon: MonitorSmartphone,
                title: "Access from the start",
                body: "If a format or an interview arrangement makes it harder to show your skills, tell us what would help. You can focus on the practical change you need.",
                example:
                  "You might ask for a task in a format your screen reader can read, or for written instructions alongside a verbal brief. We can discuss the options with you.",
              },
            ]}
          />
        </div>
      </section>
      <section
        className={"night " + styles.hours}
        id="working-hours"
        aria-labelledby="hours-title"
      >
        <div className="wrap section split">
          <div data-reveal>
            <p className="kicker">Working hours &amp; flexibility</p>
            <h2 id="hours-title">
              How would the role <em className="ink">fit your day?</em>
            </h2>
            <p className="lead">
              Some work needs cover at a particular time. Other tasks can move
              around a meeting, a handover or a deadline.
            </p>
            <p>
              For example, someone taking calls needs to be available when the
              line opens. A designer preparing the next set of campaign visuals
              may have more room to plan their day around the review.
            </p>
            <p>
              If you need a particular start or finish time, ask which hours are
              fixed and where there’s flexibility. The answer depends on the
              role, the team and the client.
            </p>
          </div>
          <div className={styles.overlap} data-reveal>
            <CalendarDays size={34} aria-hidden />
            <h3>A UK meeting from Kochi</h3>
            <p>
              For a role that works with a UK team, a regular London meeting can
              move by an hour in India when the UK clocks change.
            </p>
            <table>
              <caption className="sr-only">
                Example local times for the same London meeting
              </caption>
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">London</th>
                  <th scope="col">Kochi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">January</th>
                  <td>10 am</td>
                  <td>3.30 pm</td>
                </tr>
                <tr>
                  <th scope="row">July</th>
                  <td>10 am</td>
                  <td>2.30 pm</td>
                </tr>
              </tbody>
            </table>
            <a className="text-link" href="#times">
              <Clock3 aria-hidden size={19} />
              Compare local times
            </a>
          </div>
        </div>
      </section>
      <div className="wrap section split story items-start" id="opportunities">
        <section className={styles.roleAdvice}>
          <p className="kicker">Current opportunities</p>
          <h2>
            Is this the <em className="editorial">right role for you?</em>
          </h2>
          <p>
            Start with the day-to-day responsibilities. Which ones could you
            take on now? Which would you like to learn from someone on the team?
            Bring both answers to the conversation.
          </p>
          <div className="field-note">
            <h3>A question worth asking us</h3>
            <p>
              “What would you trust me to handle on my own first, and who would
              I turn to if I got stuck?” The answer can tell you a lot about the
              team you’d be joining.
            </p>
          </div>
        </section>
        <section>
          <h2 className="mb-6">Open roles</h2>
          {jobs?.length ? (
            jobs.map((j) => (
              <AccordionItem key={j.id} label={j.title}>
                <p>
                  {j.location}
                  {j.closing &&
                    " · Apply by " +
                      new Date(j.closing).toLocaleDateString("en-GB", {
                        dateStyle: "long",
                        timeZone: "UTC",
                      })}
                </p>
                <p className="whitespace-pre-wrap">{j.description}</p>
                <a
                  className="text-link mb-5"
                  href={
                    "mailto:" +
                    site.email +
                    "?subject=" +
                    encodeURIComponent("Vacancy enquiry – " + j.title)
                  }
                >
                  Ask about this role <ArrowUpRight size={18} />
                </a>
              </AccordionItem>
            ))
          ) : (
            <p className="vacancy-notice">
              {jobs
                ? "There are no vacancies listed here at the moment. Check back for new openings or contact us about working at RGS."
                : "We can’t load current openings. Please check back later or contact us for details."}
            </p>
          )}
          <p>
            Before you apply, check the location and closing date on the
            listing. Choose an example of your work that shows how you would
            handle one of the responsibilities in the role.
          </p>
          <a href="#team-examples" className="text-link">
            Try a sample task <ArrowUpRight size={18} />
          </a>
          <br />
          <Link className="text-link" href="/contact?topic=careers">
            Contact us about careers <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
      <Questions
        label="Applying to RGS"
        heading="Preparing to get in touch"
        intro="Choose one piece of work you know well. Describe what you noticed, the decision you made and how you found out whether it helped. A course project or volunteer role can work just as well."
        example={[
          "A portfolio example",
          "“People kept missing the last step in a booking form. I watched two colleagues use it, changed the button label and tested the revised version on a phone.” A short account like this makes your contribution clear.",
        ]}
        items={[
          [
            "What should I include in an enquiry?",
            "Mention the role or team, where you are based and a piece of work you would like to discuss. If the listing gives an application route or closing date, follow that guidance.",
          ],
          [
            "What if I’m changing careers or returning after a break?",
            "Pick a requirement in the listing and show us where you have used that skill. You can talk about recent learning, a previous role or a project outside work. If a qualification is essential, check the listing before applying.",
          ],
          [
            "What if my work is confidential?",
            "Explain a problem, the choices you made and what changed. A fictional example or a sketch with invented data is enough to start a conversation. Keep client names, personal details and internal files private.",
          ],
          [
            "Can I ask for an adjustment?",
            "Yes. Choose Careers on the contact form and describe the format or practical change that would help you. There is no need to include a medical history.",
          ],
        ]}
      />
    </>
  );
}
