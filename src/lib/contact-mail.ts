import { Resolver } from "node:dns/promises";
import { z } from "zod";
import { firstPrompt, messageLimit, topics } from "../content/enquiries";
import { email, mailTransport } from "./smtp";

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
  config: Parameters<typeof mailTransport>[0],
  data: z.infer<typeof enquiry>,
) {
  const transport = mailTransport(config);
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
