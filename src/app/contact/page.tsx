import { Mail, Phone, MapPin } from "lucide-react";
import { site, pages } from "@/content/site";
import { menuServices } from "@/content/services";
import { PageHead } from "@/components/ui";
import { Draft } from "./draft";
import { meta } from "@/lib/seo";
export const metadata = meta("/contact", pages.contact);
export default async function Contact({ searchParams }: PageProps<"/contact">) {
  const query = await searchParams;
  const topic = menuServices.find((s) => s.name === query.service)?.name;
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
        </section>
        <Draft topic={topic} />
      </div>
    </>
  );
}
