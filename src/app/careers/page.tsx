import { Explorer } from "@/components/explorers";
import { connection } from "next/server";
import { Questions } from "@/components/chapters";
import { Plus, ArrowUpRight } from "lucide-react";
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
      <div className="wrap section split story items-start" id="opportunities">
        <section>
          <p className="kicker">Working at RGS</p>
          <h2>See where your work lands.</h2>
          <p>
            A developer changes a booking form. A support colleague checks it
            against the questions they heard yesterday. A designer makes the
            next step easier to spot on a phone.
          </p>
          <p>
            Our teams bring different skills to the same question. What would
            make the customer’s day easier?
          </p>
          <div className="field-note">
            <h3>Show how you made a decision</h3>
            <p>
              Think of a time when you spotted something a colleague missed.
              What did you check, who did you involve and how did you know the
              change helped? A study project or volunteer role can give you a
              good example.
            </p>
          </div>
        </section>
        <section>
          <h2 className="mb-6">Open roles</h2>
          {jobs?.length ? (
            jobs.map((j) => (
              <details name="page-accordion" key={j.id}>
                <summary>
                  {j.title}
                  <Plus />
                </summary>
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
              </details>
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
          <a
            className="text-link"
            href={"mailto:" + site.email + "?subject=Careers%20enquiry"}
          >
            Contact us about careers <ArrowUpRight size={18} />
          </a>
        </section>
      </div>
      <Explorer careers />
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
            "What if my work is confidential?",
            "Explain a problem, the choices you made and what changed. A fictional example or a sketch with invented data is enough to start a conversation. Keep client names, personal details and internal files private.",
          ],
          [
            "Can I ask for an adjustment?",
            "Yes. Use the careers email link to describe the format or practical change that would help you. There is no need to include a medical history.",
          ],
        ]}
      />
    </>
  );
}
