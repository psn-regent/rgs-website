import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { acceptsMail } from "../src/lib/contact-mail";
import { Resolver } from "node:dns/promises";

const enquiry = {
  name: "Website Test",
  email: "visitor@example.org",
  topic: "General enquiry",
  message: "Can we discuss a new website?",
  website: "",
};

test("The contact form validates input, keeps failed messages and clears a confirmed send", async ({
  page,
}) => {
  const posts: unknown[] = [];
  await page.route("**/api/contact", async (route) => {
    if (route.request().method() === "GET")
      return route.fulfill({ json: { available: true } });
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
  await expect(send).toBeEnabled();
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
  await send.click();
  await expect(status).toContainText("mail service");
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
  await expect(message).toHaveValue("");
  await expect(name).toHaveValue("");
  await expect(email).toHaveValue("");
  expect(posts).toEqual([
    enquiry,
    ...Array(2).fill({ ...enquiry, email: "other@example.org" }),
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
