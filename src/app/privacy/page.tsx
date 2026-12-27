import { meta } from "@/lib/seo";
import { PageHead } from "@/components/ui";
import { pages, site } from "@/content/site";
export const metadata = meta("/privacy", pages.privacy);
export default function Privacy() {
  return (
    <>
      <PageHead
        path="/privacy"
        label="Privacy"
        {...pages.privacy}
        links={{
          title: "Find an answer",
          items: [
            [
              "Browsing",
              "What does the site remember on my device?",
              "#visiting",
            ],
            [
              "Contact and careers",
              "What happens to my message?",
              "#enquiries",
            ],
            [
              "Shared computers",
              "What should I clear when I finish?",
              "#shared-device",
            ],
          ],
        }}
      />
      <section className="wrap section article prose-page">
        <h2 id="visiting">Visiting the website</h2>
        <p>
          Regent Global Services Pvt. Ltd. operates this site. Your browser
          sends technical information such as an internet address and the page
          requested to the web server. Hosting services may record these details
          to run and protect the site.
        </p>
        <p>
          The site has no advertising trackers. It saves reading preferences in
          your browser when you change them. You can reset them with the reading
          controls or by clearing site data.
        </p>
        <h2>Interactive features</h2>
        <p>
          The service finder, client example, paper calculator, article search
          and time comparison run in your browser. The clock uses the time on
          your device. It displays London and Kochi without requesting your
          location.
        </p>
        <p>
          If you open a brief from a service page, the contact page address
          contains the service name and numbers representing the options you
          selected. A template link includes the name of the chosen template.
          These can appear in browser history and server logs. The message you
          type is kept out of that page address.
        </p>
        <h2 id="enquiries">Enquiries and job openings</h2>
        <p>
          When you select Send message, we use your name, email address, topic
          and message to respond to your enquiry. Brevo processes these details
          to deliver your message to our shared inbox. We keep the
          correspondence in our email system. The website counts daily sending
          attempts without storing your enquiry.
        </p>
        <p>
          When direct sending is available, Cloudflare Turnstile checks
          technical signals from your browser to help prevent spam. Our server
          sends Cloudflare the verification token, without the contents of your
          enquiry. We temporarily count attempts by internet address. We also
          check the mail settings of your email domain through a DNS lookup.
          This lookup uses only the part after the @ sign.
        </p>
        <p>
          To reduce spam, we check for repeated wording, promotional links,
          temporary email domains and unusually fast submissions. We use coded
          fingerprints of the address and message to recognise repeat sends for
          up to an hour. We clear expired fingerprints when processing new
          enquiries. Our daily counts of sends and rejection reasons contain no
          contact details or message text.
        </p>
        <p>
          For vacancies, follow the application route in the listing. Check the
          destination and its privacy information before sharing documents.
          Please keep personal records and sensitive information out of general
          enquiries.
        </p>
        <h2 id="shared-device">Using a shared device</h2>
        <p>
          Copy message puts your enquiry and any contact details you entered on
          your clipboard. On a shared computer, clear the clipboard and remove
          any saved drafts when you finish.
        </p>
        <h2>Questions about your information</h2>
        <p>
          Email{" "}
          <a href={"mailto:" + site.email + "?subject=Privacy%20enquiry"}>
            {site.email}
          </a>{" "}
          or write to Regent Global Services, {site.office.join(", ")}.
        </p>
      </section>
    </>
  );
}
