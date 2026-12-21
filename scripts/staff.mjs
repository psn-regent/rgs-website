import { randomBytes } from "node:crypto";
import { database, keyFor } from "../src/lib/database.mts";
const [command, input = "", role] = process.argv.slice(2);
const email = input.trim().toLowerCase();
if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
  email.length > 254 ||
  !["create", "reset", "remove"].includes(command) ||
  (command === "create" && !["hr", "marketing", "editor"].includes(role))
) {
  console.error(
    "npm run staff -- create <email> <marketing|hr|editor>   or   npm run staff -- <reset|remove> <email>",
  );
  process.exit(1);
}
const db = database(true);
const password = randomBytes(24).toString("base64url"),
  salt = randomBytes(16).toString("hex");
const hash = (await keyFor(password, salt)).toString("hex");
db.exec("BEGIN IMMEDIATE");
const exists = Boolean(
  db.prepare("SELECT 1 FROM staff WHERE email=?").get(email),
);
if (exists === (command === "create")) {
  db.exec("ROLLBACK");
  throw Error(exists ? "Account already exists." : "Unknown account.");
}
if (command === "remove")
  db.prepare("DELETE FROM staff WHERE email=?").run(email);
if (command === "create")
  db.prepare("INSERT INTO staff(email,role,salt,hash) VALUES(?,?,?,?)").run(
    email,
    role,
    salt,
    hash,
  );
if (command === "reset") {
  db.prepare(
    "UPDATE staff SET salt=?, hash=?,failures=0,retry=0 WHERE email=?",
  ).run(salt, hash, email);
  db.prepare("DELETE FROM sessions WHERE email=?").run(email);
}
db.exec("COMMIT");
if (command !== "remove")
  console.log(
    "Save this generated password in a password manager. It is displayed only once.\n" +
      password,
  );
else console.log("Staff account and active sessions removed.");
