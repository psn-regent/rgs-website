import { createHmac } from "node:crypto";
import {
  mkdir,
  readdir,
  rename,
  rmdir,
  stat,
  unlink,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";
import { reserveSend } from "./contact-quota";
import { normaliseMessage } from "./contact-spam";

const hour = 3600_000;
const recentPattern =
  /^rgs-recent-(\d{13})-([a-f0-9]{64})-([a-f0-9]{64}|failed)$/;

// One brief per sender, irrespective of casing, whitespace or the selected topic.
// Bind the body fingerprint to the sender so identical template requests from
// different clients never suppress one another.
function fingerprints(secret: string, email: string, message: string) {
  const hash = (value: string) =>
    createHmac("sha256", secret)
      .update("rgs-contact-history-v1\0")
      .update(value)
      .digest("hex");
  const sender = hash("sender\0" + email.trim().toLowerCase());
  return { sender, body: hash(sender + "\0" + normaliseMessage(message)) };
}

async function acquire(path: string) {
  try {
    await mkdir(path, { mode: 0o700 });
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    // A send times out after 10s. Recover an abandoned directory after a crash.
    const lock = await stat(path).catch(() => null);
    if (lock && Date.now() - lock.mtimeMs > 60_000) {
      await rmdir(path).catch(() => {});
      return mkdir(path, { mode: 0o700 }).then(
        () => true,
        () => false,
      );
    }
    return false;
  }
}

type Settings = { quotaDir: string; dailyLimit: number };
type Outcome =
  | "sent"
  | "duplicate"
  | "in_progress"
  | "email_limit"
  | "unavailable"
  | "delivery";

export async function sendOnce(
  config: Settings,
  secret: string,
  input: { email: string; message: string },
  send: () => Promise<boolean>,
  now = Date.now(),
): Promise<Outcome> {
  const { sender, body } = fingerprints(secret, input.email, input.message);
  const dir = config.quotaDir;
  const lock = join(dir, "rgs-lock-" + sender);
  if (!(await acquire(lock))) return "in_progress";
  try {
    let attempts = 0;
    for (const file of await readdir(dir)) {
      const match = recentPattern.exec(file);
      if (!match) continue;
      const age = now - Number(match[1]);
      if (age >= hour) {
        await unlink(join(dir, file)).catch(() => {});
        continue;
      }
      if (match[2] !== sender) continue;
      attempts++;
      if (age < hour / 2 && match[3] === body) return "duplicate";
    }
    if (attempts >= 3) return "email_limit";
    if (!(await reserveSend(config, new Date(now)))) return "unavailable";

    // Reserve before the network call. On an ambiguous timeout leave the
    // fingerprint in place. A definite refusal permits an immediate retry.
    const prefix = join(dir, "rgs-recent-" + now + "-" + sender + "-");
    const marker = prefix + body;
    await writeFile(marker, "", { flag: "wx", mode: 0o600 });
    try {
      if (await send()) return "sent";
    } catch {
      return "delivery";
    }
    // Keep the attempt in the per-address count, without marking it as a duplicate.
    await rename(marker, prefix + "failed");
    return "delivery";
  } finally {
    await rmdir(lock).catch(() => {});
  }
}
