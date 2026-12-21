import { test, expect, type Page } from "@playwright/test";
import {
  documentSchema,
  readStory,
  layoutIssue,
  isArticleLink,
} from "../src/lib/story";
import { execFileSync } from "node:child_process";

async function login(page: Page, role: string, email = role + "@rgs.example") {
  const password = execFileSync(
    process.execPath,
    ["scripts/staff.mjs", "create", email, role],
    { encoding: "utf8" },
  )
    .trim()
    .split(/\r?\n/)
    .at(-1)!;
  await page.goto("/studio");
  await page.getByRole("textbox", { name: "Work email" }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByText("Sign in", { exact: true }).click();
  await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
  return password;
}

test("Marketing can draft, publish and withdraw an article but cannot create jobs", async ({
  page,
  request,
}) => {
  await login(page, "marketing");
  await expect(page.getByText("New vacancy")).toHaveCount(0);
  await page.getByRole("link", { name: "New article" }).click();
  await page
    .getByRole("textbox", { name: "Headline (H1)", exact: true })
    .fill("Example article");
  await page.getByLabel("Topic").fill("Example");
  await expect(page.getByLabel("Web address")).toHaveValue("example-article");
  await page.getByLabel("Summary").fill("The example summary for the article.");
  const body = page.getByRole("textbox", { name: "Article body" });
  await body.click();
  await page.keyboard.insertText("Short introduction.");
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "section heading",
  );
  await body.press("End");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Section heading (H2)" }).click();
  await page.keyboard.insertText("Test heading");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Bold" }).click();
  await page.keyboard.insertText("Test body.");
  await page.getByRole("button", { name: "Bold" }).click();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Bulleted list" }).click();
  await page.keyboard.insertText("List entry");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Quote", exact: true }).click();
  await page.keyboard.insertText("A quoted sentence");
  await page.getByRole("button", { name: "Insert or edit link" }).click();
  await page.getByLabel("Link address").fill("https://www.rgsin.com/contact");
  await page.getByRole("button", { name: "Apply", exact: true }).click();
  await page.getByLabel("Author").fill("Test writer");
  await page.getByLabel("Related service").selectOption("managed-it");
  await page.getByLabel("Choose artwork").selectOption("records");
  await page.getByText("Search preview").click();
  await page.getByLabel("SEO title").fill("A search title");
  await page
    .getByLabel("Meta description")
    .fill("Description for search only.");
  await page.getByRole("button", { name: "Preview", exact: true }).click();
  const preview = page.getByRole("dialog", { name: "Article preview" });
  await expect(preview.locator("blockquote")).toContainText(
    "A quoted sentence",
  );
  await expect(preview.locator("li")).toContainText("List entry");
  await expect(preview.locator("strong").last()).toHaveText("Test body.");
  await expect(preview.getByRole("navigation")).toContainText("Test heading");
  await preview.getByRole("button", { name: "Back to editing" }).click();
  await page.getByText("Save draft").click();
  await expect(page.getByText("Saved as a private draft.")).toBeVisible();
  expect(await (await request.get("/insights")).text()).not.toContain(
    "Example article",
  );
  await page.getByText("Example article").click();
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText("Published on the website.")).toBeVisible();
  const response = await request.get("/insights/example-article");
  const html = await response.text();
  expect(html).toContain("<h2>Test heading</h2>");
  expect(html).toContain("<strong>Test body.</strong>");
  expect(html).toContain("Test writer");
  expect(html).toContain("A search title");
  expect(html).toContain("Description for search only.");
  expect(html).toContain("/services/managed-it");
  expect(html).toContain("/art/records.webp");
  expect(html).toContain("List entry");
  expect(html).toContain("<blockquote>");
  expect(html).toContain('href="https://www.rgsin.com/contact"');
  expect(html).toContain("datePublished");
  expect(await (await request.get("/insights")).text()).toContain(
    "Example article",
  );
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "/insights/example-article",
  );
  await page.getByText("Example article").click();
  await expect(page.getByLabel("Web address")).toHaveAttribute("readonly", "");
  await page
    .getByRole("textbox", { name: "Headline (H1)", exact: true })
    .fill("Updated headline");
  await page.getByRole("button", { name: "Publish changes" }).click();
  await expect(page.getByText("Updated headline")).toBeVisible();
  const updated = await (await request.get("/insights/example-article")).text();
  expect(updated).toContain("Updated headline");
  expect(updated.match(/<time dateTime="[^"]+"/i)?.[0]).toEqual(
    html.match(/<time dateTime="[^"]+"/i)?.[0],
  );
  await page.getByText("Updated headline").click();
  page.once("dialog", (d) => d.accept());
  await page.getByText("Unpublish and save draft").click();
  await expect(page.getByText("Saved as a private draft.")).toBeVisible();
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
    "/insights/example-article",
  );
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByText("Sign in", { exact: true })).toBeVisible();
});
test("Studio rejects vacancy URLs and non-article form submissions", async ({
  page,
  request,
}) => {
  await login(page, "editor", "author@rgs.example");
  await page.goto("/studio?new=job");
  await expect(page.getByText("New vacancy")).toHaveCount(0);
  await expect(page.getByLabel("Job title")).toHaveCount(0);
  await page.getByRole("link", { name: "New article" }).click();
  await page
    .getByRole("textbox", { name: "Headline (H1)", exact: true })
    .fill("Blocked opening");
  await page
    .locator('input[name="kind"]')
    .evaluate((el) => ((el as HTMLInputElement).value = "job"));
  await page.getByText("Save draft").click();
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "Check the headline",
  );
  expect(await (await request.get("/careers")).text()).not.toContain(
    "Blocked opening",
  );
  execFileSync(process.execPath, [
    "scripts/staff.mjs",
    "remove",
    "author@rgs.example",
  ]);
});

