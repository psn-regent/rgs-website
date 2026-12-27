import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { services } from "../src/content/services";
import { pages, site } from "../src/content/site";
import { articles } from "../src/content/articles";
import { parseOpenings } from "../src/lib/vacancies";
import { readFeed } from "../src/lib/empsure";
const paths = [
  "/",
  ...Object.keys(pages).map((k) => "/" + k),
  ...services.map((s) => "/services/" + s.slug),
  ...articles.map((a) => "/insights/" + a.slug),
];

test("Public pages, canonical metadata, links and WCAG rules", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).not.toContain("/studio");
  const titles = new Set<string>();
  const targets = new Set<string>();
  const linksByPage = new Map<string, string[]>();
  for (const path of paths) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const title = await page.title();
    expect(titles.has(title), title).toBeFalsy();
    titles.add(title);

    expect(xml).toContain("<loc>" + site.origin + path + "</loc>");
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    expect(
      new URL(
        (await page.locator('link[rel="canonical"]').getAttribute("href"))!,
      ).href,
    ).toBe(site.origin + path);
    expect(
      (await page.locator('meta[name="description"]').getAttribute("content"))
        ?.length,
    ).toBeGreaterThan(40);

    const { ids, links } = await page.evaluate(() => ({
      ids: Array.from(document.querySelectorAll("[id]"), (node) => node.id),
      links: Array.from(document.links, (a) => new URL(a.href))
        .filter((url) => url.origin === location.origin)
        .map((url) => url.pathname + decodeURIComponent(url.hash)),
    }));
    targets.add(path);
    for (const id of ids) targets.add(path + "#" + id);
    linksByPage.set(path, links);
    const axe = await new AxeBuilder({ page })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag2aaa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
      ])
      .analyze();
    for (const rule of axe.violations)
      errors.push(
        path +
          " " +
          rule.id +
          " " +
          rule.nodes
            .slice(0, 3)
            .map((n) => n.target.join(",") + " " + n.failureSummary)
            .join(" "),
      );
  }
  // A fragment on a cross-page link belongs to the destination document.
  for (const [source, links] of linksByPage) {
    expect
      .soft(
        links.filter((link) => !targets.has(link)),
        source,
      )
      .toEqual([]);
  }
  expect(errors).toEqual([]);
});

test("Page sections fill at least one screen and longer content flows normally", async ({
  page,
}) => {
  for (const path of [...paths, "/missing-page"]) {
    await page.goto(path);
    await expect(page.locator("main h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      const issues = await page.evaluate(() => {
        const sections = document.querySelectorAll<HTMLElement>(
          "main > section, main .section, .service-page > section, main > article > div",
        );
        return Array.from(sections)
          .filter((el) => el.offsetHeight < innerHeight)
          .map((el) => [el.id || el.className, el.offsetHeight]);
      });
      expect.soft(issues, path + " at " + width).toEqual([]);
      if (path === "/") {
        const list = page.locator("#services");
        const last = list.locator(".service-band").last();
        const box = (await list.boundingBox())!;
        const row = (await last.boundingBox())!;
        expect(box.height).toBeGreaterThan(height);
        expect(row.y + row.height).toBeLessThanOrEqual(box.y + box.height);
      }
    }
  }
});

test("Short sections are centred below the visible header and the footer stays content-sized", async ({
  page,
}) => {
  const expectCentred = async (selector: string) => {
    await expect
      .poll(() =>
        page.locator(selector).evaluateAll((items) => {
          const boxes = items.map((el) => el.getBoundingClientRect());
          const header = document
            .querySelector(".header-in")!
            .getBoundingClientRect();
          const above = Math.min(...boxes.map((b) => b.top)) - header.bottom;
          const below = innerHeight - Math.max(...boxes.map((b) => b.bottom));
          return Math.abs(above - below);
        }),
      )
      .toBeLessThan(3);
  };
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/insights");
    await page.evaluate(() => document.fonts.ready);
    await expectCentred(".inner-head > .wrap");
    await page
      .locator(".enquire")
      .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    await expectCentred(".enquire > .wrap");
    if (width === 1440) {
      for (const selector of [".time-bridge", ".footer-directory"]) {
        const box = (await page.locator(selector).boundingBox())!;
        expect(box.height).toBeLessThan(height);
      }
    }
    await page.goto("/services/digital-learning#ukcbc");
    await expectCentred("#ukcbc > [data-reveal]");
  }
});

