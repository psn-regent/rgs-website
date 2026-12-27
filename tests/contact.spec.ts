import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { acceptsMail, readMailSettings } from "../src/lib/contact-mail";
import { hasCapacity, reserveSend } from "../src/lib/contact-quota";
import { Resolver } from "node:dns/promises";
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { GET, POST } from "../src/app/api/contact/route";

const enquiry = {
  name: "Website Test",
  email: "visitor@example.org",
  topic: "General enquiry",
  message: "Can we discuss a new website?",
  website: "",
};

const script = "https://challenges.cloudflare.com/turnstile/v0/api.js*";
const available = { available: true, siteKey: "widget-public" };

test("A blocked challenge keeps the draft and offers an email fallback", async ({
  page,
}) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({ json: available }),
  );
  let blockDownload!: () => void;
  const drafted = new Promise<void>((resolve) => (blockDownload = resolve));
  await page.route(script, (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `window.turnstile = {
        render(element, options) { options.callback("retry-token"); return "widget"; },
        remove() {}
      };`,
    }),
  );
  await page.route(
    script,
    async (route) => {
      await drafted;
      await route.abort();
    },
    { times: 1 },
  );
  await page.goto("/contact", { waitUntil: "domcontentloaded" });
  const form = page.getByRole("form", { name: "Write to us" });
  await form.getByLabel("How can we help?").fill(enquiry.message);
  blockDownload();
  await expect(form.getByRole("alert")).toContainText("spam check");
  await expect(
    form.getByRole("button", { name: "Send message" }),
  ).toBeDisabled();
  await expect(
    form.getByRole("button", { name: "Copy message" }),
  ).toBeVisible();
  await form.getByRole("button", { name: "Retry spam check" }).click();
  await expect(
    form.getByRole("button", { name: "Send message" }),
  ).toBeEnabled();
  await expect(form.getByLabel("How can we help?")).toHaveValue(
    enquiry.message,
  );
});

