import { test, expect, type Locator } from "@playwright/test";

test("The statement after services reveals in both directions and releases into the next section", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const statement = page.locator("#services + #service-statement");
  const panel = statement.locator(":scope > div");
  const start = statement.locator("h2 span").first();
  const end = statement.locator("em span").last();
  const light = statement.locator("path[stroke-linecap='round']");
  const position = () =>
    light.evaluate((el) => getComputedStyle(el).strokeDashoffset);
  const colour = (word: Locator) =>
    word.evaluate((el) => getComputedStyle(el).color);
  const seek = (fraction: number) =>
    statement.evaluate(async (el, fraction) => {
      const distance = el.clientHeight - el.firstElementChild!.clientHeight;
      window.scrollTo({
        top: scrollY + el.getBoundingClientRect().top + distance * fraction,
        behavior: "instant",
      });
      // Scroll events flush on the next paint, including after a resize.
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
    }, fraction);

  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(panel).toHaveCSS("position", "sticky");
    expect(
      await statement.evaluate(
        (el) => el.clientHeight - el.firstElementChild!.clientHeight,
      ),
    ).toBeCloseTo(800 * 1.68, 0);
    await seek(0.1);
    const initial = await position();
    await expect(light).toHaveCSS("animation-name", "none");
    await expect(page.locator("header")).toHaveAttribute("data-tone", "dark");
    const muted = await colour(end);
    const bright = await colour(start);
    expect(muted).not.toBe(bright);
    await seek(0.55);
    expect(await position()).not.toBe(initial);
    await expect
      .poll(() => colour(statement.locator("p span").first()))
      .toBe(bright);
    expect(await colour(end)).toBe(muted);
    await seek(0.99);
    await expect.poll(() => colour(end)).not.toBe(muted);
    expect((await panel.boundingBox())!.y).toBeCloseTo(0, 0);
    await seek(0.1);
    expect(await position()).toBe(initial);
    await expect.poll(() => colour(end)).toBe(muted);
    // Release the pin and bring the following section to the top.
    await statement.evaluate((el) =>
      window.scrollBy({
        top: el.getBoundingClientRect().bottom,
        behavior: "instant",
      }),
    );
    await expect(page.getByText("Working across time zones")).toBeInViewport();
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(panel).toHaveCSS("position", "relative");
  await expect(statement).not.toHaveAttribute("data-pinned");
  expect((await statement.boundingBox())!.height).toEqual(
    (await panel.boundingBox())!.height,
  );
  expect(await colour(end)).toBe(await colour(statement.locator("em")));
});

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

test("The nine service icons animate in place on hover or keyboard focus and respect reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".pointer-light")).toBeAttached();
  const rows = page.locator("#services .service-band a");
  await expect(rows).toHaveCount(9);
  for (const row of await rows.all()) {
    await page.mouse.move(5, 150);
    await row.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    const art = row.locator("img");
    await art.evaluate((img: HTMLImageElement) => img.decode());
    await row.hover();
    const layer = row.locator("canvas");
    await expect(layer).toBeVisible();
    await expect(row.locator(".glass")).toHaveCSS("transform", "none");
    expect(
      await layer.evaluate((el: HTMLCanvasElement) => {
        const icon = el.parentElement!.querySelector("img")!;
        return (
          el.width === icon.naturalWidth &&
          el.clientWidth === icon.clientWidth &&
          el.clientHeight === icon.clientHeight
        );
      }),
    ).toBe(true);
  }
  await expect(page.locator(".service-band canvas:visible")).toHaveCount(0);
  await page.mouse.move(5, 150);
  await rows.nth(7).focus();
  await page.keyboard.press("Tab");
  await expect(rows.last()).toBeFocused();
  await expect(rows.last().locator("canvas")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".pointer-light")).toHaveCount(0);
  await rows.first().hover();
  await expect(page.locator(".service-band canvas:visible")).toHaveCount(0);
});