test("320px reflow and text spacing", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const path of paths) {
    await page.goto(path);
    for (const zoom of [false, true]) {
      const issue = await page.evaluate((zoom) => {
        for (const c of ["large", "spacious", "contrast"])
          document.documentElement.classList.toggle(c, zoom);
        return document.documentElement.scrollWidth > window.innerWidth
          ? Array.from(document.querySelectorAll("main *,header *,footer *"))
              .filter(
                (e) =>
                  e.getBoundingClientRect().right > innerWidth + 1 &&
                  !e.closest(".scene"),
              )
              .map((e) => e.tagName + "." + e.className)
              .slice(0, 4)
          : [];
      }, zoom);
      expect.soft(issue, path + " enlarged " + zoom).toEqual([]);
    }
  }
});
test("Keyboard, carousel, mobile menu, preferences and contact handover", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          document.documentElement.dataset.copied = text;
        },
      },
    });
  });
  await page.route("**/api/contact", (route) =>
    route.fulfill({ json: { available: false } }),
  );
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const next = page.getByRole("button", { name: "Next slide" });
  await next.click();
  await expect(page.locator("h1")).toContainText("enrolment");
  await next.click();
  await expect(page.locator("h1")).toHaveText("From first click to daily use.");
  await next.click();
  await expect(page.locator("h1")).toContainText("business");
  await page.getByRole("button", { name: "Reading preferences" }).click();
  await page.getByRole("button", { name: "Reduce motion" }).click();
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/still/);
  await page.setViewportSize({ width: 390, height: 844 });
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const servicesMenu = page.getByRole("button", {
    name: "Services",
    exact: true,
  });
  await servicesMenu.click();
  await page.keyboard.press("Escape");
  await expect(servicesMenu).toBeFocused();
  await servicesMenu.click();
  await page.locator("#service-list").getByText("Admissions support").click();
  await page.getByText("Can we keep admissions decisions in-house?").click();
  await expect(page.locator("details[open]")).toHaveCount(1);
  await page.getByText("Talk to our team").click();
  await expect(page.getByLabel("Your topic")).toHaveValue("Admissions support");
  const form = page.getByRole("form", { name: "Write to us" });
  await expect(form.getByRole("status")).toContainText(
    "Sending paused. Email hello@rgsin.com.",
  );
  await expect(
    form.getByRole("button", { name: "Send message" }),
  ).toBeDisabled();
  await expect(form.getByRole("button", { name: "Copy message" })).toHaveCount(
    0,
  );
  await page.getByLabel("How can we help?").fill("Two intakes & one team");
  await expect(page.locator(".compose a[href^='mailto:']")).toHaveCount(0);
  await page.getByText("Copy message").click();
  await expect(page.getByRole("main").getByRole("status")).toContainText(
    "Message copied",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-copied",
    /Admissions support[\s\S]*Two intakes & one team/,
  );
});
test("EmpSure accepts only approved and unfilled current roles, rejects private payloads", () => {
  const job = {
    id: 1,
    title: "Sample",
    location: "Kochi",
    description: "Example",
    closing: "2027-04-12",
    places: 2,
    filled: 1,
    status: "Open",
    published: true,
  };
  const jobs = [
    job,
    { ...job, id: 2, published: false },
    { ...job, id: 3, filled: 2 },
    { ...job, id: 4, status: "Paused" },
    { ...job, id: 5, closing: "2027-04-11" },
    { ...job, id: 6, status: "Closed" },
  ];
  expect(parseOpenings({ jobs }, "2027-04-12").map((j) => j.id)).toEqual([1]);
  expect(() => parseOpenings({ jobs: [job, job] })).toThrow();
  expect(() => parseOpenings({ jobs, candidates: [] })).toThrow();
  expect(() => parseOpenings({ jobs: [{ ...job, staff: [] }] })).toThrow();
});

