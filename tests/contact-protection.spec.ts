import { test, expect } from "@playwright/test";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { Resolver } from "node:dns/promises";
import { POST } from "../src/app/api/contact/route";
import { windowLimit } from "../src/lib/contact-burst";
import { sendOnce } from "../src/lib/contact-history";
import { assessEnquiry } from "../src/lib/contact-spam";
import { readMailSettings } from "../src/lib/contact-mail";
import { hasCapacity, reserveSend } from "../src/lib/contact-quota";

const now = Date.parse("2026-11-02T23:50:00Z");
const minute = 60_000;
const visitor = {
  email: "Visitor@example.org",
  message: "Can we discuss our marketing project?",
};
const secret = "local-test-secret";
const links =
  "https://one.example https://two.example https://three.example https://four.example";
const spam = "Buy backlinks today, click here now! " + links;

test("A visitor can keep or edit the draft after a filter decision", async ({
  page,
}) => {
  await page.route(
    "https://challenges.cloudflare.com/turnstile/v0/api.js*",
    (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body: 'window.turnstile={render(el,o){o.callback("mock");return "widget"},remove(){}}',
      }),
  );
  const responses: [number, string, string][] = [
    [409, "duplicate", "matching enquiry"],
    [409, "in_progress", "still in progress"],
    [429, "email_limit", "hourly limit"],
    [429, "burst", "wait a minute"],
    [422, "review", "repeated phrases"],
  ];
  let count = 0;
  await page.route("**/api/contact", (route) => {
    if (route.request().method() === "GET")
      return route.fulfill({ json: { available: true, siteKey: "test" } });
    const [status, error] = responses[count++];
    return route.fulfill({ status, json: { error } });
  });
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Write to us" });
  await form.getByLabel("Your name").fill("Visitor");
  await form.getByLabel("Email address").fill(visitor.email);
  const box = form.getByLabel("How can we help?");
  await box.fill(visitor.message);
  for (const [, , hint] of responses) {
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(form.getByRole("status")).toContainText(hint);
    await expect(box).toHaveValue(visitor.message);
    await expect(
      form.getByRole("button", { name: "Copy message" }),
    ).toBeVisible();
  }
  await box.fill("Can you help with a new site?");
  await expect(form.getByRole("status")).toBeEmpty();
  expect(count).toBe(5);
});

test("Fast autofill, portfolios, temporary addresses and genuine service keywords can pass", () => {
  for (const text of [
    "Please provide a proposal for SEO, logo design and paid ads.",
    "Our website gets messages offering free spins. Can you help?",
    "My portfolio and case studies are here. " + links,
    "I am applying for a role. Could you confirm the hours?",
  ]) {
    expect(
      assessEnquiry("QA.MaILinator.com", text, now - 120, now),
    ).toMatchObject({ blocked: false, fast: true, temporary: true });
  }
  expect(
    assessEnquiry("notmailinator.com", visitor.message, NaN, now),
  ).toMatchObject({ blocked: false, fast: false, temporary: false });
  expect(assessEnquiry("example.org", spam, now - 8000, now).blocked).toBe(
    true,
  );
  expect(
    assessEnquiry(
      "example.org",
      "Buy backlinks from us today. ".repeat(3) + links,
      NaN,
      now,
    ).blocked,
  ).toBe(true);
  expect(
    assessEnquiry("example.org", "Act now " + links, now - 6000, now).blocked,
  ).toBe(false);
  expect(
    assessEnquiry("example.org", "Act now " + links, now - 400, now).blocked,
  ).toBe(true);
  expect(
    assessEnquiry("yopmail.com", "Act now " + links, now - 6000, now).blocked,
  ).toBe(true);
});

