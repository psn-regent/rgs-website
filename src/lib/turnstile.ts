import { z } from "zod";

// The vendor's dummy keys must never enable a public form.
const key = z
  .string()
  .trim()
  .min(1)
  .refine((value) => !/^[123]x0{12}/.test(value));
const settings = z
  .object({
    origin: z
      .url({ protocol: /^https$/ })
      .transform((value) => new URL(value))
      .refine(
        (url) =>
          !url.username && !url.password && url.href === url.origin + "/",
      ),
    siteKey: key,
    secret: key,
  })
  .refine(({ siteKey, secret }) => siteKey !== secret);

export function protectionSettings() {
  return settings.safeParse({
    origin: process.env.CONTACT_ORIGIN?.trim(),
    siteKey: process.env.TURNSTILE_SITE_KEY,
    secret: process.env.TURNSTILE_SECRET_KEY,
  }).data;
}

export async function verifyTurnstile(
  config: z.infer<typeof settings>,
  token: string,
) {
  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: new URLSearchParams({ secret: config.secret, response: token }),
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
      redirect: "error",
    },
  );
  if (!response.ok) throw new Error("Verification service unavailable");
  const result = await response.json();
  if (
    result?.success !== true ||
    result.hostname !== config.origin.hostname ||
    result.action !== "contact"
  )
    return null;
  return { solvedAt: Date.parse(result.challenge_ts) };
}
