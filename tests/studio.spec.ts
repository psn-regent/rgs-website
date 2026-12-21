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
  await page.getByRole("textbox", { name: "Work email" }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByText("Sign in", { exact: true }).click();
  await expect(page.getByText("Sign out")).toBeVisible();
  return password;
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
  await page.getByRole("textbox", { name: "Work email" }).fill(account);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByText("Sign in", { exact: true }).click();
  await expect(page.getByText("Sign out")).toBeVisible();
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
  await page.getByRole("link", { name: "Manage users" }).click();
  await expect(page.getByText("another@rgs.example")).toHaveCount(0);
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
  await expect(staff.getByText("New article")).toBeVisible();
  await expect(staff.getByText("New vacancy")).toHaveCount(0);
  await expect(staff.getByText("Add staff member")).toHaveCount(0);
  await page.getByRole("button", { name: new RegExp(email) }).click();
  await page
    .getByRole("combobox", { name: "Role", exact: true })
    .selectOption("hr");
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
  await expect(staff.getByText("New vacancy")).toBeVisible();
  await expect(staff.getByText("New article")).toHaveCount(0);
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
