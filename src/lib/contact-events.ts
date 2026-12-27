import { appendFile, readdir, unlink } from "node:fs/promises";
import { isAbsolute, join } from "node:path";

// All labels are constants. No client input, tokens, identifiers or provider messages.
export type ContactEvent =
  | "origin"
  | "format"
  | "size"
  | "honeypot"
  | "invalid"
  | "proxy_ip"
  | "proxy_total"
  | "verification"
  | "ip_limit"
  | "total_limit"
  | "disposable_signal"
  | "fast_signal"
  | "spam"
  | "duplicate"
  | "in_progress"
  | "email_limit"
  | "domain"
  | "dns"
  | "delivery"
  | "sent"
  | "unavailable";

let lastCleanup = "";
export async function recordContactEvent(reason: ContactEvent, count = 1) {
  const dir = process.env.CONTACT_QUOTA_DIR;
  if (!dir || !isAbsolute(dir)) return;
  const today = new Date().toISOString().slice(0, 10);
  try {
    // One append per decision, shared between deployments. Only UTC date, count and category.
    await appendFile(
      join(dir, "rgs-events-" + today),
      count + " " + reason + "\n",
      { mode: 0o600 },
    );
    if (lastCleanup === join(dir, today)) return;
    lastCleanup = join(dir, today);
    const cutoff = new Date(Date.now() - 7 * 86400000)
      .toISOString()
      .slice(0, 10);
    for (const name of await readdir(dir)) {
      const match = /^rgs-events-(\d{4}-\d{2}-\d{2})$/.exec(name);
      if (match && match[1] < cutoff) await unlink(join(dir, name));
    }
  } catch {
    // Diagnostics must never turn an accepted send into a failed submission.
  }
}

// Bound disk work even when the same client keeps hitting the proxy limit.
const pending = { proxy_ip: 0, proxy_total: 0 };
let timer: ReturnType<typeof setTimeout> | undefined;
export function countProxyRejection(reason: keyof typeof pending) {
  pending[reason]++;
  if (timer) return;
  timer = setTimeout(() => {
    timer = undefined;
    for (const outcome of ["proxy_ip", "proxy_total"] as const) {
      if (pending[outcome]) void recordContactEvent(outcome, pending[outcome]);
      pending[outcome] = 0;
    }
  }, 5000);
  timer.unref();
}
