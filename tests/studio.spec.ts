import { test, expect, type Page } from "@playwright/test";
import { execFileSync } from "node:child_process";

async function login(page: Page, role: string) {
  const email = role + "@rgs.example";
  const password = execFileSync(
    process.execPath,
    ["scripts/staff.mjs", "create", email, role],
    { encoding: "utf8" },
  )
    .trim()
    .split(/\r?\n/)
    .at(-1)!;
  await page.goto("/studio");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByText("Sign in", { exact: true }).click();
  await expect(page.getByText("Sign out")).toBeVisible();
}

test("Marketing can draft, publish and withdraw an article but cannot create jobs", async ({
  page,
  request,
}) => {
  await login(page, "marketing");
  await expect(page.getByText("New vacancy")).toHaveCount(0);
  await page.getByText("New article").click();
  await page.getByLabel("Headline").fill("Example article");
  await page.getByLabel("Topic").fill("Example");
  await page.getByLabel("Web address").fill("example-article");
  await page.getByLabel("Summary").fill("The example summary for the article.");
  await page
    .locator("textarea[name=body]")
    .fill("Short introduction.\n\n## Test heading\n\nTest body.");
  await page.getByText("Save draft").click();
  await expect(page.getByText("Saved as a private draft.")).toBeVisible();
  expect(await (await request.get("/insights")).text()).not.toContain(
    "Example article",
  );
  await page.getByText("Example article").click();
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText("Published on the website.")).toBeVisible();
  const response = await request.get("/insights/example-article");
  expect(await response.text()).toContain("<h2>Test heading</h2>");
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "/insights/example-article",
  );
  await page.getByText("Example article").click();
  await page.getByText("Unpublish and save draft").click();
  await expect(page.getByText("Saved as a private draft.")).toBeVisible();
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
    "/insights/example-article",
  );
  await page.getByText("Sign out").click();
  await expect(page.getByText("Sign in", { exact: true })).toBeVisible();
});
test("HR can publish and withdraw vacancies but cannot add articles", async ({
  page,
  request,
}) => {
  await login(page, "hr");
  await expect(page.getByText("New article")).toHaveCount(0);
  await page.getByText("New vacancy").click();
  await page.getByLabel("Job title").fill("Example vacancy");
  await page.getByLabel("Location").fill("Test");
  await page.getByLabel("Closing date").fill("2099-01-01");
  await page.getByLabel("Public job description").fill("Test only");
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText("Published on the website.")).toBeVisible();
  expect(await (await request.get("/careers")).text()).toContain(
    "Example vacancy",
  );
  await page.getByText("Example vacancy").click();
  await page.getByText("Unpublish and save draft").click();
  await expect(page.getByText("Saved as a private draft.")).toBeVisible();
  expect(await (await request.get("/careers")).text()).not.toContain(
    "Example vacancy",
  );
});

test("Reset and removal invalidate active sessions", async ({ page }) => {
  await login(page, "editor");
  await expect(page.getByText("New article")).toBeVisible();
  await expect(page.getByText("New vacancy")).toBeVisible();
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
  await page.getByLabel("Work email").fill(account);
  await page.getByLabel("Password").fill(password);
  await page.getByText("Sign in", { exact: true }).click();
  await expect(page.getByText("Sign out")).toBeVisible();
  execFileSync(process.execPath, ["scripts/staff.mjs", "remove", account]);
  await page.goto("/studio");
  await expect(page.getByLabel("Work email")).toBeVisible();
});
