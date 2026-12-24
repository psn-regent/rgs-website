import { Library } from "./library";
import { Enquire, PageHead } from "@/components/ui";
import { pages } from "@/content/site";
import { articles } from "@/content/articles";
import { meta } from "@/lib/seo";
export const metadata = meta("/insights", pages.insights, "learning");
export default function Insights() {
  return (
    <>
      <PageHead
        path="/insights"
        label="Insights"
        {...pages.insights}
        action={["Search all guides", "#library"]}
        links={{
          title: "Suggested reading",
          items: articles
            .filter((article) =>
              [
                "campaign-handover",
                "service-interruption",
                "first-week-access",
              ].includes(article.slug),
            )
            .map((article) => [
              article.category,
              article.title,
              "/insights/" + article.slug,
            ]),
        }}
      />
      <Library
        posts={articles.map(
          ({ slug, title, description, category, image }) => ({
            slug,
            title,
            description,
            category,
            image,
          }),
        )}
      />
      <Enquire />
    </>
  );
}
