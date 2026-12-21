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
      if (path === "/team" || path === "/sustainability")
        await page.getByRole("button", { name: "More about RGS" }).click();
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
  await page.locator('#main-nav a[href="/about"]').click();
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
