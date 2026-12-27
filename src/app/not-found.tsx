import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export const metadata = { title: "Page not found", robots: { index: false } };
export default function Missing() {
  return (
    <section className="tint">
      <div className="wrap section recovery">
        <div>
          <p className="kicker">Error 404</p>
          <h1>Page not found.</h1>
          <p className="lead">
            The link may be out of date or the address may be incomplete. Start
            again from home or browse our services.
          </p>
          <div className="flex flex-wrap items-center gap-6 mt-8">
            <Link className="pill" href="/">
              Return home <ArrowRight size={18} />
            </Link>
            <Link className="text-link" href="/services">
              All services <ArrowRight size={18} />
            </Link>
          </div>
          <nav className="reading-links mt-9" aria-label="Other destinations">
            <Link href="/insights">
              Find an article or guide <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="/careers">
              Check current openings <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="/contact">
              Report a broken link <ArrowRight size={18} aria-hidden />
            </Link>
          </nav>
        </div>
        <div aria-hidden="true" className="signal">
          4<Compass strokeWidth={1.35} />4
        </div>
      </div>
    </section>
  );
}