test("All accordion panels close their predecessor with mouse and keyboard", async ({
  page,
}) => {
  for (const path of [
    "/",
    "/team",
    "/sustainability",
    "/about",
    "/careers",
    "/contact",
    "/products/empsure",
    ...services.map((s) => "/services/" + s.slug),
  ]) {
    await page.goto(path);
    const items = page.locator("main details");
    await expect(items.nth(1), path).toBeAttached();
    const opened = page.locator("main details[open]");
    expect(await opened.count()).toBeLessThanOrEqual(1);
    for (let index = 0; index < (await items.count()); index++) {
      const item = items.nth(index);
      if ((await item.getAttribute("open")) === null) {
        const toggle = item.locator("summary");
        if (index % 2 === 0) await toggle.click();
        else await toggle.press("Space");
      }
      await expect(item).toHaveJSProperty("open", true);
      await expect(opened, path).toHaveCount(1);
    }
  }
});
test("Service visitors reach industry-neutral pages from old URLs", async ({
  page,
  request,
}) => {
  for (const [oldUrl, newUrl] of [
    ["student-records", "data-management"],
    ["campus-support", "customer-support"],
  ]) {
    const redirect = await request.get("/services/" + oldUrl, {
      maxRedirects: 0,
    });
    expect(redirect.status()).toBe(308);
    expect(redirect.headers().location).toContain("/services/" + newUrl);
  }
  await page.goto("/");
  await page.locator(".services-nav button").click();
  const widths = await page
    .locator(".mega-item")
    .evaluateAll((items) =>
      items.map((n) => Math.round(n.getBoundingClientRect().width)),
    );
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
  const general = services.filter(
    (s) =>
      ![
        "student-management-systems",
        "digital-learning",
        "admissions-support",
      ].includes(s.slug),
  );
  expect(general).toHaveLength(6);
  for (const service of general) {
    await page.goto("/services/" + service.slug);
    // The named client example can describe a college. All other copy,
    // including the service schema and questions, must work across sectors.
    const generalCopy = await page.locator("main").evaluate((main) => {
      const copy = main.cloneNode(true) as HTMLElement;
      copy.querySelector("section#ukcbc")?.remove();
      return copy.textContent;
    });
    expect(generalCopy, service.name).not.toMatch(
      /\b(UKCBC|(student|college|campus|university|admissions|teaching|tuition|classroom|enrolment|tutor)s?)\b/i,
    );
  }
});

test("EmpSure requests a fresh snapshot and removes a role as soon as the portal closes it", async () => {
  const url = "https://portal.rgsin.com/api/public/rgs-vacancies";
  const env = { EMPSURE_FEED_TOKEN: "j".repeat(64) };
  const job = {
    id: 12,
    title: "Writer",
    location: "Remote",
    description: "Public description",
    closing: null,
    places: 1,
    filled: 0,
    status: "Open",
    published: true,
  };
  const request: typeof fetch = async (_url, init) => {
    expect(_url).toBe(url);
    expect(init?.cache).toBe("no-store");
    expect(init?.redirect).toBe("error");
    expect(new Headers(init?.headers).get("authorization")).toBe(
      "Bearer " + env.EMPSURE_FEED_TOKEN,
    );
    return Response.json({ jobs: [job] });
  };
  const read = () => readFeed("jobs", parseOpenings, request, env);
  expect(await read()).toEqual([
    {
      id: 12,
      title: job.title,
      location: job.location,
      description: job.description,
      closing: null,
    },
  ]);
  job.status = "Closed";
  expect(await read()).toEqual([]);
  job.status = "Open";
  job.published = false;
  expect(await read()).toEqual([]);
  const failed: typeof fetch = async () => new Response(null, { status: 503 });
  expect(await readFeed("jobs", parseOpenings, failed, env)).toBeNull();
  expect(
    await readFeed(
      "jobs",
      parseOpenings,
      async () =>
        Response.json({ jobs: [{ ...job, privateNotes: "Internal only" }] }),
      env,
    ),
  ).toBeNull();
  for (const endpoint of [
    "http://portal.example",
    "https://user:password@portal.example",
    url + "?token=no",
  ]) {
    expect(
      await readFeed("jobs", parseOpenings, request, {
        ...env,
        EMPSURE_PUBLIC_JOBS_URL: endpoint,
      }),
    ).toBeNull();
  }
});
