import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdirSync } from "node:fs";
import { join, isAbsolute } from "node:path";
import { homedir } from "node:os";
import { scrypt } from "node:crypto";
import { Pool, type PoolClient } from "pg";

// The single administrator retains editorial rights. The separate record also
// works with existing local databases whose role constraint covers three roles.
const ownerTable = `CREATE TABLE IF NOT EXISTS site_admin(
   id INTEGER PRIMARY KEY CHECK(id=1),
   email TEXT UNIQUE NOT NULL REFERENCES staff(email) ON DELETE RESTRICT)`;
type Value = string | number;
type Connection = DatabaseSync | Pool | PoolClient;

// The statements below and in the publishing layer use ? only for parameters.
function queries(db: Connection) {
  async function query<T>(sql: string, args: Value[], write = false) {
    if (db instanceof DatabaseSync) {
      const stmt = db.prepare(sql);
      if (write)
        return { rows: [] as T[], changes: Number(stmt.run(...args).changes) };
      return { rows: stmt.all(...args) as T[], changes: 0 };
    }
    let n = 0;
    const result = await db.query(
      sql.replaceAll("?", () => "$" + ++n),
      args,
    );
    return { rows: result.rows as T[], changes: result.rowCount ?? 0 };
  }
  return {
    async all<T>(sql: string, ...args: Value[]) {
      return (await query<T>(sql, args)).rows;
    },
    async get<T>(sql: string, ...args: Value[]): Promise<T | undefined> {
      return (await query<T>(sql, args)).rows[0];
    },
    async run(sql: string, ...args: Value[]) {
      return (await query(sql, args, true)).changes;
    },
  };
}

let connection: DatabaseSync | Pool | undefined;
function connect(create = false) {
  if (connection) return connection;
  if (process.env.RGS_DATABASE_URL) {
    const url = new URL(process.env.RGS_DATABASE_URL);
    if (!["postgres:", "postgresql:"].includes(url.protocol))
      throw Error("Expected a PostgreSQL database.");
    // Only the disposable local database may run without verified TLS.
    if (
      process.env.VERCEL ||
      !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
    ) {
      url.searchParams.set("sslmode", "verify-full");
    }
    const pool = new Pool({
      connectionString: url.toString(),
      max: 3,
      idleTimeoutMillis: 5000,
      connectionTimeoutMillis: 8000,
      allowExitOnIdle: true,
    });
    pool.on("error", () =>
      console.error("Publishing database connection lost."),
    );
    connection = pool;
    return connection;
  }
  if (process.env.VERCEL === "1") return;
  const dir = process.env.RGS_DATA_DIR || join(homedir(), ".rgs-website");
  if (!isAbsolute(dir))
    throw Error("Set RGS_DATA_DIR to an absolute path outside the web root.");
  const file = join(dir, "editor.sqlite");
  if (!create && !existsSync(file)) return;
  if (create) mkdirSync(dir, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.exec("PRAGMA busy_timeout=3000; PRAGMA foreign_keys=ON;");
  if (!create) db.exec(ownerTable);
  connection = db;
  return db;
}

export function database() {
  const db = connect();
  if (db) return queries(db);
}

// Only invoked by the private administrator CLI. Runtime HTTP requests never create tables.
export async function administer<T>(
  fn: (q: ReturnType<typeof queries>) => Promise<T>,
) {
  const db = connect(true);
  if (!db) throw Error("No persistent database configured.");
  const sqlite = db instanceof DatabaseSync;
  const client = sqlite ? db : await db.connect();
  const q = queries(client);
  try {
    await q.run(sqlite ? "BEGIN IMMEDIATE" : "BEGIN");
    await q.run(`CREATE TABLE IF NOT EXISTS staff(
      email TEXT PRIMARY KEY, role TEXT NOT NULL CHECK(role IN ('marketing','hr','editor')),
      salt TEXT NOT NULL, hash TEXT NOT NULL, failures INTEGER DEFAULT 0, retry BIGINT DEFAULT 0)`);
    await q.run(ownerTable);
    await q.run(`CREATE TABLE IF NOT EXISTS sessions(
      token TEXT PRIMARY KEY, email TEXT NOT NULL REFERENCES staff(email) ON DELETE CASCADE, expires BIGINT NOT NULL)`);
    await q.run(`CREATE TABLE IF NOT EXISTS entries(
      id ${sqlite ? "INTEGER PRIMARY KEY" : "INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY"},
      kind TEXT NOT NULL CHECK(kind IN ('article','job')),
      title TEXT NOT NULL,slug TEXT UNIQUE NOT NULL,category TEXT NOT NULL,description TEXT NOT NULL,
      body TEXT NOT NULL, image TEXT NOT NULL,closing TEXT NOT NULL, published INTEGER NOT NULL CHECK(published IN (0,1)),
      revision INTEGER NOT NULL DEFAULT 1,modified ${sqlite ? "TEXT" : "TIMESTAMPTZ"} DEFAULT CURRENT_TIMESTAMP)`);
    const result = await fn(q);
    await q.run("COMMIT");
    return result;
  } catch (error) {
    await q.run("ROLLBACK");
    throw error;
  } finally {
    if (!(client instanceof DatabaseSync)) client.release();
  }
}
export function keyFor(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(
      password,
      salt,
      64,
      { N: 131072, r: 8, p: 1, maxmem: 160 * 1024 * 1024 },
      (err, result) => (err ? reject(err) : resolve(result)),
    ),
  );
}