test("Burst limits are sliding and already rejected requests do not consume other visitors’ slots", () => {
  const limit = windowLimit(2, 3, minute);
  expect(limit("a", now)).toBeNull();
  expect(limit("a", now + 1)).toBeNull();
  expect(limit("a", now + 2)).toBe("ip");
  expect(limit("b", now + 3)).toBeNull();
  expect(limit("c", now + 4)).toBe("total");
  expect(limit("a", now + minute)).toBeNull();
});

test("The production proxy rejects a local burst before parsing and leaves GETs and other users alone", async ({
  request,
}) => {
  const send = (address: string) =>
    request.post("/api/contact", {
      data: "invalid",
      headers: { "x-real-ip": address },
    });
  for (let i = 0; i < 20; i++)
    expect((await send("192.0.2.120")).status()).not.toBe(429);
  const refused = await send("192.0.2.120");
  expect(refused.status()).toBe(429);
  expect(refused.headers()["retry-after"]).toBe("60");
  expect(await refused.json()).toEqual({ error: "burst" });
  expect(
    (
      await request.get("/api/contact", {
        headers: { "x-real-ip": "192.0.2.120" },
      })
    ).status(),
  ).toBe(200);
  expect((await send("192.0.2.121")).status()).not.toBe(429);
});

test("A sender can retry after refusal, send distinct messages and reuse a template after 30 minutes", async ({}, info) => {
  const budget = { quotaDir: info.outputPath("history"), dailyLimit: 50 };
  await mkdir(budget.quotaDir, { recursive: true });
  let calls = 0;
  const send = (data: typeof visitor, offset: number) =>
    sendOnce(
      { ...budget },
      secret,
      data,
      async () => ++calls > 1,
      now + offset,
    );
  expect(await send(visitor, 0)).toBe("delivery");
  expect(await send(visitor, 1000)).toBe("sent");
  const repeat = {
    email: visitor.email.toLowerCase(),
    message: " Can WE   discuss our marketing project?\n",
  };
  expect(await send(repeat, 29 * minute)).toBe("duplicate");
  expect(
    await send({ ...visitor, email: "colleague@example.org" }, 29 * minute),
  ).toBe("sent");
  expect(await send(repeat, 31 * minute)).toBe("sent");
  expect(
    await send({ ...visitor, message: "Another genuine request" }, 32 * minute),
  ).toBe("email_limit");
  expect(calls).toBe(4);
  expect(
    await send({ ...visitor, message: "Another genuine request" }, 60 * minute),
  ).toBe("sent");
  const files = await readdir(budget.quotaDir);
  expect(files.filter((f) => f.startsWith("rgs-contact-"))).toHaveLength(5);
  expect(files.join(" ")).not.toMatch(/visitor|marketing|example\.org/i);
  expect(files.some((f) => f.includes(String(now) + "-"))).toBe(false);
});

test("Concurrent identical submissions and ambiguous retries consume one slot", async ({}, info) => {
  const budget = { quotaDir: info.outputPath("parallel"), dailyLimit: 50 };
  await mkdir(budget.quotaDir, { recursive: true });
  let sends = 0;
  const send = () =>
    sendOnce(budget, secret, visitor, async () => {
      sends++;
      throw Error("timeout");
    });
  const results = await Promise.all(Array.from({ length: 10 }, send));
  expect(results.filter((r) => r === "delivery")).toHaveLength(1);
  expect(
    results.every((r) => ["in_progress", "duplicate", "delivery"].includes(r)),
  ).toBe(true);
  expect(await send()).toBe("duplicate");
  expect(sends).toBe(1);
});

test("Raising the UTC cap preserves old slots, refuses over 50 and resets the next day", async ({}, info) => {
  const budget = { quotaDir: info.outputPath("daily"), dailyLimit: 50 };
  await mkdir(budget.quotaDir, { recursive: true });
  for (let i = 0; i < 10; i++)
    expect(await reserveSend({ ...budget, dailyLimit: 10 })).toBe(true);
  expect(await hasCapacity(budget)).toBe(true);
  const sent = await Promise.all(
    Array.from({ length: 45 }, () => reserveSend(budget)),
  );
  expect(sent.filter(Boolean)).toHaveLength(40);
  expect(await hasCapacity(budget)).toBe(false);
  expect(await reserveSend(budget, new Date(Date.now() + 86400000))).toBe(true);
});

