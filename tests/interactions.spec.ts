import { test, expect } from "@playwright/test";

test("The booking sample reflows without splitting its title or covering the caption", async ({
  page,
}) => {
  await page.goto("/services/web-development");
  const preview = page.locator(".preview-area");
  for (const device of ["Mobile", "Desktop"]) {
    await preview.getByRole("button", { name: device, exact: true }).click();
    for (const width of [1920, 1366, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      const result = await preview.evaluate((area) => {
        const frame = area.querySelector(".browser-frame")!;
        const caption = area.querySelector("p[aria-live]")!;
        const text = frame.querySelector("strong")!.firstChild!;
        const word = document.createRange();
        word.setStart(text, text.textContent!.indexOf("consultation"));
        word.setEnd(text, text.textContent!.length);
        return {
          lines: word.getClientRects().length,
          gap:
            caption.getBoundingClientRect().top -
            frame.getBoundingClientRect().bottom,
          fits: frame.scrollWidth <= frame.clientWidth + 1,
        };
      });
      expect(result.lines, device + " at " + width).toBe(1);
      expect(result.gap).toBeGreaterThanOrEqual(12);
      expect(result.fits).toBe(true);
    }
  }
});

test("The project, case and system controls expose one stage at a time", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 820 });
  for (const [slug, last] of [
    ["web-development", "Launch & improvement"],
    ["admissions-support", "Daily oversight"],
    ["student-management-systems", "Reporting and ongoing support"],
    ["business-process-outsourcing", "Review the handover"],
  ]) {
    await page.goto("/services/" + slug);
    const buttons = page
      .locator("button[aria-controls][aria-pressed]")
      .and(
        page.locator(
          ".workbench button,.case-stops button,.map-network button",
        ),
      );
    await expect(buttons).toHaveCount(4);
    const panels = page.locator(".stage-caption > div");
    for (let i = 0; i < 4; i++) {
      const button = buttons.nth(i);
      await button.press("Space");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(panels.nth(i)).toBeVisible();
      await expect(page.locator(".stage-caption > div:visible")).toHaveCount(1);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(360);
    }
    await expect(page.locator(".stage-caption h3:visible")).toHaveText(last);
    if (slug !== "student-management-systems") {
      await page.locator(".stage-caption + button").click();
      await expect(buttons.first()).toHaveAttribute("aria-pressed", "true");
    }
  }
});

test("About hero arrows move in the direction they point", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  const hero = page.locator(".about-intro");
  for (const [name, x, y] of [
    ["Get to know us", 0, 3],
    ["Our team", 3, -3],
    ["Sustainability", 3, -3],
  ] as const) {
    const link = hero.getByRole("link", { name, exact: true });
    await link.hover();
    await expect
      .poll(() =>
        link.locator("svg").evaluate((svg) => {
          const matrix = new DOMMatrix(getComputedStyle(svg).transform);
          return [matrix.m41, matrix.m42];
        }),
      )
      .toEqual([x, y]);
  }
});

test("The mouse light and drifting dots respect keyboard use and motion preferences", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const orbit = page.locator(".pointer-light");
  const dust = page.locator(".dust").first();
  await expect(dust).toHaveCSS("animation-play-state", "paused");
  await page
    .locator(".highlights")
    .evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  await expect(dust).toHaveCSS("animation-play-state", "running");
  await page.locator(".worked-example summary").first().hover();
  await expect(orbit).toHaveAttribute("data-over", "");
  await expect(orbit).toHaveAttribute("data-visible", "");
  await expect(orbit).toHaveCSS("pointer-events", "none");
  await page.keyboard.press("Tab");
  await expect(orbit).not.toHaveAttribute("data-visible", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(orbit).toHaveCount(0);
  await expect(dust).toHaveCSS("animation-name", "none");
});
