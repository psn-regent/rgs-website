import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdirSync } from "node:fs";
import { join, isAbsolute } from "node:path";
import { homedir } from "node:os";
import { scrypt } from "node:crypto";

// The CLI and Next server must use the same private, persistent directory.
let instance: DatabaseSync | undefined;
export function database(create = false) {
  if (process.env.VERCEL === "1") return;
  if (instance) return instance;
  const dir = process.env.RGS_DATA_DIR || join(homedir(), ".rgs-website");
  if (!isAbsolute(dir))
    throw Error("Set RGS_DATA_DIR to an absolute path outside the web root.");
  const file = join(dir, "editor.sqlite");
  if (!create && !existsSync(file)) return;
  if (create) mkdirSync(dir, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA busy_timeout=3000;
 PRAGMA foreign_keys=ON;
 CREATE TABLE IF NOT EXISTS staff(
  email TEXT PRIMARY KEY, role TEXT NOT NULL CHECK(role IN ('marketing','hr','editor')),
  salt TEXT NOT NULL, hash TEXT NOT NULL, failures INTEGER DEFAULT 0, retry INTEGER DEFAULT 0);
 CREATE TABLE IF NOT EXISTS sessions(
  token TEXT PRIMARY KEY, email TEXT NOT NULL REFERENCES staff(email) ON DELETE CASCADE, expires INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS entries(
  id INTEGER PRIMARY KEY,kind TEXT NOT NULL CHECK(kind IN ('article','job')),
  title TEXT NOT NULL,slug TEXT UNIQUE NOT NULL,category TEXT NOT NULL,description TEXT NOT NULL,
  body TEXT NOT NULL, image TEXT NOT NULL,closing TEXT NOT NULL, published INTEGER NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1,modified TEXT DEFAULT CURRENT_TIMESTAMP);
 `);
  instance = db;
  return db;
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
