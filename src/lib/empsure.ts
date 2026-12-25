// Server-to-server only. Neither the URL nor the credential comes from a visitor.
const endpoints = {
  jobs: "https://portal.rgsin.com/api/public/rgs-vacancies",
  insights: "https://portal.rgsin.com/api/public/rgs-insights",
} as const;

const maxBytes = 12 * 1024 * 1024;

async function json(response: Response) {
  if (
    !response.body ||
    Number(response.headers.get("content-length")) > maxBytes
  )
    throw new Error("Invalid feed size");
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > maxBytes) throw new Error("Feed too large");
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode()) as unknown;
  } finally {
    await reader.cancel();
  }
}

// [] means disabled or no published entries. null means the feed was unavailable.
// Fetch a fresh snapshot on each request, including after withdrawal.
export async function readFeed<T>(
  kind: keyof typeof endpoints,
  parse: (data: unknown) => T[],
  request: typeof fetch = fetch,
  env: Record<string, string | undefined> = process.env,
): Promise<T[] | null> {
  const jobs = env.EMPSURE_FEED_TOKEN;
  const insights = env.EMPSURE_INSIGHTS_FEED_TOKEN;
  const token = kind === "jobs" ? jobs : insights;
  if (
    kind === "jobs" &&
    env.EMPSURE_PUBLIC_JOBS_URL &&
    env.EMPSURE_PUBLIC_JOBS_URL !== endpoints.jobs
  )
    return null;
  if (!token) return kind === "jobs" && env.EMPSURE_PUBLIC_JOBS_URL ? null : [];
  if (token.length < 32 || /\s/.test(token) || jobs === insights) return null;
  try {
    const response = await request(endpoints[kind], {
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
      headers: { Authorization: "Bearer " + token, Accept: "application/json" },
    });
    if (
      response.status !== 200 ||
      response.headers
        .get("content-type")
        ?.split(";")[0]
        .trim()
        .toLowerCase() !== "application/json"
    ) {
      await response.body?.cancel();
      return null;
    }
    return parse(await json(response));
  } catch {
    // Never log request headers, portal responses or editorial content.
    return null;
  }
}