test("High risk and duplicate submissions are stopped before Brevo, with anonymous counts only", async ({}, info) => {
  const env = process.env,
    fetchOriginal = globalThis.fetch,
    lookup = Resolver.prototype.resolveMx;
  const dir = info.outputPath("checks"),
    origin = "https://contact.example.test";
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "rgs-events-2001-01-01"), "1 sent\n");
  let sends = 0,
    lookups = 0;
  try {
    process.env = {
      ...env,
      CONTACT_ORIGIN: origin,
      TURNSTILE_SITE_KEY: "widget",
      TURNSTILE_SECRET_KEY: secret,
      CONTACT_QUOTA_DIR: dir,
      CONTACT_DAILY_LIMIT: "50",
      BREVO_API_KEY: "fake-key-for-testing-only",
      CONTACT_TO: "hello@example.org",
      BREVO_SENDER_EMAIL: "form@example.org",
    };
    expect(readMailSettings()?.dailyLimit).toBe(50);
    process.env.CONTACT_DAILY_LIMIT = "51";
    expect(readMailSettings()).toBeUndefined();
    process.env.CONTACT_DAILY_LIMIT = "50";
    Resolver.prototype.resolveMx = async () => {
      lookups++;
      return [{ exchange: "mail.example.org", priority: 0 }];
    };
    globalThis.fetch = async (url) => {
      if (String(url).includes("challenges.cloudflare.com"))
        return Response.json({
          success: true,
          hostname: "contact.example.test",
          action: "contact",
          challenge_ts: new Date().toISOString(),
        });
      sends++;
      return Response.json({ messageId: "example" }, { status: 201 });
    };
    const submit = (
      message: string,
      email = visitor.email,
      ip = "192.0.2.90",
    ) =>
      POST(
        new Request(origin + "/api/contact", {
          method: "POST",
          headers: {
            host: "contact.example.test",
            origin,
            "content-type": "application/json",
            "x-real-ip": ip,
          },
          body: JSON.stringify({
            email,
            message,
            website: "",
            name: "Test Visitor",
            topic: "General enquiry",
            turnstileToken: "test-token",
          }),
        }),
      );
    expect(await (await submit(spam, "someone@yopmail.com")).json()).toEqual({
      error: "review",
    });
    expect(lookups).toBe(0);
    expect((await submit(visitor.message)).status).toBe(200);
    expect((await submit(visitor.message)).status).toBe(409);
    expect((await submit("A different message")).status).toBe(200);
    expect((await submit("Can we schedule a meeting?")).status).toBe(200);
    expect(
      await (
        await submit("Can I have more details?", visitor.email, "192.0.2.91")
      ).json(),
    ).toEqual({ error: "email_limit" });
    expect(sends).toBe(3);
    const files = await readdir(dir);
    const log = await readFile(
      join(
        dir,
        files.find((name) => name.startsWith("rgs-events-"))!,
      ),
      "utf8",
    );
    expect(log).toContain("1 disposable_signal");
    expect(log).toContain("1 fast_signal");
    expect(log).toContain("1 spam");
    expect(log).toContain("1 duplicate");
    expect(log).toContain("1 email_limit");
    expect(log).not.toMatch(
      /example|192\.0|visitor|test-token|backlinks|marketing|@/i,
    );
    expect(files).not.toContain("rgs-events-2001-01-01");
    expect(
      files.filter((name) => name.startsWith("rgs-contact-")),
    ).toHaveLength(3);
  } finally {
    process.env = env;
    globalThis.fetch = fetchOriginal;
    Resolver.prototype.resolveMx = lookup;
  }
});
