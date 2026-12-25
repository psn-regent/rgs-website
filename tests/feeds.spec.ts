import { test, expect } from "@playwright/test";
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import { parseInsights } from "../src/lib/insights";
import { readFeed } from "../src/lib/empsure";

const line = (text: string) => ({
  type: "paragraph",
  content: [{ type: "text", text }],
});
const doc = {
  type: "doc",
  content: [
    line("A practical example for service teams."),
    {
      type: "heading",
      attrs: { level: 2 },
      content: [{ type: "text", text: "A clear handover" }],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          text: "Follow the guide",
          marks: [
            { type: "bold" },
            { type: "italic" },
            { type: "link", attrs: { href: "/services/managed-it" } },
          ],
        },
      ],
    },
    {
      type: "heading",
      attrs: { level: 3 },
      content: [{ type: "text", text: "At the next shift" }],
    },
    { type: "blockquote", content: [line("Check the next action.")] },
    {
      type: "orderedList",
      content: [
        { type: "listItem", content: [line("Name the person responsible.")] },
      ],
    },
  ],
};
const post = {
  slug: "sample-handover",
  title: "Sample service handover",
  category: "Operations",
  description: "How to make the next step clear to your service desk.",
  author: "Example author",
  image: "story-network",
  service: "managed-it",
  seoTitle: "Example search title",
  seoDescription: "A sample search description for the handover guide.",
  publishedAt: "2026-01-05T10:00:00.000Z",
  doc,
};
const job = {
  id: 1,
  title: "Sample support role",
  location: "Example office",
  description: "Investigate reports.\n\nHow to apply\nUse the portal.",
  closing: null,
  status: "Open",
  published: true,
  places: 1,
  filled: 0,
};

test("Portal posts must match the publication format and protect original URLs", async () => {
  expect(parseInsights({ articles: [post] })).toEqual([post]);
  const unsafeLink = {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: "x",
        marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }],
      },
    ],
  };
  for (const change of [
    { staffId: 7 },
    { draft: {} },
    { slug: "clean-records" },
    { slug: "../bad" },
    { publishedAt: null },
    { image: "../image" },
    { service: "unknown" },
    { doc: { ...doc, content: [line("No sections")] } },
    { doc: { ...doc, content: [...doc.content, unsafeLink] } },
  ]) {
    expect(() =>
      parseInsights({ articles: [{ ...post, ...change }] }),
    ).toThrow();
  }
  expect(() => parseInsights({ articles: [post, post] })).toThrow();
  let requests = 0;
  const request: typeof fetch = async () => {
    requests++;
    return Response.json({ articles: [post] });
  };
  const key = "x".repeat(64);
  expect(await readFeed("insights", parseInsights, request, {})).toEqual([]);
  expect(
    await readFeed("insights", parseInsights, request, {
      EMPSURE_INSIGHTS_FEED_TOKEN: key,
      EMPSURE_FEED_TOKEN: key,
    }),
  ).toBeNull();
  expect(
    await readFeed("insights", parseInsights, request, {
      EMPSURE_INSIGHTS_FEED_TOKEN: "short",
    }),
  ).toBeNull();
  expect(requests).toBe(0);
});

test("Published roles and posts update on the next request and disappear on withdrawal", async ({
  page,
  request,
}, info) => {
  const data = info.outputPath("feeds.json");
  const publish = (snapshot: unknown) =>
    writeFileSync(data, JSON.stringify(snapshot));
  publish({ articles: [post], jobs: [job] });
  const origin = "http://127.0.0.1:3241";
  const server = spawn(
    process.execPath,
    [
      "--require",
      "./tests/fixtures/portal.cjs",
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "3241",
    ],
    {
      env: {
        ...process.env,
        TEST_PORTAL_FILE: data,
        EMPSURE_FEED_TOKEN: "j".repeat(64),
        EMPSURE_INSIGHTS_FEED_TOKEN: "a".repeat(64),
        EMPSURE_PUBLIC_JOBS_URL: "",
      },
      stdio: ["ignore", "pipe", "inherit"],
    },
  );
  try {
    await new Promise<void>((resolve, reject) => {
      server.stdout.on("data", (s) => {
        if (String(s).includes("Ready")) resolve();
      });
      server.once("exit", () => reject(Error("Test server exited early")));
      server.once("error", reject);
    });
    const story = origin + "/insights/" + post.slug;
    const xml = async () => (await request.get(origin + "/sitemap.xml")).text();
    const html = async (path: string) =>
      (await request.get(origin + path)).text();
    await page.goto(origin + "/careers");
    await page.getByText(job.title, { exact: true }).click();
    await expect(page.getByText(/Use the portal/)).toBeVisible();
    await page.goto(origin + "/");
    await expect(page.locator(".post-grid article").first()).toContainText(
      post.title,
    );
    await page.goto(origin + "/insights");
    await page.getByRole("searchbox").fill("Sample service");
    await page.locator(".post-grid a").click();
    await expect(page).toHaveURL(story);
    await expect(page).toHaveTitle(/Example search title/);
    await expect(page.locator("article time")).toHaveAttribute(
      "datetime",
      post.publishedAt,
    );
    await expect(page.locator("article blockquote")).toContainText(
      "next action",
    );
    await expect(page.locator("article a em strong")).toHaveText(
      "Follow the guide",
    );
    await expect(page.locator("article ol")).toContainText("Name the person");
    await expect(page.locator("article aside a")).toHaveAttribute(
      "href",
      "/services/managed-it",
    );
    expect(await xml()).toContain(post.slug);
    for (const path of [
      "/",
      "/insights",
      "/insights/" + post.slug,
      "/careers",
    ]) {
      const content = await html(path);
      expect(content).not.toContain("a".repeat(64));
      expect(content).not.toContain("j".repeat(64));
    }
    publish({
      articles: [{ ...post, title: "Edited title" }],
      jobs: [{ ...job, status: "Closed" }],
    });
    await page.reload();
    await expect(page.locator("h1")).toHaveText("Edited title");
    expect(await html("/careers")).not.toContain(job.title);
    publish({ articles: [], jobs: [] });
    expect((await request.get(story)).status()).toBe(404);
    expect(await xml()).not.toContain(post.slug);
    expect(await html("/insights")).not.toContain(post.slug);
    expect(await html("/")).not.toContain(post.slug);
    publish({ offline: true });
    expect(await html("/careers")).toContain("load current openings");
    expect(await html("/insights")).toContain("campaign-handover");
    expect(
      (await request.get(origin + "/insights/clean-records")).status(),
    ).toBe(200);
    expect((await request.get(story)).status()).toBe(404);
  } finally {
    server.kill();
  }
});
