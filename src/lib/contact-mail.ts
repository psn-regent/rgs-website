import { Resolver } from "node:dns/promises";
import { createTransport } from "nodemailer";
import { z } from "zod";
import { firstPrompt, messageLimit, topics } from "../content/enquiries";
import { site } from "../content/site";

const email = z
  .email()
  .max(254)
  .refine((value) => value.split("@")[0].length <= 64);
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
});

const settings = z.object({
  host: z.hostname(),
  port: z.union([z.literal(465), z.literal(587)]),
  user: z.string().min(1),
  password: z.string().min(1),
  from: email,
  to: email,
});

export function mailSettings() {
  const user = process.env.SMTP_USER?.trim();
  return settings.safeParse({
    host: process.env.SMTP_HOST?.trim(),
    port: Number(process.env.SMTP_PORT || 587),
    user,
    password: process.env.SMTP_PASSWORD,
    from: process.env.SMTP_FROM?.trim() || user,
    to: process.env.CONTACT_TO?.trim() || site.email,
  }).data;
}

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
  const transport = createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: true,
    tls: { minVersion: "TLSv1.2" },
    auth: { user: config.user, pass: config.password },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 12000,
    dnsTimeout: 5000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  await transport.sendMail({
    from: { name: "RGS website", address: config.from },
    to: config.to,
    replyTo: data.email,
    subject: "[RGS website] " + data.topic,
    text: [
      "Name: " + data.name,
      "Email: " + data.email,
      "Topic: " + data.topic,
      "",
      data.message,
    ].join("\n"),
  });
}
