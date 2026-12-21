import { test, expect, type Page } from "@playwright/test";

async function expectPageStart(page: Page, path: string) {
  await expect(page).toHaveURL(path);
  const heading = page.locator("h1");
  await expect(heading).toBeVisible();
  // Wait for the first paint after the destination has replaced any loading UI.
  const y = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        requestAnimationFrame(() =>
          requestAnimationFrame(() => resolve(window.scrollY)),
        );
      }),
  );
  expect(y, path).toBe(0);
  await expect(heading).toBeInViewport();
  await expect(page.locator("header")).toHaveAttribute("data-compact", "false");
}

for (const mobile of [false, true]) {
  test(`${mobile ? "Mobile" : "Desktop"} menu opens every destination at the hero`, async ({
    page,
  }) => {
    await page.setViewportSize(
      mobile ? { width: 390, height: 844 } : { width: 1366, height: 800 },
    );
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const routes = [
      "/insights",
      "/careers",
      "/contact",
      "/",
      "/about",
      "/services",
      "/services/admissions-support",
      "/services/business-process-outsourcing",
      "/team",
      "/sustainability",
      "/products/empsure",
      "/",
      "/",
    ];
    for (const [i, path] of routes.entries()) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        i % 2 ? 300 : 1750,
      );
      await expect(page.locator("header")).toHaveAttribute(
        "data-compact",
        "true",
      );
      if (mobile) await page.getByRole("button", { name: "Open menu" }).click();
      if (path.startsWith("/services"))
        await page.locator(".services-nav button").click();
      if (["/about", "/team", "/sustainability"].includes(path))
        await page
          .getByRole("button", { name: "About us", exact: true })
          .click();
      if (path.startsWith("/products"))
        await page.getByRole("button", { name: "Products" }).click();
      const menu =
        path === "/contact" && !mobile ? ".header-actions" : "#main-nav";
      await page.locator(menu + ' a[href="' + path + '"]').click();
      await expectPageStart(page, path);
    }
  });
}

test("Section links, browser history and returning to the top from the logo", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('.hero a[href="#services"]').click();
  await expect(page).toHaveURL("/#services");
  const section = page.locator("#services");
  await expect(section).toBeInViewport();
  const before = await page.evaluate(() => window.scrollY);
  expect(before).toBeGreaterThan(500);
  await page.getByRole("button", { name: "About us", exact: true }).click();
  await page.getByRole("link", { name: "Discover RGS" }).click();
  await expectPageStart(page, "/about");
  await page.goBack();
  await expect(page).toHaveURL("/#services");
  await expect(section).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before);
  await page.goForward();
  await expectPageStart(page, "/about");
  await page.locator('a[href="#perspective"]').click();
  await expect(page.locator("#perspective")).toBeInViewport();
  await page.locator(".header .logo").click();
  await expectPageStart(page, "/");
  await page.locator('.hero a[href="#services"]').click();
  await expect(section).toBeInViewport();
  await page.locator(".header .logo").click();
  await expectPageStart(page, "/");
});

test("About us has one toggle for its label and chevron", async ({ page }) => {
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    if (width === 390)
      await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("navigation", { name: "Main", exact: true });
    const toggle = nav.getByRole("button", { name: "About us", exact: true });
    await expect(
      nav.getByRole("link", { name: "About us", exact: true }),
    ).toHaveCount(0);
    await toggle.click({ position: { x: 18, y: 22 } });
    await expect(page).toHaveURL("/");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(nav.locator("#company-list a")).toHaveText([
      "Discover RGS",
      "Our team",
      "Sustainability",
    ]);
    await toggle.locator("svg").click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.locator("svg").click();
    const discover = nav.getByRole("link", { name: "Discover RGS" });
    await expect(discover).toHaveAttribute("href", "/about");
    await discover.click();
    await expectPageStart(page, "/about");
    if (width === 390)
      await page.getByRole("button", { name: "Open menu" }).click();
    await expect(toggle).toHaveAttribute("data-active", "true");
    await toggle.press("Enter");
    await expect(discover).toHaveAttribute("aria-current", "page");
  }
});

for (const width of [1366, 390]) {
  test(`Studio login opens at the top after navigation, repeat visits and reload at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 768 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const login = page.locator('footer a[href="/studio"]');
    for (let visit = 0; visit < 2; visit++) {
      await page.evaluate(() =>
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "instant",
        }),
      );
      await expect(page.locator("header")).toHaveAttribute(
        "data-compact",
        "true",
      );
      await Promise.all([page.waitForEvent("load"), login.click()]);
      await expect(page.locator("h1")).toHaveCount(1);
      await expectPageStart(page, "/studio");
    }
    // Restoration can run after pageshow on a fast reload with cached scripts.
    await expect
      .poll(() => page.evaluate(() => history.scrollRestoration))
      .toBe("manual");
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await expect(page.locator("header")).toHaveAttribute(
      "data-compact",
      "true",
    );
    await page.reload({ waitUntil: "networkidle" });
    await expectPageStart(page, "/studio");
    const secret = page.getByLabel("Password", { exact: true });
    await secret.fill("sample only");
    await page.getByRole("button", { name: "Show password" }).click();
    await expect(secret).toHaveAttribute("type", "text");
    await page.getByRole("button", { name: "Hide password" }).press("Enter");
    await expect(secret).toHaveAttribute("type", "password");
    await expect(secret).toHaveValue("sample only");
    await page.getByText("Need help signing in?").click();
    await expect(
      page.getByText(/contact your RGS website administrator/),
    ).toBeVisible();
    await page.locator("header a.logo").click();
    await expectPageStart(page, "/");
    await expect
      .poll(() => page.evaluate(() => history.scrollRestoration))
      .toBe("auto");
  });
}
