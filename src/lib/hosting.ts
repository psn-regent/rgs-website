// Production publishing requires shared storage. Local development also supports SQLite.
export const studioEnabled =
  process.env.VERCEL !== "1" || Boolean(process.env.RGS_DATABASE_URL);
