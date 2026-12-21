import { test, expect, type Locator } from "@playwright/test";

// Locator.hover() can auto-scroll on the same frame as the move. That
// intentionally dismisses the ring, so move directly for pointer tests.
async function movePointerTo(target: Locator) {
  await expect(target).toBeInViewport({ ratio: 1 });
  const { x, y } = await target.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  });
  await target.page().mouse.move(x, y);
}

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

test("The pointer ring softens over controls and clears on scroll", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  const ring = page.locator(".pointer-light");
  await expect(ring).toBeAttached();
  await page.mouse.move(40, 220);
  await expect(ring).toHaveCSS("opacity", "0.76");
  await expect(ring).toHaveCSS("border-radius", "50%");
  await expect(ring).toHaveCSS("pointer-events", "none");
  await expect
    .poll(() => ring.boundingBox())
    .toEqual({
      x: 23,
      y: 203,
      width: 34,
      height: 34,
    });
  const link = page.getByRole("link", { name: "Get to know us" });
  await movePointerTo(link);
  await expect(ring).toHaveCSS("opacity", "0.32");
  expect(await ring.boundingBox()).toMatchObject({ width: 34, height: 34 });
  await page.mouse.wheel(0, 250);
  await expect(ring).toHaveCSS("opacity", "0");
});

test("Text buttons reflect light once along their edge and respect motion settings", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const hero = page.locator(".hero .pill");
  const header = page.locator(".header .pill");
  const colours = new Set<string>();
  for (const button of [header, hero]) {
    await button.hover();
    const rim = await button.evaluate((el) => {
      const style = getComputedStyle(el, "::after");
      return {
        name: style.animationName,
        passes: style.animationIterationCount,
        mask: style.maskComposite,
        gradient: style.backgroundImage,
      };
    });
    expect(rim.name).toBe("edge-gleam");
    expect(rim.passes).toBe("1");
    expect(rim.mask).toContain("exclude");
    colours.add(rim.gradient);
  }
  expect(colours.size).toBe(2);

  const link = page.locator(".hero .text-link");
  await link.hover();
  const [reflection, underline] = await link.evaluate((el) =>
    ["::before", "::after"].map((part) => {
      const style = getComputedStyle(el, part);
      return [style.bottom, style.height];
    }),
  );
  expect(reflection).toEqual(underline);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await hero.hover();
  expect(
    await hero.evaluate((el) => getComputedStyle(el, "::after").content),
  ).toBe("none");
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
  const summary = page.locator(".worked-example summary").first();
  await expect(page.locator(".highlights article").first()).toHaveCSS(
    "transform",
    "none",
  );
  await summary.evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await movePointerTo(summary);
  await expect(orbit).toHaveAttribute("data-over", "");
  await expect(orbit).toHaveAttribute("data-visible", "");
  await page.keyboard.press("Tab");
  await expect(orbit).not.toHaveAttribute("data-visible", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(orbit).toHaveCount(0);
  await expect(dust).toHaveCSS("animation-name", "none");
});
