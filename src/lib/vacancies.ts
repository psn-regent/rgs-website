import { z } from "zod";
import { database } from "./database.mts";
const text = z.string().trim().min(1);
const opening = z.strictObject({
  id: z.number().int().positive(),
  title: text.max(180),
  location: text.max(180),
  description: text.max(16000),
  closing: z.iso.date().nullable(),
  status: z.enum(["Open", "Paused", "Closed"]),
  published: z.boolean(),
  places: z.number().int().positive(),
  filled: z.number().int().nonnegative(),
});
const feed = z.strictObject({
  jobs: z
    .array(opening)
    .max(200)
    .refine((jobs) => new Set(jobs.map((j) => j.id)).size === jobs.length),
});
export type Vacancy = {
  id: number;
  title: string;
  location: string;
  description: string;
  closing: string | null;
};
export function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(
    new Date(),
  );
}
export function parseOpenings(input: unknown, date = today()): Vacancy[] {
  return feed
    .parse(input)
    .jobs.filter(
      (j) =>
        j.published &&
        j.status === "Open" &&
        j.places > j.filled &&
        (!j.closing || j.closing >= date),
    )
    .map(({ id, title, location, description, closing }) => ({
      id,
      title,
      location,
      description,
      closing,
    }));
}
export async function vacancies(): Promise<Vacancy[] | null> {
  const url = process.env.EMPSURE_PUBLIC_JOBS_URL;
  if (!url) {
    try {
      return (
        (await database()?.all<Vacancy>(
          "SELECT id,title,category AS location,body AS description,closing FROM entries WHERE kind='job' AND published=1 AND closing>=? ORDER BY closing",
          today(),
        )) ?? []
      );
    } catch {
      console.error("Unable to load published vacancies.");
      return null;
    }
  }
  return readEmpSure(url, process.env.EMPSURE_FEED_TOKEN);
}

// Server-side snapshot. A failed feed must never revive withdrawn website jobs.
export async function readEmpSure(
  url: string,
  token?: string,
  request: typeof fetch = fetch,
): Promise<Vacancy[] | null> {
  try {
    const endpoint = new URL(url);
    if (
      endpoint.protocol !== "https:" ||
      endpoint.username ||
      endpoint.password ||
      endpoint.search ||
      endpoint.hash
    )
      return null;
    const response = await request(endpoint, {
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
      headers: token ? { Authorization: "Bearer " + token } : {},
    });
    if (
      !response.ok ||
      !response.headers
        .get("content-type")
        ?.toLowerCase()
        .startsWith("application/json")
    )
      return null;
    return parseOpenings(await response.json());
  } catch {
    return null;
  }
}
