import { Resolver } from "node:dns/promises";
import { isAbsolute } from "node:path";
import { z } from "zod";
import { firstPrompt, messageLimit, topics } from "../content/enquiries";
import { site } from "../content/site";

const email = z
  .email()
  .max(254)
  .refine((value) => value.split("@")[0].length <= 64);

const settings = z.object({
  apiKey: z
    .string()
    .trim()
    .min(16)
    .regex(/^[!-~]+$/),
  from: email,
  to: email,
  quotaDir: z.string().refine(isAbsolute),
  dailyLimit: z.number().int().min(1).max(10),
});

export function readMailSettings() {
  return settings.safeParse({
    apiKey: process.env.BREVO_API_KEY,
    from: process.env.BREVO_SENDER_EMAIL?.trim() || "contact-form@rgsin.com",
    to: process.env.CONTACT_TO?.trim() || site.email,
    quotaDir: process.env.CONTACT_QUOTA_DIR?.trim(),
    dailyLimit: Number(process.env.CONTACT_DAILY_LIMIT ?? 10),
  }).data;
}

export const enquiry = z.strictObject({
  name: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .regex(/\p{L}/u)
    .refine((v) => !/\p{Cc}/u.test(v)),
  email,
  topic: z.enum(topics),
  message: z
    .string()
    .trim()
    .min(10)
    .max(messageLimit)
    .refine((v) => !v.includes("\0") && !firstPrompt(v)),
  website: z.literal(""),
  turnstileToken: z.string().trim().max(2048).optional(),
});

// RFC 7505 null MX refuses mail. Only a missing MX record permits the
// implicit host fallback in RFC 5321. A DNS outage should be retryable.
export async function acceptsMail(
  domain: string,
  dns: Pick<Resolver, "resolveMx" | "resolve4" | "resolve6"> = new Resolver({
    timeout: 2000,
    tries: 2,
  }),
) {
  try {
    const mx = await dns.resolveMx(domain);
    if (mx.length)
      return mx.some(({ exchange }) => exchange !== "" && exchange !== ".");
  } catch (error) {
    const { code } = error as NodeJS.ErrnoException;
    if (code === "ENOTFOUND") return false;
    if (code !== "ENODATA") throw error;
  }

  const answers = await Promise.allSettled([
    dns.resolve4(domain),
    dns.resolve6(domain),
  ]);
  if (answers.some((a) => a.status === "fulfilled" && a.value.length))
    return true;
  for (const a of answers) {
    if (
      a.status === "rejected" &&
      !["ENOTFOUND", "ENODATA"].includes(a.reason.code)
    )
      throw a.reason;
  }
  return false;
}

export async function deliver(
  config: z.infer<typeof settings>,
  data: z.infer<typeof enquiry>,
) {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": config.apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "RGS website", email: config.from },
      to: [{ email: config.to }],
      replyTo: { email: data.email },
      subject: "[RGS website] " + data.topic,
      textContent: [
        "Name: " + data.name,
        "Email: " + data.email,
        "Topic: " + data.topic,
        "",
        data.message,
      ].join("\n"),
      tags: ["rgs-contact"],
    }),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  if (response.status !== 201) return false;
  const receipt = await response.json();
  return typeof receipt?.messageId === "string" && !!receipt.messageId.trim();
}
