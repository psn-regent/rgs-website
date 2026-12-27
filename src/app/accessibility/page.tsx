import { Options } from "@/components/experience";
import { PageHead } from "@/components/ui";
import { meta } from "@/lib/seo";
import { pages, site } from "@/content/site";
export const metadata = meta("/accessibility", pages.accessibility);
export default function Accessibility() {
  return (
    <>
      <PageHead
        path="/accessibility"
        label="Accessibility"
        {...pages.accessibility}
        links={{
          title: "Using this website",
          items: [
            [
              "Display settings",
              "Adjust text, contrast and motion",
              "#reading-preferences",
            ],
            [
              "Keyboard navigation",
              "Use the menus and interactive sections",
              "#keyboard",
            ],
            [
              "Get help",
              "Report a barrier or request another format",
              "#access-help",
            ],
          ],
        }}
      />
      <div className="wrap section communication">
        <section className="article">
          <h2>Our accessibility goal</h2>
          <p>
            We are working towards the Web Content Accessibility Guidelines
            (WCAG) 2.2 at Level AAA. A full assessment is still pending.
          </p>
          <h2 id="keyboard">Using this site</h2>
          <p>
            Press Tab to reach the skip link, menus and page controls. Use Enter
            to follow a link and Escape to close a menu or reading preferences.
            Use Enter or Space on an accordion heading to show or hide its
            contents. Opening another heading closes the previous one. Homepage
            slides only change when you ask them to.
          </p>
          <p>
            Use the reading preferences button in the header to change the
            display on any page. Where your browser allows it, this site
            remembers those choices on this device.
          </p>
          <h2>Exploring the interactive sections</h2>
          <p>
            On the first homepage slide, drag the globe or use its rotation
            buttons. With the globe focused, press the arrow keys to turn it.
            Press Home or select Reset view to return to the routes from Kerala
            to London and Dubai.
          </p>
          <p>
            Use Tab or Shift and Tab to move between choices. Press Space to
            select a stage, choose a challenge or add an item to a brief. In the
            footer, use the arrow keys to compare local times in half-hour
            steps. Pause clocks holds the displayed times still. Reset returns
            both cities to the current time.
          </p>
          <p>
            On the Sustainability page, use the arrow keys to adjust each slider
            in the paper calculator. Home and End move to the smallest and
            largest values. Reset example restores the starting figures.
          </p>
          <p>
            If you prefer to browse a list, the{" "}
            <a href="/services">services directory</a> includes all areas of
            work. Every slide topic is available there too.
          </p>
          <h2>Reading at your own pace</h2>
          <p>
            Reduce motion turns off moving artwork, animated transitions and the
            gentle alignment of short sections after you scroll. Larger text and
            extra spacing can be used together. High contrast strengthens text
            and dividing lines. Select a setting again to switch it off.
          </p>
          <h2 id="access-help">Let us know what got in the way</h2>
          <p>
            Email{" "}
            <a
              href={"mailto:" + site.email + "?subject=Website%20accessibility"}
            >
              {site.email}
            </a>{" "}
            or call <a href="tel:+914842982150">{site.phone}</a>. Please include
            the page and what you were trying to do. You can also ask for
            information in another format.
          </p>
        </section>
        <section className="sheet">
          <h2 id="reading-preferences">Reading preferences</h2>
          <Options />
        </section>
      </div>
    </>
  );
}
