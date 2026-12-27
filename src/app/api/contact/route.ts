import { protectionSettings, verifyTurnstile } from "@/lib/turnstile";
import {
  acceptsMail,
  deliver,
  enquiry,
  readMailSettings,
} from "@/lib/contact-mail";
import { hasCapacity } from "@/lib/contact-quota";
import { contactAddress, windowLimit } from "@/lib/contact-burst";
import { recordContactEvent, type ContactEvent } from "@/lib/contact-events";
import { sendOnce } from "@/lib/contact-history";
import { assessEnquiry } from "@/lib/contact-spam";

export const runtime = "nodejs";
const headers = { "Cache-Control": "no-store" };

export async function GET(request: Request) {
  const protection = protectionSettings();
  const mail = readMailSettings();
  const enabled =
    protection &&
    request.headers.get("host") === protection.origin.host &&
    mail &&
    (await hasCapacity(mail));
  return Response.json(
    enabled
      ? { available: true, siteKey: protection.siteKey }
      : { available: false },
    { headers },
  );
}

async function failure(
  status: number,
  error: string,
  reason: ContactEvent,
  retry?: number,
) {
  await recordContactEvent(reason);
  return Response.json(
    { error },
    {
      status,
      headers: retry ? { ...headers, "Retry-After": String(retry) } : headers,
    },
  );
}

const verifiedLimit = windowLimit(5, 60, 600_000);
const maxBytes = 16_384;

async function readBody(request: Request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const protection = protectionSettings();
  const host = request.headers.get("host");
  // TLS may terminate at the proxy, so use the configured public origin.
  const expected =
    protection?.origin.origin ?? new URL(request.url).protocol + "//" + host;
  if (origin !== expected || (protection && host !== protection.origin.host))
    return failure(403, "origin", "origin");
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    return failure(415, "format", "format");
  if (Number(request.headers.get("content-length")) > maxBytes)
    return failure(413, "size", "size");

  const payload = await readBody(request).catch(() => null);
  const parsed = enquiry.safeParse(payload);
  if (!parsed.success) {
    const field = parsed.error.issues[0].path[0];
    return failure(
      400,
      field === "email" || field === "name" || field === "message"
        ? field
        : "invalid",
      payload?.website ? "honeypot" : "invalid",
    );
  }
  const config = readMailSettings();
  if (!config || !protection) return failure(503, "unavailable", "unavailable");

  const token = parsed.data.turnstileToken;
  if (!token) return failure(403, "verification", "verification");
  const check = await verifyTurnstile(protection, token).catch(() => undefined);
  if (!check)
    return failure(check === null ? 403 : 503, "verification", "verification");

  const limited = verifiedLimit(contactAddress(request));
  if (limited)
    return failure(
      429,
      "limit",
      limited === "ip" ? "ip_limit" : "total_limit",
      600,
    );

  const domain = parsed.data.email.split("@")[1];
  const assessment = assessEnquiry(domain, parsed.data.message, check.solvedAt);
  if (assessment.fast) await recordContactEvent("fast_signal");
  if (assessment.temporary) await recordContactEvent("disposable_signal");
  if (assessment.blocked) return failure(422, "review", "spam");
  try {
    if (!(await acceptsMail(domain))) return failure(422, "domain", "domain");
  } catch {
    return failure(503, "dns", "dns");
  }

  const outcome = await sendOnce(config, protection.secret, parsed.data, () =>
    deliver(config, parsed.data),
  ).catch(() => "unavailable" as const);
  switch (outcome) {
    case "duplicate":
    case "in_progress":
      return failure(409, outcome, outcome);
    case "email_limit":
      return failure(429, outcome, outcome);
    case "unavailable":
      return failure(503, outcome, outcome);
    case "delivery":
      return failure(502, outcome, outcome);
    case "sent":
      await recordContactEvent("sent");
      return Response.json({ sent: true }, { headers });
  }
}
