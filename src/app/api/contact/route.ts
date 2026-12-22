import { isIP } from "node:net";
import { protectionSettings, verifyTurnstile } from "@/lib/turnstile";
import { readMailSettings } from "@/lib/smtp";
import { acceptsMail, deliver, enquiry } from "@/lib/contact-mail";

export const runtime = "nodejs";
const headers = { "Cache-Control": "no-store" };

export function GET(request: Request) {
  const protection = protectionSettings();
  const enabled =
    protection &&
    request.headers.get("host") === protection.origin.host &&
    readMailSettings().success;
  return Response.json(
    enabled
      ? { available: true, siteKey: protection.siteKey }
      : { available: false },
    { headers },
  );
}

function failure(status: number, error: string) {
  return Response.json({ error }, { status, headers });
}

// Short-lived, per-instance limits. Bound the number of entries as well
// as the work a single address can trigger. The VM proxy must overwrite
// X-Real-IP and be the only public entry point to the app.
const attempts = new Map<string, number>();
let total = 0;
let resetAt = 0;
function limited(request: Request) {
  const now = Date.now();
  if (now >= resetAt) {
    attempts.clear();
    total = 0;
    resetAt = now + 600_000;
  }
  const address = request.headers.get(
    process.env.VERCEL ? "x-vercel-forwarded-for" : "x-real-ip",
  );
  const key = address && isIP(address) ? address : "unknown";
  const count = attempts.get(key) ?? 0;
  if (count >= 5 || total >= 60) return true;
  attempts.set(key, count + 1);
  total++;
  return false;
}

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
    return failure(403, "origin");
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    return failure(415, "format");
  if (Number(request.headers.get("content-length")) > maxBytes)
    return failure(413, "size");

  const parsed = enquiry.safeParse(await readBody(request).catch(() => null));
  if (!parsed.success) {
    const field = parsed.error.issues[0].path[0];
    return failure(
      400,
      field === "email" || field === "name" || field === "message"
        ? field
        : "invalid",
    );
  }
  const config = readMailSettings().data;
  if (!config || !protection) return failure(503, "unavailable");

  const token = parsed.data.turnstileToken;
  if (!token) return failure(403, "verification");
  try {
    if (!(await verifyTurnstile(protection, token)))
      return failure(403, "verification");
  } catch {
    return failure(503, "verification");
  }
  if (limited(request)) return failure(429, "limit");
  try {
    if (!(await acceptsMail(parsed.data.email.split("@")[1])))
      return failure(422, "domain");
  } catch {
    return failure(503, "dns");
  }

  try {
    await deliver(config, parsed.data);
    return Response.json({ sent: true }, { headers });
  } catch {
    // SMTP exceptions may include addresses, message data or provider details.
    return failure(502, "delivery");
  }
}
