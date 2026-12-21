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
          session cookie.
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
          Please keep student records and sensitive personal information out of
          general enquiries.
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
