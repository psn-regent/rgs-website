import { test, expect } from "@playwright/test";

test("Candidates can explore learning examples, reach openings and ask a careers question", async ({
  page,
}) => {
  await page.goto("/careers");
  const options = page.getByRole("group", { name: "Learning examples" });
  for (const [name, title] of [
    ["Design", "An easier choice"],
    ["Operations", "A clearer reply"],
    ["Engineering", "A second click"],
  ]) {
    const button = options.getByRole("button", { name });
    await button.press("Space");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(options.locator('[aria-pressed="true"]')).toHaveCount(1);
    await expect(
      page
        .locator("#learning-example")
        .getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
  }
  await page.getByRole("link", { name: "See current opportunities" }).click();
  await expect(
    page.getByRole("heading", { name: "Open roles" }),
  ).toBeInViewport();
  await page.getByRole("link", { name: "Contact us about careers" }).click();
  await expect(page.getByLabel("Your topic")).toHaveValue("Careers");
});

test("Choosing a topic focuses the contact form and keeps a draft intact", async ({
  page,
}) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({ json: { available: false } }),
  );
  await page.goto("/contact?product=EmpSure");
  const form = page.getByRole("form", { name: "Write to us" });
  const topic = form.getByLabel("Your topic");
  const picker = page.getByRole("group", { name: "Choose an enquiry topic" });
  await expect(topic).toHaveValue("EmpSure");
  await form.getByLabel("Your name").fill("Example");
  await form.getByLabel("Email address").fill("reader@example.com");
  await form.getByLabel("How can we help?").fill("Please keep this draft.");
  for (const [name, value] of [
    ["Careers", "Careers"],
    ["Website accessibility", "Website accessibility"],
    ["Projects & partnerships", "General enquiry"],
    ["EmpSure", "EmpSure"],
  ]) {
    await picker.getByRole("button", { name: new RegExp("^" + name) }).click();
    await expect(topic).toBeFocused();
    await expect(topic).toBeInViewport();
    await expect(topic).toHaveValue(value);
    await expect(form.getByLabel("Your name")).toHaveValue("Example");
    await expect(form.getByLabel("Email address")).toHaveValue(
      "reader@example.com",
    );
    await expect(form.getByLabel("How can we help?")).toHaveValue(
      "Please keep this draft.",
    );
    await page.setViewportSize({ width: 390, height: 844 });
  }
});

test("Contact and the global footer link to the same four accessible social profiles", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  await page
    .getByRole("link", { name: "Social profiles", exact: true })
    .click();
  const links = page.getByRole("group", {
    name: "Regent Global Services on social media",
  });
  await expect(links).toHaveCount(2);
  await expect(links.first()).toBeInViewport();
  await expect(
    links.first().getByRole("link", { name: "X (Twitter)" }),
  ).toBeInViewport();
  for (const group of await links.all()) {
    await expect(group.getByRole("link")).toHaveCount(4);
    for (const [network, url] of [
      ["Facebook", "https://www.facebook.com/RegentGlobalServices"],
      ["Instagram", "https://www.instagram.com/regentglobal"],
      ["LinkedIn", "https://www.linkedin.com/company/regent-global-services"],
      ["X (Twitter)", "https://x.com/Regent_Global"],
    ]) {
      const link = group.getByRole("link", { name: network });
      await expect(link).toHaveAttribute("href", url);
      const box = await link.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  }
  await page.setViewportSize({ width: 320, height: 720 });
  await page.getByRole("link", { name: "Check open roles" }).click();
  await expect(
    page.getByRole("heading", { name: "Open roles" }),
  ).toBeInViewport();
  await expect(links).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
