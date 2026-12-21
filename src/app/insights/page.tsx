import { Library } from "./library";
import { Enquire, PageHead } from "@/components/ui";
import { pages } from "@/content/site";
import { articles } from "@/content/articles";
import { meta } from "@/lib/seo";
export const metadata = meta("/insights", pages.insights, "learning");
export default function Insights() {
  return (
    <>
      <PageHead path="/insights" label="Insights" {...pages.insights} />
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
