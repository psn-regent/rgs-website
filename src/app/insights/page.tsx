import { Library } from "./library";
import { Enquire, PageHead } from "@/components/ui";
import { pages } from "@/content/site";
import { readingList } from "@/lib/publications";
import { meta } from "@/lib/seo";
export const metadata = meta("/insights", pages.insights, "learning");
export default async function Insights() {
  const articles = await readingList();
  return (
    <>
      <PageHead
        path="/insights"
        label="Insights"
        {...pages.insights}
        action={["Search all insights", "#library"]}
        links={{
          title: "Suggested reading",
          items: articles
            .slice(0, 3)
            .map((article) => [
              article.category,
              article.title,
              "/insights/" + article.slug,
            ]),
        }}
      />
      <Library posts={articles} />
      <Enquire />
    </>
  );
}
