import { meta } from "@/lib/seo";
import { PageHead } from "@/components/ui";
import { pages, site } from "@/content/site";
export const metadata = meta("/privacy", pages.privacy);
export default function Privacy() {
  return (
    <>
      <PageHead path="/privacy" label="Privacy" {...pages.privacy} />
      <section className="wrap section article prose-page">
        <h2>Visiting the website</h2>
        <p>
          Regent Global Services Pvt. Ltd. operates this site. Your browser
          sends technical information such as an internet address and the page
          requested to the web server. Hosting services may record these details
          to run and protect the site.
        </p>
        <p>
          The site has no advertising trackers. It saves reading preferences in
          your browser when you change them. You can reset them with the reading
          controls or by clearing site data. Staff sign-in uses a separate
          session cookie that expires after eight hours.
        </p>
        <h2>Staff publishing</h2>
        <p>
          We store staff work email addresses, roles, password hashes and
          session records in the website database. Authorised staff can save
          private drafts there. Only entries they publish appear on the public
          site. The website does not collect candidate files or interview notes.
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
          selected. These can appear in browser history and server logs. The
          message you type is kept out of that page address.
        </p>
        <h2>Enquiries and job openings</h2>
        <p>
          The contact page prepares a draft on your device. You choose whether
          to send it from your email app. If you email us, we receive your email
          address and the information you send so we can respond.
        </p>
        <p>
          For vacancies, follow the application route in the listing. Check the
          destination and its privacy information before sharing documents.
          Please keep personal records and sensitive information out of general
          enquiries.
        </p>
        <h2>Using a shared device</h2>
        <p>
          Copy draft places the enquiry on your clipboard. Opening your email
          app hands the message to that app, which may save its own draft. If
          you use a shared computer, clear the clipboard and check for saved
          drafts when you finish.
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
