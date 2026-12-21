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
const feed = z.strictObject({ jobs: z.array(opening).max(200) });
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
  if (!url)
    return (database()
      ?.prepare(
        "SELECT id,title,category AS location,body AS description,closing FROM entries WHERE kind='job' AND published=1 AND closing>=? ORDER BY closing",
      )
      .all(today()) ?? []) as Vacancy[];
  try {
    const endpoint = new URL(url);
    if (
      endpoint.protocol !== "https:" ||
      endpoint.username ||
      endpoint.password
    )
      return null;
    const token = process.env.EMPSURE_FEED_TOKEN;
    const response = await fetch(endpoint, {
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
      headers: token ? { Authorization: "Bearer " + token } : {},
    });
    if (!response.ok) return null;
    return parseOpenings(await response.json());
  } catch {
    return null;
  }
}
