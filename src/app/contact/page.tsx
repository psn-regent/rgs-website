import { pilots } from "@/content/pilots";
import { Questions } from "@/components/chapters";
import { Mail, Phone, MapPin } from "lucide-react";
import { site, pages } from "@/content/site";
import { menuServices } from "@/content/services";
import { PageHead } from "@/components/ui";
import { Draft } from "./draft";
import { meta } from "@/lib/seo";
export const metadata = meta("/contact", pages.contact);
export default async function Contact({ searchParams }: PageProps<"/contact">) {
  const query = await searchParams;
  const service = menuServices.find((s) => s.name === query.service);
  const items = [query.item].flat();
  const selected = service
    ? pilots[service.slug].priorities.filter((_, i) =>
        items.includes(String(i)),
      )
    : [];
  const initial = selected.length
    ? "We’d like to discuss the following priorities with your team.\n\n" +
      selected.map((item) => "• " + item).join("\n")
    : "";
  return (
    <>
      <PageHead label="Contact" path="/contact" {...pages.contact} />
      <div className="wrap section communication">
        <section>
          <p className="kicker">Regent Global Services</p>
          <h2>Get in touch</h2>
          <address className="contact-info">
            <a href={"mailto:" + site.email}>
              <Mail />
              {site.email}
            </a>
            <a href={"tel:" + site.phone.replaceAll(" ", "")}>
              <Phone />
              {site.phone}
            </a>
            <div>
              <MapPin />
              <div>
                {site.office.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
            </div>
          </address>
          <div className="guide">
            <h3>A useful first message</h3>
            <p>
              Tell us which team is affected, when the next intake or deadline
              falls and what a good result would look like. A public link or a
              fictional example can help us follow the journey.
            </p>
          </div>
        </section>
        <Draft
          key={service?.slug + initial}
          topic={service?.name}
          initial={initial}
        />
      </div>
      <div className="tint">
        <Questions
          label="Planning the conversation"
          heading="Who should be involved?"
          items={[
            [
              "We’re exploring a UK partnership. Where do we begin?",
              "Start with the person responsible for the work and a colleague who handles it day to day. Include a couple of suitable times with your time zone. You can compare London and Kochi times below.",
            ],
            [
              "The issue crosses departments. Which topic should I pick?",
              "Choose the place where the student first notices the problem, or use General enquiry. Tell us what happens just before and after that point so we can involve the appropriate teams.",
            ],
            [
              "Can I send an example from a live case?",
              "Please use fictional data and leave out student numbers, personal documents, account details and screenshots of live systems. If a later review needs access, we’ll discuss the route with your nominated lead.",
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
