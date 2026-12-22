import {
  access,
  constants,
  readdir,
  unlink,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";

type Budget = { quotaDir: string; dailyLimit: number };
const day = (date: Date) => date.toISOString().slice(0, 10);

// Only the date and slot number are recorded. All workers and deployments
// serving this form must mount the same private, persistent VM directory.
export async function hasCapacity({ quotaDir, dailyLimit }: Budget) {
  try {
    await access(quotaDir, constants.W_OK);
    const files = new Set(await readdir(quotaDir));
    const today = day(new Date());
    for (let i = 1; i <= dailyLimit; i++)
      if (!files.has(`rgs-contact-${today}-${i}`)) return true;
  } catch {
    // No writable budget storage means no delivery.
  }
  return false;
}

export async function reserveSend(
  { quotaDir, dailyLimit }: Budget,
  now = new Date(),
) {
  const today = day(now);
  for (let i = 1; i <= dailyLimit; i++) {
    const slot = join(quotaDir, `rgs-contact-${today}-${i}`);
    try {
      // Exclusive creation is atomic across workers. Even a timed-out call
      // can have been accepted, so a reservation is never refunded.
      await writeFile(slot, "", { flag: "wx", mode: 0o600 });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "EEXIST") continue;
      return false;
    }
    if (i === 1) await prune(quotaDir, now).catch(() => {});
    return true;
  }
  return false;
}

async function prune(directory: string, now: Date) {
  const cutoff = day(new Date(now.getTime() - 7 * 86400000));
  for (const file of await readdir(directory)) {
    const match = /^rgs-contact-(\d{4}-\d{2}-\d{2})-\d+$/.exec(file);
    if (match && match[1] < cutoff) await unlink(join(directory, file));
  }
}