test("The service catalogue animates each illustration and its detail example reuses the same artwork", async ({
  page,
}) => {
  await page.goto("/services");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".pointer-light")).toBeAttached();
  const catalogue = page.locator(".catalogue-item");
  await expect(catalogue).toHaveCount(9);
  const services = new Map<string, string>();
  for (const item of await catalogue.all()) {
    const art = item.locator("[data-art]");
    services.set(
      (await item.getAttribute("id"))!,
      (await art.getAttribute("data-art"))!,
    );
    await page.mouse.move(5, 150);
    await item.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await art.locator("img").evaluate((img: HTMLImageElement) => img.decode());
    await item.locator("h2").hover();
    await expect(art.locator("canvas")).toBeVisible();
  }
  expect(new Set(services.values()).size).toBe(9);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [slug, image] of services) {
    await page.goto("/services/" + slug + "#example");
    const art = page.locator("main #example [data-art]");
    await expect(art).toHaveCount(1);
    await expect(art).toBeInViewport();
    await expect(art).toHaveAttribute("data-art", image);
    await art.hover();
    await expect(art.locator("canvas")).toBeHidden();
  }
});

test.describe("Service illustrations on touchscreens", () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 775 } });

  test("A tap plays the whole gesture on a standalone illustration", async ({
    page,
  }) => {
    await page.goto("/services/web-development#example");
    const art = page.locator("main #example [data-art]");
    await expect(art).toBeInViewport();
    await art.locator("img").evaluate((img: HTMLImageElement) => img.decode());
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator(".pointer-light")).toBeAttached();
    await art.tap();
    const layer = art.locator("canvas");
    await expect(layer).toBeVisible();
    await expect(layer).toBeHidden();
    await expect(page).toHaveURL(/web-development#example$/);
  });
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
    const count = slug === "admissions-support" ? 6 : 4;
    await expect(buttons).toHaveCount(count);
    const panels = page.locator(".stage-caption > div");
    for (let i = 0; i < count; i++) {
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

test("The main menu gleam follows the rounded highlight and leaves no bottom streak", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const nav = page.locator("#main-nav");
  const services = nav.getByRole("button", { name: "Services", exact: true });
  await expect(services).toBeEnabled();
  for (const item of [services, nav.getByRole("link", { name: "Insights" })]) {
    await item.hover();
    const highlight = item.locator(".nav-highlight");
    await expect(highlight).toBeVisible();
    const rim = await highlight.evaluate((el) => {
      const shine = getComputedStyle(el, "::before");
      return {
        animation: shine.animationName,
        passes: shine.animationIterationCount,
        mask: shine.maskComposite,
        inset: shine.inset,
        radius: shine.borderRadius,
        highlightRadius: getComputedStyle(el).borderRadius,
        bottomLine: getComputedStyle(el.parentElement!, "::before").content,
      };
    });
    expect(rim.animation).toBe("edge-gleam");
    expect(rim.passes).toBe("1");
    expect(rim.mask).toContain("exclude");
    expect(rim.inset).toBe("0px");
    expect(rim.radius).toBe(rim.highlightRadius);
    expect(rim.radius).not.toBe("0px");
    expect(rim.bottomLine).toBe("none");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await services.hover();
  await expect(services.locator(".nav-highlight")).toBeVisible();
  expect(
    await services
      .locator(".nav-highlight")
      .evaluate((el) => getComputedStyle(el, "::before").animationName),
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

test("Accordion answers move smoothly through the last part of opening and closing", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const [path, selector] of [
    ["/services/business-process-outsourcing", ".questions details"],
    ["/about", ".worked-example"],
    ["/products/empsure", ".product-areas details"],
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("[data-arrival]")).toBeHidden();
    const item = page.locator(selector).first();
    await item.locator("summary").focus();
    // Sample both directions midway and just before completion. Stretch
    // time and start at the sample point so slow CI frames cannot skip it.
    const samples = await item.evaluate(async (el) => {
      const height = () => el.getBoundingClientRect().height;
      const results = [];
      for (const fraction of [0.5, 0.5, 0.99, 0.99]) {
        const style = document.createElement("style");
        style.textContent = `details[name]::details-content {
          transition-duration: 1000s !important;
          transition-delay: -${1000 * fraction}s !important;
          transition-timing-function: linear !important;
        }`;
        document.head.append(style);
        const before = height();
        el.querySelector("summary")!.click();
        // Chrome resolves the native disclosure's new visibility on the next frame.
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        const during = height();
        style.textContent =
          "details[name]::details-content { transition: none !important; }";
        const after = height();
        style.remove();
        results.push({ fraction, before, during, after });
      }
      return results;
    });
    for (const { fraction, before, during, after } of samples) {
      expect(Math.abs(after - before), path).toBeGreaterThan(10);
      expect((during - before) / (after - before), path).toBeCloseTo(
        fraction,
        2,
      );
    }
  }
});
