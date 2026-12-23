import { test, expect, type Page } from "@playwright/test";

async function checkBar(page: Page, tone: "dark" | "light") {
  await expect(page.locator("header")).toHaveAttribute("data-tone", tone);
  // Check the painted bar too, since the compact and light selectors overlap.
  const channel = await page
    .locator(".header-in")
    .evaluate((el) =>
      parseInt(
        getComputedStyle(el, "::before").backgroundColor.match(/\d+/)![0],
      ),
    );
  if (tone === "light") expect(channel).toBeGreaterThan(235);
  else expect(channel).toBeLessThan(30);
}
async function scrollTo(page: Page, selector: string, tone: "dark" | "light") {
  await page
    .locator(selector)
    .first()
    .evaluate((el) =>
      window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top + 3),
    );
  await checkBar(page, tone);
}
test("The header follows the section on scroll, backtracking and route changes", async ({
  page,
}) => {
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 760 });
    await page.goto("/");
    await checkBar(page, "dark");
    await scrollTo(page, "#journey", "light");
    await scrollTo(page, ".explorer", "dark");
    await scrollTo(page, "#services", "light");
    await scrollTo(page, "footer", "dark");
    await scrollTo(page, "#journey", "light");
    await page.locator(".header .logo").click();
    await page.goto("/about");
    await checkBar(page, "light");
    await page.getByRole("button", { name: "Creative & digital" }).click();
    await expect(page.locator(".team-profile")).toContainText(
      "evening appointment",
    );
    await scrollTo(page, ".night", "dark");
    await scrollTo(page, ".quality", "light");
    await page.goto("/contact");
    await checkBar(page, "light");
    await scrollTo(page, ".visit", "dark");
    await scrollTo(page, ".questions", "light");
  }
});
test("Returning to the homepage top covers the header slot on the very first frame", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const header = page.locator("header");
  await expect(header).toHaveAttribute("data-compact", "false");
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 830 });
    for (const selector of [".hero", "#journey"]) {
      await page
        .locator(selector)
        .first()
        .evaluate((section) =>
          window.scrollTo({
            top: scrollY + section.getBoundingClientRect().top + 90,
            behavior: "instant",
          }),
        );
      await expect(header).toHaveAttribute("data-compact", "true");
      await expect(header).toHaveAttribute(
        "data-tone",
        selector === ".hero" ? "dark" : "light",
      );
      const frames = await page.evaluate(async () => {
        const bar = document.querySelector(".header-in")!;
        const hero = document.querySelector(".hero")!;
        const samples = [];
        window.scrollTo({ top: 0, behavior: "instant" });
        for (let i = 0; i < 5; i++) {
          await new Promise(requestAnimationFrame);
          samples.push({
            gap:
              hero.getBoundingClientRect().top -
              bar.getBoundingClientRect().bottom,
            red: Number(
              getComputedStyle(bar, "::before").backgroundColor.match(
                /\d+/,
              )![0],
            ),
          });
        }
        return samples;
      });
      for (const { gap, red } of frames) {
        expect(gap).toBeLessThanOrEqual(0);
        expect(red).toBeLessThan(30);
      }
    }
  }
});

for (const [slug, title] of [
  ["digital-learning", "Inside a teaching term"],
  ["data-management", "From raw data to a reliable report"],
]) {
  test(`The ${slug} timeline keeps its heading and illustration in view on desktop`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("/services/" + slug);
    const track = page.locator("main .svc-track");
    const heading = track.getByRole("heading", { name: title });
    await expect(heading).toBeVisible();
    await expect(track.getByRole("heading", { level: 3 })).toHaveCount(6);
    await page.evaluate(() => document.fonts.ready);
    await track
      .locator(".chapters-track")
      .evaluate((list) => list.scrollIntoView({ behavior: "instant" }));
    const top = () => heading.evaluate((el) => el.getBoundingClientRect().top);
    const start = await top();
    await page.evaluate(() =>
      window.scrollBy({ top: innerHeight * 0.75, behavior: "instant" }),
    );
    await expect(heading).toBeInViewport();
    await expect(track.locator(".glass")).toBeInViewport();
    expect(Math.abs((await top()) - start)).toBeLessThan(2);

    await page.setViewportSize({ width: 390, height: 844 });
    await expect(track.locator("div").first()).toHaveCSS("position", "static");
  });
}

test("Each service has its own working example", async ({ page }) => {
  const cases = [
    ["student-management-systems", "Missing module", "Review needed"],
    ["digital-learning", "Tutor view", "Check the Group B link"],
    ["admissions-support", "Missing evidence", "Ask for one item"],
    ["data-management", "After review", "Matched"],
    ["managed-it", "Several rooms", "Coordinate a shared incident"],
    ["customer-support", "Callback", "Confirm the best callback route"],
    ["web-development", "Mobile", "On a phone, the duration"],
    [
      "business-process-outsourcing",
      "Conflicting dates",
      "authorise the record change",
    ],
    ["digital-marketing", "Booked", "Your call is booked"],
  ];
  for (const [slug, label, result] of cases) {
    await page.goto("/services/" + slug);
    await checkBar(page, "light");
    const control = page.getByRole("button", { name: label, exact: true });
    await control.focus();
    await control.press("Space");
    await expect(control).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.locator("main").getByText(result, { exact: false }).first(),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Talk to our team" }),
    ).toHaveCount(1);
  }
});
