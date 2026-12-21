import { connection } from "next/server";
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
      />
      <div className="wrap section split story items-start">
        <section>
          <p className="kicker">Working at RGS</p>
          <h2>See where your work lands.</h2>
          <p>
            A developer changes an application form. An admissions colleague
            checks it against the questions they heard yesterday. A designer
            makes the next step easier to spot on a phone.
          </p>
          <p>
            Our teams bring different skills to the same question. What would
            make the student’s day easier?
          </p>
        </section>
        <section>
          <h2 className="mb-6">Open roles</h2>
          {jobs?.length ? (
            jobs.map((j) => (
              <details key={j.id}>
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
            <p>
              {jobs
                ? "There are no vacancies listed here at the moment. Check back for new openings or contact us about working at RGS."
                : "We can’t load current openings. Please check back later or contact us for details."}
            </p>
          )}
          <a
            className="text-link"
            href={"mailto:" + site.email + "?subject=Careers%20enquiry"}
          >
            Contact us about careers <ArrowUpRight size={18} />
          </a>
        </section>
      </div>
    </>
  );
}
