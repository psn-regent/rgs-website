// Only preloaded in the isolated test server. Do not contact a real portal.
const fs = require("node:fs");
const original = globalThis.fetch;
globalThis.fetch = async function (input, init) {
  const url = new URL(input.url || input);
  if (url.hostname !== "portal.rgsin.com") return original(input, init);
  const kind =
    url.pathname === "/api/public/rgs-vacancies"
      ? "jobs"
      : url.pathname === "/api/public/rgs-insights"
        ? "articles"
        : null;
  const auth = new Headers(init?.headers ?? input.headers).get("authorization");
  if (!kind || auth !== "Bearer " + (kind === "jobs" ? "j" : "a").repeat(64)) {
    return new Response(null, { status: 401 });
  }
  const data = JSON.parse(
    fs.readFileSync(process.env.TEST_PORTAL_FILE, "utf8"),
  );
  if (data.offline) return new Response(null, { status: 503 });
  return Response.json(
    { [kind]: data[kind] },
    { headers: { "Cache-Control": "private, no-store" } },
  );
};
