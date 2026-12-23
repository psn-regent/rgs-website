import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { Footer } from "@/components/ui";
import { site } from "@/content/site";
import { provider, Schema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { template: "%s | " + site.name, default: site.name },
  formatDetection: { telephone: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* On cold starts let the first heavy layout pass before playing the
            reveal. Never wait for network requests or React hydration. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{for (const key of ["still","spacious","contrast","large"]) if(localStorage.getItem("rgs-"+key)==="on")document.documentElement.classList.add(key)}catch{}
              requestAnimationFrame(first => {
                let previous = first;
                requestAnimationFrame(function play(now) {
                  if (now - previous < 80 || now - first >= 700) {
                    document.documentElement.removeAttribute("data-first-paint");
                    return;
                  }
                  previous = now;
                  requestAnimationFrame(play);
                });
              });
              document.documentElement.setAttribute("data-first-paint", "");`,
          }}
        />
      </head>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Schema data={provider} />
        <Experience>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </Experience>
      </body>
    </html>
  );
}
