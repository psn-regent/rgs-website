import { Library } from "./library";
import { connection } from "next/server";

import { Enquire, PageHead } from "@/components/ui";
import { pages } from "@/content/site";
import { publishedArticles } from "@/lib/publishing";
import { meta } from "@/lib/seo";
export const metadata = meta("/insights", pages.insights, "learning");
export default async function Insights() {
  await connection();
  return (
    <>
      <PageHead path="/insights" label="Insights" {...pages.insights} />
      <Library
        posts={publishedArticles().map(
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
