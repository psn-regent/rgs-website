import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("BPO is discoverable from the homepage, finder and catalogue", async ({
  page,
}) => {
  const slug = "business-process-outsourcing";
  const url = "/services/" + slug;
  await page.goto("/");
  await expect(
    page.locator('.service-band a[href="' + url + '"]'),
  ).toContainText("BPO");
  await page.getByRole("button", { name: /Records disagree/ }).click();
  await expect(page.locator(".matches a").last()).toHaveAttribute("href", url);
  await page.goto("/services");
  await page.locator('main a[href="#' + slug + '"]').click();
  await page.locator("#" + slug + " a").click();
  await expect(page).toHaveURL(url);
  await page.getByRole("checkbox").first().check();
  await page.getByRole("link", { name: "Review my brief" }).click();
  await expect(page.getByLabel("Your topic")).toHaveValue(
    "Business process outsourcing (BPO)",
  );
  await expect(page.getByLabel("How can we help?")).toHaveValue(/busy period/);
});

test("Product and company menus support keyboard navigation and a demo enquiry", async ({
  page,
}) => {
  await page.goto("/");
  for (const name of ["Products", "About us"]) {
    const toggle = page.getByRole("button", { name, exact: true });
    await expect(toggle).toBeEnabled();
    await toggle.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Tab");
    await expect(page.locator(".small-menu:visible a").first()).toBeFocused();
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag2aaa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(audit.violations.map((rule) => rule.id)).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  }
  await page.getByRole("button", { name: "Products" }).click();
  await page.locator("#product-list a").click();
  for (const [label, heading] of [
    ["Leave", "Annual leave request"],
    ["Pay", "Monthly pay review"],
    ["Joining", "First-day checklist"],
  ]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }
  const destinations = await page
    .locator('main a[href^="https://empsure.com/"]')
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(destinations).toEqual(
    expect.arrayContaining([
      "https://empsure.com/",
      "https://empsure.com/product/",
      "https://empsure.com/contact/",
    ]),
  );
  await page.getByRole("link", { name: "Request a demo" }).click();
  await expect(page.getByLabel("Your topic")).toHaveValue("EmpSure");
  await expect(page.locator(".compose input[name='name']")).toHaveAttribute(
    "required",
    "",
  );
  await expect(page.locator(".compose input[name='email']")).toHaveAttribute(
    "type",
    "email",
  );
});

test("Team and sustainability links, leadership and paper calculations", async ({
  page,
}) => {
  await page.goto("/about");
  await page
    .locator("main")
    .getByRole("link", { name: "Our team", exact: true })
    .click();
  await expect(page.locator(".leadership")).toContainText(
    "Chief Executive Officer",
  );
  await page
    .locator("footer")
    .getByRole("link", { name: "Sustainability" })
    .click();
  await page.getByRole("link", { name: "Try the paper calculator" }).click();
  const count = page.locator(".paper-tool output");
  await expect(count).toContainText("500 sheets");
  await page
    .getByRole("slider", { name: "Requests per month" })
    .press("ArrowRight");
  await expect(count).toContainText("502 sheets");
  await page.getByRole("slider", { name: "Sheets per copy" }).press("Home");
  await expect(count).toContainText("251 sheets");
  await page.getByRole("button", { name: "Reset example" }).click();
  await expect(count).toContainText("500 sheets");
});

test("Missing pages return a real 404 with recovery links", async ({
  page,
}) => {
  for (const path of [
    "/missing-example",
    "/services/missing-example",
    "/insights/missing-example",
  ]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(
      page.getByRole("heading", { name: /Page not found/ }),
    ).toBeVisible();
    await expect(
      page.locator('meta[name="robots"][content*="noindex"]').first(),
    ).toBeAttached();
    await expect(
      page.getByRole("link", { name: "Return home" }),
    ).toHaveAttribute("href", "/");
  }
  await page
    .locator("main")
    .getByRole("link", { name: "All services" })
    .click();
  await expect(page).toHaveURL("/services");
});
