import { createTransport } from "nodemailer";
import { z } from "zod";
import { site } from "../content/site.ts";

export const email = z
  .email()
  .max(254)
  .refine((value) => value.split("@")[0].length <= 64);
const settings = z.object({
  host: z.hostname(),
  port: z.union([z.literal(465), z.literal(587)]),
  user: z.string().min(1),
  password: z.string().min(1),
  from: email,
  to: email,
});

export function readMailSettings(env = process.env) {
  return settings.safeParse({
    host: env.SMTP_HOST?.trim(),
    port: Number(env.SMTP_PORT || 587),
    user: env.SMTP_USER?.trim(),
    password: env.SMTP_PASSWORD,
    from: env.SMTP_FROM?.trim() || "contact-form@rgsin.com",
    to: env.CONTACT_TO?.trim() || site.email,
  });
}

export function mailTransport(config: z.infer<typeof settings>) {
  return createTransport({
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
}
