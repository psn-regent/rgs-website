import Link from "next/link";
export default function Missing() {
  return (
    <div className="wrap section story">
      <p className="kicker">404</p>
      <h1>Page not found</h1>
      <p>
        We couldn’t find that page. You can look through our services or return
        home.
      </p>
      <div className="flex flex-wrap gap-6 mt-8">
        <Link className="pill" href="/">
          Home
        </Link>
        <Link className="text-link" href="/services">
          All services
        </Link>
      </div>
    </div>
  );
}
