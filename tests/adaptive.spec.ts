import { test, expect, type Page } from "@playwright/test";

async function openHome(page: Page) {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#service-statement")).toHaveAttribute(
    "data-pinned",
  );
  await page.mouse.move(65, 435);
}

test("One small wheel step advances one screen, even into a long section", async ({
  page,
}) => {
  await openHome(page);
  const position = () => page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 45);
  await expect.poll(position).toBe(900);
  await page.mouse.wheel(0, -45);
  await expect.poll(position).toBe(0);

  await page
    .locator(".explorer")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await page.mouse.wheel(0, 55);
  const list = page.locator("#services");
  await expect
    .poll(() =>
      list.evaluate((el) => Math.round(el.getBoundingClientRect().top)),
    )
    .toBe(0);
  const start = await position();
  await page.mouse.wheel(0, 170);
  await expect.poll(position).toBe(start + 170);
  await page.waitForTimeout(600);
  expect(await position()).toBe(start + 170);
});

test("The fading tail of one trackpad flick cannot advance two sections", async ({
  page,
}) => {
  await openHome(page);
  await page.evaluate(async () => {
    // Keep sending tiny deltas for half a second after the first landing.
    // A fixed cooldown alone would treat the tail as a new scroll.
    const flick = (deltaY: number) =>
      document.body.dispatchEvent(
        new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY }),
      );
    flick(85);
    let landed = 0;
    const deadline = performance.now() + 3000;
    while (performance.now() < deadline) {
      await new Promise(requestAnimationFrame);
      if (!landed && scrollY === 900) landed = performance.now();
      if (landed && performance.now() - landed > 500) break;
      flick(1);
    }
  });
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => window.scrollY)).toBe(900);
  await page.mouse.wheel(0, 60);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(1800);
});

test("Long sections hand over near their edges without skipping the scroll reveal", async ({
  page,
}) => {
  await openHome(page);
  const statement = page.locator("#service-statement");
  const edges = await statement.evaluate((el) => {
    const bounds = el.getBoundingClientRect();
    return {
      top: Math.round(bounds.top + scrollY),
      bottom: Math.round(bounds.bottom + scrollY),
    };
  });
  const position = () => page.evaluate(() => window.scrollY);
  const move = (top: number) =>
    page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
  await move(edges.top - 900 - 135);
  await page.mouse.wheel(0, 105);
  await expect.poll(position).toBe(edges.top);
  await page.mouse.wheel(0, 215);
  await expect.poll(position).toBe(edges.top + 215);

  await move(edges.bottom - 900 - 55);
  await page.mouse.wheel(0, 25);
  await expect.poll(position).toBe(edges.bottom - 900 - 30);
  await page.waitForTimeout(600);
  expect(await position()).toBe(edges.bottom - 900 - 30);
  await page.mouse.wheel(0, 90);
  await expect.poll(position).toBe(edges.bottom);

  // Returning to a long section shows its last screen.
  await page.mouse.wheel(0, -90);
  await expect.poll(position).toBe(edges.bottom - 900);
});

test("A scroll transition can reverse and reduced motion leaves the wheel native", async ({
  page,
}) => {
  await openHome(page);
  const position = () => page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 80);
  await expect.poll(position, { intervals: [30, 40, 60] }).toBeGreaterThan(100);
  await page.mouse.wheel(0, -90);
  await expect.poll(position).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#service-statement")).not.toHaveAttribute(
    "data-pinned",
  );
  await page.mouse.wheel(0, 710);
  await expect.poll(position).toBe(710);
  await page.waitForTimeout(550);
  expect(await position()).toBe(710);
});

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

test("Every homepage hero slide fits above the fold in both orientations", async ({
  page,
}) => {
  await page.goto("/");
  const hero = page.locator("main .hero");
  const next = hero.getByRole("button", { name: "Next slide" });
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [1920, 900],
    [1366, 768],
    [1280, 640],
    [768, 1024],
    [390, 844],
    [320, 568],
    [320, 480],
    [568, 320],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    for (let i = 1; i <= 3; i++) {
      await expect(hero.getByRole("status")).toContainText(i + " of 3");
      const bottom = await hero.evaluate(
        (el) => el.getBoundingClientRect().bottom + window.scrollY,
      );
      expect(bottom, `${width}×${height}, slide ${i}`).toBeLessThanOrEqual(
        height + 0.02,
      );
      await expect(next).toBeInViewport({ ratio: 1 });
      await expect(hero.locator(".hero-buttons")).toBeInViewport({ ratio: 1 });
      await expect(hero.locator(".object")).toBeInViewport({ ratio: 1 });
      await next.click();
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  }
});

for (const [slug, title] of [
  ["digital-learning", "Inside a teaching term"],
  ["data-management", "From raw data to a reliable report"],
]) {
  test(`The ${slug} timeline fills and lights each marker in both scroll directions`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/services/" + slug);
    const track = page.locator("main .chapters-track");
    await expect(track).toHaveAttribute("data-progress", "true");
    await page.evaluate(() => document.fonts.ready);
    const dots = track.locator(".chapter-dot");
    const reached = track.locator("[data-reached]");
    await expect(reached).toHaveCount(0);
    for (const i of [0, 1, 2, 3, 4, 5, 1]) {
      const marker = dots.nth(i);
      await marker.evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await expect(reached).toHaveCount(i + 1);
      await expect(marker).toHaveAttribute("data-reached", "");
      const fill = await track.evaluate((el) =>
        parseFloat(el.style.getPropertyValue("--progress")),
      );
      if (i === 5) expect(fill).toBe(1);
      else {
        expect(fill).toBeGreaterThan(0);
        expect(fill).toBeLessThan(1);
      }
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(track).not.toHaveAttribute("data-progress", "true");
  });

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
