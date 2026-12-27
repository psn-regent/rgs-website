import { test, expect, type Locator } from "@playwright/test";

test("Development and branding examples work at narrow widths and keep the selected brief", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const [slug, id, choices] of [
    [
      "web-development",
      "development",
      [
        ["Apps & portals", "Leave request"],
        ["Progressive web apps", "Waiting to sync"],
        ["Websites & CMS", "Choose a time"],
      ],
    ],
    [
      "digital-marketing",
      "brand-studio",
      [
        ["Print", "Design for the material"],
        ["Social", "A feed people recognise"],
        ["Logo", "From a full name to a small mark"],
      ],
    ],
  ] as const) {
    await page.goto("/services/" + slug);
    await page.locator('main a[href="#' + id + '"]').click();
    const section = page.locator("#" + id);
    await expect(section).toBeInViewport();
    for (const [button, example] of choices) {
      const choice = section.getByRole("button", { name: button, exact: true });
      await choice.press("Space");
      await expect(choice).toHaveAttribute("aria-pressed", "true");
      await expect(section.locator('[aria-pressed="true"]')).toHaveCount(1);
      await expect(section.getByText(example, { exact: true })).toBeVisible();
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBe(320);
    }
    const checks = page.getByRole("checkbox");
    await checks.last().check();
    await page.getByRole("link", { name: "Review my brief" }).click();
    await expect(page.getByLabel("How can we help?")).toHaveValue(
      slug === "web-development" ? /migrate a CMS/ : /Manage social media/,
    );
  }
  await page.goto("/contact?service=Website%20design%20%26%20development");
  await expect(page.getByLabel("Your topic")).toHaveValue(
    "Web design & app development",
  );
});

const motions = (el: Locator) =>
  el.evaluate((node) =>
    node
      .getAnimations({ subtree: true })
      .map((a) => a.id)
      .filter((id) => id.startsWith("icon-")),
  );

test("Interface icons animate their own strokes on hover and focus, then stop under reduced motion", async ({
  page,
}) => {
  await page.goto("/services/admissions-support#admissions-journey");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".pointer-light")).toBeAttached();
  const steps = page.locator(".case-stops button");
  const review = steps.first();
  await review.hover();
  await expect.poll(() => motions(review)).toContain("icon-file-search");
  await expect.poll(() => motions(review)).toHaveLength(0);
  await review.focus();
  await page.keyboard.press("Tab");
  await expect(steps.nth(1)).toBeFocused();
  await expect
    .poll(() => motions(steps.nth(1)))
    .toContain("icon-messages-square");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".pointer-light")).toHaveCount(0);
  await expect.poll(() => motions(steps.nth(1))).toHaveLength(0);
  await steps.nth(2).hover();
  expect(await motions(steps.nth(2))).toEqual([]);
});

test.describe("Touch gestures", () => {
  test.use({ hasTouch: true });
  test("A tap plays the assessment clipboard and updates the example", async ({
    page,
  }) => {
    await page.goto("/services/admissions-support#admissions-journey");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator(".pointer-light")).toBeAttached();
    const step = page.getByRole("button", { name: "Assessment", exact: true });
    await step.tap();
    await expect.poll(() => motions(step)).toContain("icon-clipboard-list");
    await expect(page.locator(".stage-caption h3:visible")).toHaveText(
      "Admissions assessments",
    );
    await expect(page.locator(".sample-sheet")).toContainText("Invigilator");
  });
});
