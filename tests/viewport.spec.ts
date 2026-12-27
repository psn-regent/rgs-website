import { expect, test } from "@playwright/test";

test("The admissions brief fits and centres under the sticky bar at desktop and laptop sizes", async ({
  page,
}) => {
  await page.goto("/services/admissions-support");
  await page.evaluate(() => document.fonts.ready);
  const brief = page.locator("main .pilot");
  for (const [width, height] of [
    [1893, 922],
    [1440, 900],
    [1366, 768],
    [1280, 720],
  ]) {
    await page.setViewportSize({ width, height });
    await brief.evaluate((el) =>
      scrollTo({
        top: scrollY + el.getBoundingClientRect().top,
        behavior: "instant",
      }),
    );
    expect((await brief.boundingBox())?.height, String(width)).toBe(height);
    await expect
      .poll(() =>
        brief.evaluate((el) => {
          const bar = document
            .querySelector(".header-in")!
            .getBoundingClientRect();
          const boxes = Array.from(el.children, (child) =>
            child.getBoundingClientRect(),
          );
          const above = Math.min(...boxes.map((box) => box.top)) - bar.bottom;
          const below =
            innerHeight - Math.max(...boxes.map((box) => box.bottom));
          return above >= 0 && below >= 0 && Math.abs(above - below) < 3;
        }),
      )
      .toBe(true);
  }
});

test("The same section lands in the same place from either direction and small overflows stay readable", async ({
  page,
}) => {
  await page.goto("/services/admissions-support");
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".pointer-light")).toBeAttached();
  const brief = page.locator("main .pilot");
  const top = () =>
    brief.evaluate((el) => Math.round(el.getBoundingClientRect().top));
  await page.mouse.move(60, 360);
  for (const direction of [1, -1]) {
    await brief.evaluate(
      (el, d) =>
        scrollTo({
          top: scrollY + el.getBoundingClientRect().top - d * innerHeight,
          behavior: "instant",
        }),
      direction,
    );
    await page.mouse.wheel(0, direction * 100);
    await expect.poll(top).toBe(0);
  }
  // Simulate content growing after the visitor has landed on the section.
  await brief.evaluate((el) => {
    el.style.minHeight = "calc(100dvh + 45px)";
  });
  await page.mouse.wheel(0, 100);
  await expect.poll(top).toBe(-45);
  await page.waitForTimeout(600);
  expect(await top()).toBe(-45);
  await page.mouse.wheel(0, 100);
  await expect.poll(top).toBe(-page.viewportSize()!.height - 45);

  // A browser can move the document before delivering touchend. Finishing
  // a short drag over the last line must not trigger another screen of travel.
  await brief.evaluate((el) => {
    const at = (clientY: number) =>
      new Touch({ identifier: 1, target: el, clientX: 60, clientY });
    scrollTo({
      top: scrollY + el.getBoundingClientRect().top,
      behavior: "instant",
    });
    el.dispatchEvent(
      new TouchEvent("touchstart", { bubbles: true, touches: [at(300)] }),
    );
    scrollBy({ top: 55, behavior: "instant" });
    el.dispatchEvent(
      new TouchEvent("touchend", { bubbles: true, changedTouches: [at(245)] }),
    );
  });
  await page.waitForTimeout(600);
  expect(await top()).toBe(-55);
});

test("Web development describes the stack and links the actual UKCBC site from its thumbnail", async ({
  page,
}) => {
  await page.goto("/services/web-development#ukcbc");
  const feature = page.locator("main #ukcbc");
  await expect(feature).toContainText(
    "We designed and developed the official website",
  );
  await expect(
    feature.getByRole("link", { name: "Visit the UKCBC website" }),
  ).toHaveAttribute("href", "https://ukcbc.ac.uk/");
  const image = feature.getByRole("img", { name: /UKCBC homepage/ });
  await expect(image.locator("..")).toHaveAttribute(
    "href",
    "https://ukcbc.ac.uk/",
  );
  await image.evaluate((el: HTMLImageElement) => el.decode());
  const stack = page.locator("main #technology");
  for (const term of [
    "headless CMS",
    "server rendering",
    "TypeScript APIs",
    "relational tables",
    "nested fields",
  ])
    await expect(stack).toContainText(term);
});
