import { isIP } from "node:net";

// On rgntweb Caddy replaces X-Real-IP at the public boundary. Ignore browser
// forwarding chains. Missing or invalid addresses share one bounded bucket.
export function contactAddress(request: Request) {
  const ip = request.headers.get("x-real-ip");
  return ip && isIP(ip) ? ip : "unknown";
}

// Each instance has independent, bounded sliding windows. A flood from one
// source cannot fill the shared allowance with already rejected requests.
export function windowLimit(
  perAddress: number,
  total: number,
  duration: number,
) {
  const recent: { at: number; address: string }[] = [];
  return (address: string, now = Date.now()) => {
    const cutoff = now - duration;
    while (recent.length && recent[0].at <= cutoff) recent.shift();
    if (recent.length >= total) return "total";
    let count = 0;
    for (const entry of recent) {
      if (entry.address === address && ++count >= perAddress) return "ip";
    }
    recent.push({ at: now, address });
    return null;
  };
}
