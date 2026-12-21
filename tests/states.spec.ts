import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Menu, modal and slide states remain accessible", async ({ page }) => {
  await page.goto("/");
  const audit = async () => {
    const scan = await new AxeBuilder({ page })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag2aaa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
      ])
      .analyze();
    expect
      .soft(
        scan.violations.map((rule) => [
          rule.id,
          rule.nodes.map((n) => n.target),
        ]),
      )
      .toEqual([]);
  };
  await page.locator(".services-nav button").click();
  await audit();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Reading preferences" }).click();
  await audit();
  await page.keyboard.press("Escape");
  for (const width of [320, 390, 768, 980, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 840 });
    for (let i = 0; i < 3; i++) {
      await page.getByRole("button", { name: "Next slide" }).click();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      if (width === 390) await audit();
    }
  }
});
test("Pointer movement respects the reader’s motion preference", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.mouse.move(800, 400);
  await page.mouse.move(1200, 100, { steps: 8 });
  await expect
    .poll(() =>
      page.locator(".object").evaluate((e) => getComputedStyle(e).transform),
    )
    .not.toBe("none");
  await page.getByRole("button", { name: "Reading preferences" }).click();
  await page.getByRole("button", { name: "Reduce motion" }).click();
  await page.keyboard.press("Escape");
  await page.mouse.move(80, 300);
  await expect
    .poll(() =>
      page.locator(".object").evaluate((e) => getComputedStyle(e).transform),
    )
    .toBe("none");
});

test("Footer divider spans the viewport, glints left to right and respects motion settings", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  const rule = page.locator(".footer-rule");
  const animations = () =>
    rule.evaluate((el) => el.getAnimations({ subtree: true }).length);
  const showRule = async () => {
    await rule.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await expect(rule).toBeInViewport();
  };
  await expect.poll(animations).toBe(0);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await showRule();
    await expect.poll(animations).toBe(1);
    const result = await rule.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const a = el.getAnimations({ subtree: true })[0];
      a.pause();
      const frame = (time: number) => {
        a.currentTime = time;
        const style = getComputedStyle(el.querySelector("span")!, "::after");
        return {
          x: new DOMMatrix(style.transform).m41,
          opacity: Number(style.opacity),
        };
      };
      return {
        left: box.left,
        right: box.right,
        height: box.height,
        early: frame(1200),
        late: frame(2600),
        rest: frame(6600),
      };
    });
    expect(result.left).toBe(0);
    expect(result.right).toBe(width);
    expect(result.height).toBe(1);
    expect(result.early.x).toBeLessThan(0);
    expect(result.late.x).toBeGreaterThan(0);
    expect(result.late.opacity).toBeGreaterThan(0);
    expect(result.rest.opacity).toBe(0);
  }
  await page.getByRole("button", { name: "Reading preferences" }).click();
  await page.getByRole("button", { name: "Reduce motion" }).click();
  await page.keyboard.press("Escape");
  await expect(page.locator("html")).toHaveClass(/still/);
  await showRule();
  await expect.poll(animations).toBe(0);
  await page.getByRole("button", { name: "Reading preferences" }).click();
  await page.getByRole("button", { name: "Reduce motion" }).click();
  await page.keyboard.press("Escape");
  await expect(page.locator("html")).not.toHaveClass(/still/);
  await showRule();
  await expect.poll(animations).toBe(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(animations).toBe(0);
});

test("Footer contact shortcuts and services work without changing the system clipboard", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          document.documentElement.dataset.copied = value;
        },
      },
    });
  });
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(
    footer.locator(".footer-services a[href^='/services/']"),
  ).toHaveCount(9);
  await expect(footer.locator(".footer-location")).toHaveAttribute(
    "href",
    /google\.com\/maps\/search/,
  );
  await footer
    .getByRole("button", { name: "Copy email address" })
    .press("Enter");
  await expect(page.locator("html")).toHaveAttribute(
    "data-copied",
    "hello@rgsin.com",
  );
  await expect(footer.getByRole("status")).toHaveText("Email copied");
  await footer.getByRole("link", { name: "View all services" }).click();
  await expect(page).toHaveURL("/services");
});