test("The contact form validates input, keeps failed messages and clears a confirmed send", async ({
  page,
}) => {
  const posts: unknown[] = [];
  await page.route(script, (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `let attempt = 0;
      window.turnstile = {
        render(element, options) {
          if (options.action !== 'contact' || options.sitekey !== 'widget-public') throw Error();
          attempt++;
          if (attempt === 1) options["expired-callback"]();
          else options.callback("token-" + attempt);
          return "widget-" + attempt;
        },
        remove() {}
      };`,
    }),
  );
  await page.route("**/api/contact", async (route) => {
    if (route.request().method() === "GET")
      return route.fulfill({ json: available });
    posts.push(route.request().postDataJSON());
    if (posts.length === 1)
      return route.fulfill({ status: 422, json: { error: "domain" } });
    if (posts.length === 2)
      return route.fulfill({ status: 502, json: { error: "delivery" } });
    return route.fulfill({ json: { sent: true } });
  });
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Write to us" });
  const send = form.getByRole("button", { name: "Send message" });
  const message = form.getByLabel("How can we help?");
  const email = form.getByLabel("Email address");
  const name = form.getByLabel("Your name");
  const status = form.getByRole("status");
  await expect(send).toBeDisabled();
  await form.getByRole("button", { name: "Retry spam check" }).click();
  await expect(send).toBeEnabled();
  const copy = form.getByRole("button", { name: "Copy message" });
  await expect(
    form.getByText(/sending paused|copy your message|protected by cloudflare/i),
  ).toHaveCount(0);
  await expect(copy).toHaveCount(0);
  await send.click();
  await expect(name).toBeFocused();
  await name.fill(enquiry.name);
  await email.fill("no-domain");
  await send.click();
  await expect(email).toBeFocused();
  await email.fill(enquiry.email);
  await form
    .getByRole("button", { name: "Use a starter template" })
    .press("Enter");
  await expect(form.locator(".starter-list button")).toHaveCount(4);
  const axe = await new AxeBuilder({ page })
    .include(".compose")
    .withTags(["wcag2a", "wcag2aa", "wcag2aaa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
  await form.getByRole("button", { name: "Plan a project" }).press("Enter");
  await send.click();
  await expect(status).toContainText("brackets");
  expect(posts).toHaveLength(0);
  await message.fill(enquiry.message);
  await expect(copy).toHaveCount(0);
  await send.click();
  await expect(status).toContainText("mail service");
  await expect(copy).toHaveCount(0);
  await expect(email).toHaveValue(enquiry.email);
  await email.fill("other@example.org");
  await send.click();
  await expect(status).toContainText("try again");
  await expect(message).toHaveValue(enquiry.message);
  await expect(
    form.getByRole("button", { name: "Copy message" }),
  ).toBeVisible();
  await send.click();
  await expect(status).toContainText("Message sent");
  await expect(copy).toHaveCount(0);
  await expect(message).toHaveValue("");
  await expect(name).toHaveValue("");
  await expect(email).toHaveValue("");
  expect(posts).toEqual([
    { ...enquiry, turnstileToken: "token-2" },
    { ...enquiry, email: "other@example.org", turnstileToken: "token-3" },
    { ...enquiry, email: "other@example.org", turnstileToken: "token-4" },
  ]);
  expect(new URL(page.url()).search).toBe("");
});

test("Contact endpoint rejects invalid requests before mail delivery", async ({
  request,
  baseURL,
}) => {
  const url = "/api/contact";
  const headers = { Origin: baseURL! };
  const config = await request.get(url);
  expect(Object.keys(await config.json())).toEqual(["available"]);
  expect(config.headers()["cache-control"]).toContain("no-store");
  const cross = await request.post(url, {
    headers: { Origin: "https://unrelated.invalid" },
    data: enquiry,
  });
  expect(cross.status()).toBe(403);
  expect((await request.post(url, { headers, data: "text" })).status()).toBe(
    415,
  );
  for (const change of [
    { name: "  " },
    { name: "Test\nCc: bad" },
    { email: "not-an-address" },
    { email: enquiry.email + "\r\nBcc: other@example.net" },
    { topic: "Custom subject" },
    { message: " " },
    { message: "a".repeat(2001) },
    { message: "We’re planning [project]." },
    { website: "filled" },
    { turnstileToken: "x".repeat(2049) },
    { to: "other@example.net" },
  ]) {
    expect(
      (
        await request.post(url, { headers, data: { ...enquiry, ...change } })
      ).status(),
    ).toBe(400);
  }
  expect(
    (
      await request.post(url, {
        headers,
        data: { ...enquiry, message: "x".repeat(17000) },
      })
    ).status(),
  ).toBe(413);
});

test("VM accepts only a verified action on the configured HTTPS origin before delivery", async ({}, testInfo) => {
  const env = process.env;
  const originalFetch = globalThis.fetch;
  const originalMx = Resolver.prototype.resolveMx;
  const origin = "https://contact.example.test";
  const quotaDir = testInfo.outputPath("quota");
  await mkdir(quotaDir, { recursive: true });
  const request = (
    token?: string,
    host = "contact.example.test",
    email = enquiry.email,
  ) =>
    new Request("http://127.0.0.1:3210/api/contact", {
      method: "POST",
      headers: {
        host,
        origin,
        "content-type": "application/json",
        "x-real-ip": "192.0.2.4",
      },
      body: JSON.stringify({ ...enquiry, email, turnstileToken: token }),
    });
  try {
    process.env = {
      ...env,
      CONTACT_ORIGIN: origin,
      BREVO_API_KEY: "fake-key-for-tests-only",
      BREVO_SENDER_EMAIL: "",
      CONTACT_QUOTA_DIR: quotaDir,
      CONTACT_DAILY_LIMIT: "10",
      CONTACT_TO: "",
      TURNSTILE_SITE_KEY: available.siteKey,
      TURNSTILE_SECRET_KEY: "",
    };
    expect(readMailSettings()).toMatchObject({
      from: "contact-form@rgsin.com",
      to: "hello@rgsin.com",
      dailyLimit: 10,
    });
    const status = async (host?: string) =>
      (await GET(request(undefined, host))).json();
    expect(await status()).toEqual({ available: false });
    process.env.TURNSTILE_SECRET_KEY = "1x0000000000000000000000000000000AA";
    expect(await status()).toEqual({ available: false });
    process.env.TURNSTILE_SECRET_KEY = "test-only-private";
    delete process.env.BREVO_API_KEY;
    expect(await status()).toEqual({ available: false });
    process.env.BREVO_API_KEY = "fake-key-for-tests-only";
    process.env.CONTACT_DAILY_LIMIT = "0";
    expect(await status()).toEqual({ available: false });
    expect((await POST(request("example"))).status).toBe(503);
    process.env.CONTACT_DAILY_LIMIT = "3";
    expect(await status()).toEqual(available);
    expect(await status("wrong.example.test")).toEqual({
      available: false,
    });
    expect((await POST(request())).status).toBe(403);
    expect((await POST(request("example", "wrong.example.test"))).status).toBe(
      403,
    );
    let response = {
      success: false,
      hostname: "contact.example.test",
      action: "contact",
    };
    globalThis.fetch = async (url, init) => {
      expect(url).toBe(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      );
      expect(init?.method).toBe("POST");
      expect(String(init?.body)).toBe(
        "secret=test-only-private&response=example",
      );
      return Response.json(response);
    };
    expect((await POST(request("example"))).status).toBe(403);
    response = { ...response, success: true, action: "other" };
    expect((await POST(request("example"))).status).toBe(403);
    response = {
      ...response,
      action: "contact",
      hostname: "other.example.test",
    };
    expect((await POST(request("example"))).status).toBe(403);
    // A domain that refuses mail must not consume the website budget.
    response = { ...response, hostname: "contact.example.test" };
    Resolver.prototype.resolveMx = async () => [{ exchange: ".", priority: 0 }];
    for (let i = 0; i < 5; i++)
      expect((await POST(request("example"))).status).toBe(422);
    expect((await POST(request("example"))).status).toBe(429);
    const otherClient = request("example");
    otherClient.headers.set("x-real-ip", "192.0.2.5");
    expect((await POST(otherClient)).status).toBe(422);
    globalThis.fetch = async () => Response.json({}, { status: 503 });
    expect((await POST(request("example"))).status).toBe(503);
    expect(
      (await readdir(quotaDir)).filter((f) => f.startsWith("rgs-contact-")),
    ).toEqual([]);

    Resolver.prototype.resolveMx = async () => [
      { exchange: "mail.example.test", priority: 0 },
    ];
    const calls: RequestInit[] = [];
    globalThis.fetch = async (url, init) => {
      if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify")
        return Response.json(response);
      expect(url).toBe("https://api.brevo.com/v3/smtp/email");
      calls.push(init!);
      if (calls.length === 1)
        return Response.json(
          { message: "private provider error" },
          { status: 401 },
        );
      if (calls.length === 2) return Response.json({}, { status: 201 });
      return Response.json({ messageId: "accepted" }, { status: 201 });
    };
    const send = (email = enquiry.email) => {
      const req = request("example", undefined, email);
      req.headers.set("x-real-ip", "192.0.2.6");
      return POST(req);
    };
    const rejected = await send();
    expect(rejected.status).toBe(502);
    expect(await rejected.json()).toEqual({ error: "delivery" });
    expect((await send()).status).toBe(502);
    expect(await (await send()).json()).toEqual({ sent: true });
    expect(await status()).toEqual({ available: false });
    expect((await send("another@example.org")).status).toBe(503);
    expect(calls).toHaveLength(3);
    expect(calls[0]).toMatchObject({
      method: "POST",
      headers: { "api-key": "fake-key-for-tests-only" },
      redirect: "error",
      cache: "no-store",
    });
    expect(JSON.parse(String(calls[0].body))).toEqual({
      sender: { name: "RGS website", email: "contact-form@rgsin.com" },
      to: [{ email: "hello@rgsin.com" }],
      replyTo: { email: enquiry.email },
      subject: "[RGS website] " + enquiry.topic,
      textContent: `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nTopic: ${enquiry.topic}\n\n${enquiry.message}`,
      tags: ["rgs-contact"],
    });
  } finally {
    process.env = env;
    globalThis.fetch = originalFetch;
    Resolver.prototype.resolveMx = originalMx;
  }
});

test("Concurrent VM workers share one daily budget, including after a restart", async ({}, testInfo) => {
  const quotaDir = testInfo.outputPath("budget");
  const budget = { quotaDir, dailyLimit: 10 };
  expect(await hasCapacity(budget)).toBe(false);
  expect(await reserveSend(budget)).toBe(false);
  await mkdir(quotaDir, { recursive: true });
  expect(await hasCapacity(budget)).toBe(true);
  const now = new Date();
  const results = await Promise.all(
    Array.from({ length: 40 }, () => reserveSend({ ...budget }, now)),
  );
  expect(results.filter(Boolean)).toHaveLength(10);
  expect(await hasCapacity({ ...budget })).toBe(false);
  const markers = await readdir(quotaDir);
  expect(markers).toHaveLength(10);
  for (const marker of markers)
    expect((await stat(join(quotaDir, marker))).size).toBe(0);
  await writeFile(join(quotaDir, "unrelated"), "");
  expect(await reserveSend(budget, new Date(now.getTime() + 86400000))).toBe(
    true,
  );
  expect(
    await reserveSend(budget, new Date(now.getTime() + 9 * 86400000)),
  ).toBe(true);
  expect(await readdir(quotaDir)).toHaveLength(2);
  expect(await readdir(quotaDir)).toContain("unrelated");
});

test("Mail routing distinguishes explicit refusal, implicit mail hosts and DNS outages", async () => {
  const domain = "example.test";
  const dns = new Resolver();
  const fail = (code: string) => async (): Promise<never> => {
    throw Object.assign(new Error(code), { code });
  };
  dns.resolve4 = fail("ENODATA");
  dns.resolve6 = fail("ENODATA");
  dns.resolveMx = async () => [{ exchange: "mx.example.test", priority: 10 }];
  expect(await acceptsMail(domain, dns)).toBe(true);
  dns.resolveMx = async () => [{ exchange: "", priority: 0 }];
  expect(await acceptsMail(domain, dns)).toBe(false);
  dns.resolveMx = fail("ENOTFOUND");
  expect(await acceptsMail(domain, dns)).toBe(false);
  dns.resolveMx = fail("ETIMEOUT");
  await expect(acceptsMail(domain, dns)).rejects.toThrow("ETIMEOUT");
  dns.resolveMx = fail("ENODATA");
  expect(await acceptsMail(domain, dns)).toBe(false);
  Object.assign(dns, { resolve4: async () => ["192.0.2.1"] });
  expect(await acceptsMail(domain, dns)).toBe(true);
});
