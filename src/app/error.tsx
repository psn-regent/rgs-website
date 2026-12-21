"use client";
import Link from "next/link";
import { RotateCcw, ArrowRight } from "lucide-react";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="wrap section recovery">
      <div>
        <p className="kicker">Page error</p>
        <h1>Something went wrong.</h1>
        <p className="lead">
          We couldn’t load this page. Try again, or return home to explore
          another part of the site.
        </p>
        <div className="flex flex-wrap items-center gap-6 mt-8">
          <button type="button" className="pill" onClick={() => retry()}>
            Try again <RotateCcw size={18} />
          </button>
          <Link className="text-link" href="/">
            Return home <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <div className="signal" aria-hidden="true">
        <RotateCcw size={120} strokeWidth={1.2} />
      </div>
    </div>
  );
}
