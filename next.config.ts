import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  serverExternalPackages: ["node:sqlite", "pg"],
  async redirects() {
    return Object.entries({
      "/discover/about-us": "/about",
      "/contact/contact-us": "/contact",
      "/careers/jobs": "/careers",
      "/services/our-services": "/services",
      "/blogs/our-insights": "/insights",
      "/blog": "/insights",
      "/products": "/products/empsure",
      "/services/student-records": "/services/data-management",
      "/services/campus-support": "/services/customer-support",
      "/services/bpo": "/services/business-process-outsourcing",
    }).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    const revision = process.env.RGS_REVISION;
    if (revision && !/^[a-f0-9]{40}$/.test(revision))
      throw new Error("Invalid release revision");
    return [
      {
        source: "/:path*",
        headers: [
          ...(revision ? [{ key: "X-RGS-Revision", value: revision }] : []),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "base-uri 'self'; frame-ancestors 'none'; object-src 'none'; form-action 'self' mailto:",
          },
        ],
      },
    ];
  },
};
export default config;
