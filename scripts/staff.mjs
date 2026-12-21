import { randomBytes } from "node:crypto";
import { administer, keyFor } from "../src/lib/database.mts";
const [command, input = "", role] = process.argv.slice(2);
const email = input.trim().toLowerCase();
if (command === "init") {
  if (!process.env.RGS_DATABASE_URL)
    throw Error(
      "Set RGS_DATABASE_URL to the website database before cloud setup.",
    );
  await administer(async (db) => {
    await db.get("SELECT id,revision FROM entries LIMIT 1");
    await db.get("SELECT role FROM staff JOIN sessions USING(email) LIMIT 1");
  });
  console.log("Website PostgreSQL storage verified.");
  process.exit(0);
}
if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
  email.length > 254 ||
  !["create", "reset", "remove"].includes(command) ||
  (command === "create" &&
    !["hr", "marketing", "editor", "superadmin"].includes(role))
) {
  console.error(
    "npm run staff -- create <email> <marketing|hr|editor|superadmin>   or   npm run staff -- <reset|remove> <email>",
  );
  process.exit(1);
}
const password = randomBytes(24).toString("base64url"),
  salt = randomBytes(16).toString("hex");
const hash = (await keyFor(password, salt)).toString("hex");
await administer(async (db) => {
  const exists = Boolean(
    await db.get("SELECT 1 FROM staff WHERE email=?", email),
  );
  if (exists === (command === "create")) {
    throw Error(exists ? "Account already exists." : "Unknown account.");
  }
  if (
    command === "remove" &&
    (await db.get("SELECT id FROM site_admin WHERE email=?", email))
  )
    throw Error(
      "The site owner cannot be removed. Reset the password instead.",
    );
  if (command === "remove")
    await db.run("DELETE FROM staff WHERE email=?", email);
  if (command === "create")
    await db.run(
      "INSERT INTO staff(email,role,salt,hash) VALUES(?,?,?,?)",
      email,
      role === "superadmin" ? "editor" : role,
      salt,
      hash,
    );
  if (command === "create" && role === "superadmin") {
    if (await db.get("SELECT id FROM site_admin WHERE id=1"))
      throw Error("The site already has a super admin.");
    await db.run("INSERT INTO site_admin(id,email) VALUES(1,?)", email);
  }
  if (command === "reset") {
    await db.run(
      "UPDATE staff SET salt=?,hash=?,failures=0,retry=0 WHERE email=?",
      salt,
      hash,
      email,
    );
    await db.run("DELETE FROM sessions WHERE email=?", email);
  }
});
if (command !== "remove")
  console.log(
    "Save this generated password in a password manager. It is displayed only once.\n" +
      password,
  );
else console.log("Staff account and active sessions removed.");
