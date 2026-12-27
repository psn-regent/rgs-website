import { NextResponse, type NextRequest } from "next/server";
import { contactAddress, windowLimit } from "./lib/contact-burst";
import { countProxyRejection } from "./lib/contact-events";

// Stop bursts before the App Router parses a submission or contacts Cloudflare.
// This first layer is local to the proxy process. Durable limits live in the handler.
const burst = windowLimit(20, 120, 60_000);
export function proxy(request: NextRequest) {
  if (request.method !== "POST") return NextResponse.next();
  const reason = burst(contactAddress(request));
  if (!reason) return NextResponse.next();
  countProxyRejection(reason === "ip" ? "proxy_ip" : "proxy_total");
  return NextResponse.json(
    { error: "burst" },
    {
      status: 429,
      headers: { "Retry-After": "60", "Cache-Control": "no-store" },
    },
  );
}

export const config = { matcher: "/api/contact" };
