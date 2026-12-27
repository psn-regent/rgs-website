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
  await expect(page.locator(".pointer-light")).toBeAttached();
  await page.getByRole("button", { name: "Next slide" }).click();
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
  for (const width of [1171, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    const bottoms = await footer
      .locator(".footer-location, .footer-company ul, .footer-services ul")
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().bottom));
    expect(bottoms).toHaveLength(3);
    expect(Math.max(...bottoms) - Math.min(...bottoms)).toBeLessThan(2);
  }
  await expect(
    footer.locator(".footer-services a[href^='/services/']"),
  ).toHaveCount(9);
  const service = footer.locator(".footer-services li a").first();
  const directory = footer.getByRole("link", { name: "View all services" });
  const divider = (link: typeof service) =>
    link.evaluate(
      (a) =>
        new DOMMatrixReadOnly(
          getComputedStyle(a.parentElement!, "::after").transform,
        ).a,
    );
  await service.hover();
  await expect(service).toHaveCSS("text-decoration-line", "none");
  await expect.poll(() => divider(service)).toBe(1);
  await directory.hover();
  await expect(directory.locator(".footer-label")).toHaveCSS(
    "background-size",
    "100% 1px",
  );
  await expect(directory.locator("svg")).toHaveCSS(
    "transform",
    "matrix(1, 0, 0, 1, 5, 0)",
  );
  expect(await divider(directory)).toBe(0);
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

test("Footer text underlines grow from the left without an instant second line", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  for (const selector of [
    ".footer-all",
    ".footer-company a",
    ".footer-email a",
    ".foot-end nav a",
  ]) {
    const link = page.locator(selector).first();
    const label = link.locator(".footer-label");
    await expect(label).toHaveCSS("background-size", "0% 1px");
    await link.hover();
    const widths = await label.evaluate((el) => {
      const line = el
        .getAnimations()
        .find(
          (a) =>
            a instanceof CSSTransition &&
            a.transitionProperty === "background-size",
        )!;
      line.pause();
      return [0, 100, 200, 350].map((ms) => {
        line.currentTime = ms;
        return parseFloat(getComputedStyle(el).backgroundSize);
      });
    });
    expect(widths[0]).toBe(0);
    expect(widths[1]).toBeGreaterThan(0);
    expect(widths[2]).toBeGreaterThan(widths[1]);
    expect(widths[2]).toBeLessThan(100);
    expect(widths[3]).toBe(100);
    await expect(label).toHaveCSS("background-position-x", /^0(px|%)$/);
    await expect(link).toHaveCSS("text-decoration-line", "none");
  }
});

test("Line artwork has no automatic travelling points", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const path of [
    "/",
    "/services",
    "/services/student-management-systems",
    "/team",
  ]) {
    await page.goto(path);
    if (path === "/") {
      await page.locator(".services-nav button").click();
      await expect(page.locator(".menu-trails path").first()).toBeVisible();
    }
    // Exclude the free-floating dust. The globe and time zone endpoints
    // may have static circles, but no animated paths or orbiting markers.
    const animations = await page
      .locator("svg.flow:not(.stardust)")
      .evaluateAll((art) =>
        art.flatMap((svg) =>
          svg
            .getAnimations({ subtree: true })
            .filter((animation) => {
              const target = (animation.effect as KeyframeEffect).target;
              return target && !target.classList.contains("swell");
            })
            .map((animation) => (animation as CSSAnimation).animationName),
        ),
      );
    expect(animations, path).toEqual([]);
    await expect(
      page.locator("svg.flow :is(animateMotion, [style*='offset-path'])"),
    ).toHaveCount(0);
  }
});

test("Footer waves move without dots at desktop and phone widths", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const tide = page.locator(".footer-tide");
  const wave = tide.locator(".swell").first();
  await expect(tide.locator("circle")).toHaveCount(0);
  await expect(wave).toHaveCSS("animation-play-state", "paused");
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 840 });
    await tide.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" }),
    );
    await expect(wave).toHaveCSS("animation-play-state", "running");
    const [a, b] = await wave.evaluate((layer) => {
      const animation = layer.getAnimations()[0];
      const sample = (time: number) => {
        animation.currentTime = time;
        return getComputedStyle(layer).transform;
      };
      return [sample(0), sample(4800)];
    });
    expect(a).not.toBe(b);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(wave).toHaveCSS("animation-play-state", "paused");
});

test("Clock controls work independently of decorative motion preferences", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const slider = page.locator(".time-controls input");
  await page.getByRole("button", { name: "Pause clocks" }).click();
  await expect(slider).toHaveAccessibleName("Hours from paused time");
  await page.getByRole("button", { name: "Resume clocks" }).click();
  await expect(slider).toHaveAccessibleName("Hours from now");
  await page.getByRole("button", { name: "Reading preferences" }).click();
  await page.getByRole("button", { name: "Reduce motion" }).click();
  await page.keyboard.press("Escape");
  const moving = () =>
    page
      .locator("svg.flow")
      .evaluateAll(
        (art) =>
          art.flatMap((svg) => svg.getAnimations({ subtree: true })).length,
      );
  await expect.poll(moving).toBe(0);
  await page.getByRole("button", { name: "Reading preferences" }).click();
  await page.getByRole("button", { name: "Reduce motion" }).click();
  await page.keyboard.press("Escape");
  await expect.poll(moving).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(moving).toBe(0);
});

test("The globe turns by drag or keyboard and resets without changing slides", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const globe = page.locator(".hero canvas");
  await expect(globe).toBeVisible();
  await expect
    .poll(() => globe.evaluate((e: HTMLCanvasElement) => e.width))
    .toBeGreaterThan(300);
  // A canvas can change rasterisation backend. Compare the visible map,
  // allowing small differences in antialiasing between identical views.
  const frame = () =>
    globe.evaluate((e: HTMLCanvasElement) => {
      const sample = document.createElement("canvas");
      sample.width = sample.height = 72;
      const ctx = sample.getContext("2d")!;
      ctx.drawImage(e, 0, 0, 72, 72);
      return Array.from(ctx.getImageData(0, 0, 72, 72).data);
    });
  const home = await frame();
  const bounds = (await globe.boundingBox())!;
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width * 0.8,
    bounds.y + bounds.height * 0.6,
    { steps: 6 },
  );
  await page.mouse.up();
  const difference = async () =>
    (await frame()).reduce((sum, n, i) => sum + Math.abs(n - home[i]), 0) /
    home.length;
  await expect.poll(difference).toBeGreaterThan(5);
  await page.getByRole("button", { name: "Reset view of the globe" }).click();
  await expect.poll(difference).toBeLessThan(2);
  await globe.press("ArrowLeft");
  await expect.poll(difference).toBeGreaterThan(5);
  await globe.press("Home");
  await expect.poll(difference).toBeLessThan(2);

  // With motion enabled a drag settles back on both routes by itself.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".pointer-light")).toBeAttached();
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width * 0.25,
    bounds.y + bounds.height * 0.55,
    { steps: 6 },
  );
  await page.mouse.up();
  await expect.poll(difference).toBeGreaterThan(5);
  await expect.poll(difference, { timeout: 8500 }).toBeLessThan(2);
  await expect(page.locator(".hero").getByRole("status")).toContainText(
    "1 of 3",
  );
});
