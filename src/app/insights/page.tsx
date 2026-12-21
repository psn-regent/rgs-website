import { Suspense } from "react";
import Loading from "@/components/loading";
import { Library } from "./library";
import { connection } from "next/server";
import { Enquire, PageHead } from "@/components/ui";
import { pages } from "@/content/site";
import { publishedArticles } from "@/lib/publishing";
import { meta } from "@/lib/seo";
export const metadata = meta("/insights", pages.insights, "learning");
export default function Insights() {
  return (
    <>
      <PageHead path="/insights" label="Insights" {...pages.insights} />
      <Suspense fallback={<Loading />}>
        <PublishedLibrary />
      </Suspense>
      <Enquire />
    </>
  );
}
async function PublishedLibrary() {
  await connection();
  return (
    <Library
      posts={(await publishedArticles()).map(
        ({ slug, title, description, category, image }) => ({
          slug,
          title,
          description,
          category,
          image,
        }),
      )}
    />
  );
}
