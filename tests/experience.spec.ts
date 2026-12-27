import { test, expect } from "@playwright/test";
import { services } from "../src/content/services";
import { delivery } from "../src/content/delivery";

test("The logo reveals in place before hydration and holds for 700 ms", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.route("**/_next/static/**/*.js*", (route) => route.abort());
  for (const url of ["/", "/team"]) {
    await page.goto(url);
    await expect(page.locator("html")).not.toHaveAttribute("data-first-paint");
    const frames = await page.locator("[data-arrival]").evaluate((el) => {
      const path = el.querySelector("svg path")!;
      const clip = path.closest("svg")!.parentElement!;
      const animations = el.getAnimations({ subtree: true });
      for (const animation of animations) animation.pause();
      return [150, 350, 550, 735, 1435, 1550, 1750].map((ms) => {
        for (const animation of animations) animation.currentTime = ms;
        const art = path.getBoundingClientRect();
        return {
          revealed:
            (clip.getBoundingClientRect().bottom - art.top) / art.height,
          opacity: Number(getComputedStyle(el).opacity),
          visible: getComputedStyle(el).visibility,
        };
      });
    });
    expect(frames[0].revealed).toBeGreaterThan(0);
    expect(frames[1].revealed).toBeGreaterThan(frames[0].revealed);
    expect(frames[2].revealed).toBeGreaterThan(frames[1].revealed);
    expect(frames[2].revealed).toBeLessThan(1);
    for (const frame of frames.slice(3, 5)) {
      expect(frame.revealed).toBeCloseTo(1);
      expect(frame.opacity).toBe(1);
      expect(frame.visible).toBe("visible");
    }
    expect(frames[5].opacity).toBeGreaterThan(0);
    expect(frames[5].opacity).toBeLessThan(1);
    expect(frames[6].visible).toBe("hidden");
  }
});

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

test("Platform expertise and UKCBC client work have separate sections on both education pages", async ({
  page,
}) => {
  const systems = "/services/student-management-systems";
  const learning = "/services/digital-learning";
  for (const [path, title, anchor, other, tools] of [
    [systems, "SITS:Vision support", "#sits-vision", learning, /SITS:Vision/],
    [learning, "Moodle support", "#moodle", systems, /Moodle and Blackboard/],
  ] as const) {
    await page.goto(path);
    const main = page.getByRole("main");
    await main.getByRole("link", { name: title, exact: true }).click();
    await expect(page).toHaveURL(path + anchor);
    const section = main.getByRole("region", { name: title });
    await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
    await expect(section).toContainText("UK higher education institutions");
    await expect(section).not.toContainText(/UKCBC|UK College of Business/);
    const client = main.getByRole("region", {
      name: "UK College of Business and Computing (UKCBC)",
    });
    await expect(client).toContainText(tools);
    await client.getByRole("link").click();
    await expect(page).toHaveURL(other + "#ukcbc");
    await expect(client.getByRole("heading", { level: 2 })).toBeInViewport();

    await page.goto(path + anchor);
    await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
    await page.goto(path + "#ukcbc");
    await expect(client.getByRole("heading", { level: 2 })).toBeInViewport();
  }
});

test("Student systems sends selected priorities to the enquiry draft", async ({
  page,
}) => {
  await page.goto("/services/student-management-systems");
  const main = page.getByRole("main");
  for (const name of [/implementation/i, /helpdesk/i]) {
    await main.getByRole("checkbox", { name }).check();
  }
  await main.getByRole("link", { name: "Review my brief" }).click();
  await expect(page.getByLabel("Your topic")).toHaveValue(
    "Student management systems",
  );
  const draft = page.getByLabel("How can we help?");
  await expect(draft).toHaveValue(/implementation/i);
  await expect(draft).toHaveValue(/helpdesk/i);
  await expect(draft).not.toHaveValue(/UKCBC/);
});

test("All nine services include a specific work sample and two accessible review measures", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  // Next can temporarily keep a second copy outside main while streaming.
  const main = page.getByRole("main");
  for (const s of services) {
    await page.goto("/services/" + s.slug);
    const { sample, review } = delivery[s.layout];
    const hasCollegeClient = !["records", "bpo"].includes(s.layout);
    await expect(main.locator("#ukcbc")).toHaveCount(hasCollegeClient ? 1 : 0);
    if (hasCollegeClient)
      await expect(main.locator("#ukcbc")).toContainText(
        "UK College of Business and Computing (UKCBC)",
      );
    expect(s.faq.length).toBeGreaterThanOrEqual(5);
    const questions = main.locator(".questions details");
    await expect(questions).toHaveCount(s.faq.length);
    await expect(questions.locator("summary")).toContainText(
      s.faq.map(([question]) => question),
    );
    expect(
      await main
        .locator(".questions > :first-child")
        .evaluate((el) => getComputedStyle(el, "::after").content),
    ).toBe("none");
    await expect(main.locator("[data-delivery] article")).toContainText(
      sample.title,
    );
    const measures = main.getByRole("group", { name: "Choose a measure" });
    for (const index of [1, 0]) {
      await measures.getByRole("button").nth(index).press("Space");
      await expect(measures.locator('[aria-pressed="true"]')).toHaveCount(1);
      await expect(main.locator("#measure-explained")).toContainText(
        review.views[index][2],
      );
      await expect(main.locator("#measure-explained")).toContainText(
        review.views[index][3],
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(360);
    }
  }
});
