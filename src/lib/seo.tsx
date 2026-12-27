import type { Metadata } from "next";
import { site, socialProfiles } from "@/content/site";

export function meta(
  path: string,
  { title, description }: { title: string; description: string },
  image = "globe",
  type: "website" | "article" = "website",
): Metadata {
  const url = site.origin + path;
  const fullTitle = title + " | " + site.name;
  const images = [{ url: site.origin + "/art/" + image + ".webp", alt: "" }];
  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_GB",
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}

export const provider = {
  "@type": "Organization",
  "@id": site.origin + "/#organisation",
  name: site.name,
  url: site.origin,
  logo: site.origin + "/regent.svg",
  email: site.email,
  telephone: site.phone,
  sameAs: socialProfiles.map(({ href }) => href),
};
export function Schema({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
