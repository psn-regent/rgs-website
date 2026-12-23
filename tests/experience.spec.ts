import { test, expect } from "@playwright/test";
import { services } from "../src/content/services";
import { delivery } from "../src/content/delivery";

test("The mark plays on page changes, including between services, and respects motion preferences", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    document.addEventListener("animationstart", (event) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.hasAttribute("data-arrival")
      ) {
        document.documentElement.dataset.plays = String(
          Number(document.documentElement.dataset.plays ?? 0) + 1,
        );
      }
    });
  });
  await page.goto("/");
  const plays = page.locator("html");
  const arrival = page.locator("[data-arrival]");
  await expect(plays).toHaveAttribute("data-plays", "1");
  await expect(arrival).toHaveAttribute("data-arrival", "dark");
  await expect(arrival).toHaveCSS("pointer-events", "none");
  await expect(arrival).toBeHidden();
  await page.locator('footer a[href="/services/web-development"]').click();
  await expect(plays).toHaveAttribute("data-plays", "2");
  await expect(arrival).toHaveAttribute("data-arrival", "light");
  await page.locator(".related a").last().click();
  await expect(page).toHaveURL("/services/digital-marketing");
  await expect(plays).toHaveAttribute("data-plays", "3");
  await page.locator(".poster").click();
  await expect(page).toHaveURL(/#campaign$/);
  await expect(plays).toHaveAttribute("data-plays", "3");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".header .logo").click();
  await expect(page).toHaveURL("/");
  await expect(arrival).toHaveCSS("display", "none");
  await page.evaluate(() => localStorage.setItem("rgs-still", "on"));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await expect(arrival).toHaveCSS("display", "none");
});

test("Teamwork, CEO message and a return to the team page introduction", async ({
  page,
}) => {
  await page.goto("/team");
  await expect(page.locator("main > section").nth(4)).toHaveId("leadership");
  await page.getByRole("link", { name: "CEO’s message" }).click();
  await expect(page.locator("#leadership h2")).toBeInViewport();
  await expect(page.locator("#leadership")).toContainText("Manoj George");
  await expect(page.locator("#leadership")).toContainText(
    "Building a product of our own",
  );
  const group = page.getByRole("group", { name: "Follow the query by team" });
  for (const [index, heading] of [
    "second booking",
    "might be affected",
    "time changes",
    "customer tell",
  ].entries()) {
    await group.getByRole("button").nth(index).press("Space");
    await expect(group.locator('[aria-pressed="true"]')).toHaveCount(1);
    await expect(page.locator("#team-example h3")).toContainText(heading);
  }
  await page.goBack();
  await expect(page).toHaveURL("/team");
});

test("All nine services include a specific work sample and two accessible review measures", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  for (const s of services) {
    await page.goto("/services/" + s.slug);
    const { sample, review } = delivery[s.layout];
    await expect(page.locator("[data-delivery] article")).toContainText(
      sample.title,
    );
    const measures = page.getByRole("group", { name: "Choose a measure" });
    for (const index of [1, 0]) {
      await measures.getByRole("button").nth(index).press("Space");
      await expect(measures.locator('[aria-pressed="true"]')).toHaveCount(1);
      await expect(page.locator("#measure-explained")).toContainText(
        review.views[index][2],
      );
      await expect(page.locator("#measure-explained")).toContainText(
        review.views[index][3],
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(360);
    }
  }
});
