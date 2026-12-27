import { test, expect } from "@playwright/test";
import { services } from "../src/content/services";
import { pilots } from "../src/content/pilots";
import { articles } from "../src/content/articles";

test("Sticky navigation, customer journey, service finder and local times", async ({
  page,
}) => {
  await page.goto("/");
  const header = page.locator(".header-in");
  const initial = (await header.boundingBox())!;
  const journey = page.locator("#journey");
  for (const [stage, text, message] of [
    ["The brief", "first call", "paying for search ads"],
    ["Trace", "old inbox", "no record"],
    ["Fix", "assigning each request", "reply deadline"],
    ["Review", "colleague receives it", "who will follow up"],
  ]) {
    await journey.getByRole("button", { name: stage, exact: true }).click();
    await expect(journey.locator('[aria-pressed="true"]')).toHaveText(stage);
    await expect(journey.locator(".scene-text")).toContainText(text);
    await expect(journey.locator(".message")).toContainText(message);
  }
  await expect(
    journey.getByRole("link", { name: "Tell us about your challenge" }),
  ).toHaveAttribute("href", "/contact");
  await expect(page.locator("header")).toHaveAttribute("data-compact", "true");
  expect((await header.boundingBox())!.y).toBe(0);
  expect((await header.boundingBox())!.height).toBeLessThan(initial.height);
  await page.locator(".services-nav button").click();
  await expect(page.locator(".mega-item .tile svg")).toHaveCount(
    services.length,
  );
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Records disagree/ }).click();
  await expect(page.locator(".matches a").first()).toHaveAttribute(
    "href",
    "/services/data-management",
  );
  const clock = page.getByRole("slider", { name: "Hours from now" });
  await clock.press("ArrowRight");
  await expect(clock).toHaveAttribute("aria-valuetext", "+0.5 h");
  await expect(page.locator(".city strong").first()).toHaveText(
    /^\d{2}:\d{2}$/,
  );
  await page.locator(".time-controls button").click();
  await expect(clock).toHaveValue("0");
  await page.getByRole("button", { name: "Pause clocks" }).click();
  await expect(
    page.getByRole("slider", { name: "Hours from paused time" }),
  ).toHaveAttribute("aria-valuetext", "Paused");
  await page.getByRole("button", { name: "Resume clocks" }).click();
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page.locator("header")).toHaveAttribute("data-compact", "false");
});

test("Building a brief on mobile and editing it before sending", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const { slug, layout } of services) {
    const pilot = pilots[slug];
    expect(articles.some((a) => a.slug === pilot.guide)).toBe(true);
    const expanded = ["admissions", "web", "marketing"].includes(layout);
    expect(pilot.priorities).toHaveLength(expanded ? 5 : 3);
  }
  await page.goto("/services/admissions-support");
  const boxes = page.getByRole("checkbox");
  await expect(boxes).toHaveCount(5);
  await boxes.last().check();
  await boxes.first().check();
  await boxes.nth(1).check();
  await boxes.first().uncheck();
  await page.getByRole("link", { name: "Review my brief" }).click();
  await expect(page.getByLabel("Your topic")).toHaveValue("Admissions support");
  const body = page.getByLabel("How can we help?");
  await expect(body).toHaveValue(/Improve requests for missing evidence/);
  await expect(body).toHaveValue(/Schedule and invigilate assessments/);
  await expect(body).not.toHaveValue(/backlog/);
  await body.fill("Sample text for an admissions team");
  expect(page.url()).not.toContain("Sample");
  await page.getByRole("button", { name: "Use a starter template" }).click();
  await expect(body).toHaveValue("Sample text for an admissions team");
  await page.getByRole("button", { name: "Arrange a call" }).click();
  await expect(body).toHaveValue(
    /Sample text for an admissions team\n\nCould we arrange a call/,
  );
  await expect(body).toBeFocused();
  await page.getByRole("button", { name: "Change template" }).click();
  await page.getByRole("button", { name: "Request a quote" }).click();
  await expect(body).toHaveValue(/estimate the cost/);
  await expect(body).not.toHaveValue(/arrange a call/);
  await page.getByRole("button", { name: "Change template" }).click();
  await page.getByRole("button", { name: "Remove template" }).click();
  await expect(body).toHaveValue("Sample text for an admissions team");
});

test("Enquiry links open one replaceable template with the correct service", async ({
  page,
}) => {
  await page.goto("/");
  const questions = page.locator(".question-guide");
  await expect(questions.locator("details[open]")).toHaveCount(1);
  await expect(questions.locator("details[open]")).toContainText(
    "What happens after we get in touch?",
  );
  await page
    .locator(".enquiry-choices")
    .getByRole("link", { name: /Arrange a call/ })
    .click();
  const message = page.getByLabel("How can we help?");
  await expect(message).toHaveValue(/^Could we arrange a call/);
  await page.getByRole("button", { name: "Change template" }).click();
  await page.getByRole("button", { name: "Solve a problem" }).click();
  await expect(message).toHaveValue(/^Our team is having trouble/);
  await expect(message).not.toHaveValue(/arrange a call/);
  await page.goto("/services/digital-learning");
  await page
    .locator(".enquiry-choices")
    .getByRole("link", { name: /Request a quote/ })
    .click();
  await expect(page.getByLabel("Your topic")).toHaveValue(
    "Learning management systems (LMS)",
  );
  await expect(message).toHaveValue(/^Could you estimate the cost/);
});

test("Exploring teams, searching guides and navigating section links", async ({
  page,
}) => {
  await page.goto("/careers");
  await page.getByRole("button", { name: /IT support/ }).click();
  const teams = page.getByRole("region", { name: "What could you work on?" });
  await expect(teams.locator(".finder-threads")).toHaveCount(0);
  await expect(
    teams.getByRole("heading", { name: "The meeting starts in ten minutes" }),
  ).toBeVisible();
  await page.goto("/insights");
  const input = page.getByRole("searchbox");
  await input.fill("absent term");
  await expect(page.locator(".post-grid")).toHaveCount(0);
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.locator(".post-grid article")).toHaveCount(articles.length);
  await input.fill("open day");
  await page.locator(".post-grid a").first().click();
  const link = page
    .getByRole("navigation", { name: "In this guide" })
    .getByRole("link")
    .last();
  await link.click();
  await expect(page.locator(".guide-heading:target")).toBeInViewport();
});