test("Reset and removal invalidate active sessions", async ({ page }) => {
  await login(page, "editor");
  await expect(page.getByRole("link", { name: "New article" })).toBeVisible();
  await expect(page.getByText("New vacancy")).toHaveCount(0);
  const account = "editor@rgs.example";
  const password = execFileSync(
    process.execPath,
    ["scripts/staff.mjs", "reset", account],
    { encoding: "utf8" },
  )
    .trim()
    .split(/\r?\n/)
    .at(-1)!;
  await page.goto("/studio");
  await page.getByRole("textbox", { name: "Work email" }).fill(account);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByText("Sign in", { exact: true }).click();
  await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
  execFileSync(process.execPath, ["scripts/staff.mjs", "remove", account]);
  await page.goto("/studio");
  await expect(page.getByRole("textbox", { name: "Work email" })).toBeVisible();
});
test("Only the single super admin can grant, change and remove website access", async ({
  page,
  browser,
}) => {
  const ownerPassword = await login(page, "superadmin");
  expect(() =>
    execFileSync(
      process.execPath,
      ["scripts/staff.mjs", "create", "another@rgs.example", "superadmin"],
      { stdio: "pipe" },
    ),
  ).toThrow();
  await expect(page.getByText("New vacancy")).toHaveCount(0);
  await page.getByRole("link", { name: "Manage users" }).click();
  await expect(page.getByText("another@rgs.example")).toHaveCount(0);
  await expect(page.locator("select[name=role] option")).toHaveCount(2);
  const email = "team.member@rgs.example";
  await page.getByRole("textbox", { name: "Work email" }).fill(email);
  await page
    .getByRole("combobox", { name: "Role", exact: true })
    .selectOption("marketing");
  await page.getByRole("button", { name: "Create account" }).click();
  const pass = page.getByLabel("Generated password");
  await expect(pass).toBeVisible();
  const initial = await pass.inputValue();
  const staff = await browser.newPage({ baseURL: new URL(page.url()).origin });
  async function useLogin(secret: string) {
    await staff.goto("/studio");
    await staff.getByRole("textbox", { name: "Work email" }).fill(email);
    await staff
      .getByLabel("Password", { exact: true })
      .filter({ visible: true })
      .fill(secret);
    await staff.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(staff.getByText("Sign out")).toBeVisible();
  }
  await useLogin(initial);
  await staff.goto("/studio?access=manage");
  await expect(staff.getByRole("link", { name: "New article" })).toBeVisible();
  await expect(staff.getByText("New vacancy")).toHaveCount(0);
  await expect(staff.getByText("Add staff member")).toHaveCount(0);
  await page.getByRole("button", { name: new RegExp(email) }).click();
  await page
    .getByRole("combobox", { name: "Role", exact: true })
    .selectOption("editor");
  await page.getByRole("button", { name: "Save permissions" }).click();
  await expect(page.locator("main").getByRole("status")).toContainText(
    "Permissions updated",
  );
  await staff.reload();
  await expect(
    staff.getByRole("textbox", { name: "Work email" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset password" }).click();
  await expect(pass).toBeVisible();
  const updated = await pass.inputValue();
  expect(updated !== initial).toBeTruthy();
  await useLogin(updated);
  await expect(staff.getByText("New vacancy")).toHaveCount(0);
  await expect(staff.getByRole("link", { name: "New article" })).toBeVisible();
  await page.locator("summary").filter({ hasText: "Remove access" }).click();
  await page.getByLabel("Confirm removal").selectOption("yes");
  await page.getByRole("button", { name: "Remove account" }).click();
  await expect(page.locator("main").getByRole("status")).toContainText(
    "Access removed",
  );
  await staff.reload();
  await expect(
    staff.getByRole("textbox", { name: "Work email" }),
  ).toBeVisible();
  await staff.close();
  await page.getByText("Back to publishing").click();
  await page.getByRole("link", { name: "Change password" }).click();
  await page.getByLabel("Current password").fill(ownerPassword);
  const replacement = ownerPassword + "-replacement";
  await page.getByLabel("New password", { exact: true }).fill(replacement);
  await page.getByLabel("Repeat new password").fill(replacement);
  await page.getByRole("button", { name: "Save password" }).click();
  await expect(page.locator("main").getByRole("status")).toContainText(
    "Password changed",
  );
  await page
    .getByRole("textbox", { name: "Work email" })
    .fill("superadmin@rgs.example");
  await page
    .getByLabel("Password", { exact: true })
    .filter({ visible: true })
    .fill(replacement);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByRole("link", { name: "Manage users" })).toBeVisible();
});
test("The template accepts legacy guides, rejects custom layout and checks heading order", () => {
  const { doc } = readStory(
    "Opening paragraph.\n\n## A section\n\nMore detail.",
  );
  expect(layoutIssue(doc)).toBe("");
  const level = (value: number) => ({
    type: "heading",
    attrs: { level: value },
    content: [{ type: "text", text: "Heading" }],
  });
  expect(
    documentSchema.safeParse({ type: "doc", content: [level(1)] }).success,
  ).toBe(false);
  expect(
    documentSchema.safeParse({ type: "doc", content: [{ type: "html" }] })
      .success,
  ).toBe(false);
  expect(
    layoutIssue(
      documentSchema.parse({
        type: "doc",
        content: [doc.content[0], level(3), doc.content[2]],
      }),
    ),
  ).toContain("before a subheading");
  expect(isArticleLink("/services")).toBe(true);
  expect(isArticleLink("//other.example")).toBe(false);
  expect(isArticleLink("data:text/plain,hello")).toBe(false);
});
test("Authors can save a headline-only draft and find it on a narrow screen", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await login(page, "marketing", "writer@rgs.example");
  await page.getByRole("link", { name: "New article" }).click();
  await page
    .getByRole("textbox", { name: "Headline (H1)", exact: true })
    .fill("An unfinished story");
  await page.getByText("Save draft").click();
  await expect(page.getByText("Saved as a private draft.")).toBeVisible();
  await page.getByRole("button", { name: /Drafts/ }).click();
  await page
    .getByRole("searchbox", { name: "Search articles" })
    .fill("unfinished");
  const item = page.getByRole("link", {
    name: "An unfinished story",
    exact: true,
  });
  await expect(item).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  expect(await (await request.get("/insights")).text()).not.toContain(
    "An unfinished story",
  );
  await item.click();
  await expect(
    page.getByRole("textbox", { name: "Headline (H1)", exact: true }),
  ).toHaveValue("An unfinished story");
  await expect(
    page.getByRole("textbox", { name: "Article body" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
