"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { articles } from "@/content/articles";
import { services } from "@/content/services";
import { database, keyFor } from "@/lib/database.mts";
import { current, digest, cookieName, canPublish } from "@/lib/staff";
import { encodeStory, readStory, storySchema, layoutIssue } from "@/lib/story";
import { covers } from "@/content/covers";

async function verifyPassword(email: string, password: string) {
  const db = database();
  if (!db || password.length > 256) return;
  const row = await db.get<{
    salt: string;
    hash: string;
    retry: string | number;
  }>("SELECT salt,hash,retry FROM staff WHERE email=?", email);
  if (row && Number(row.retry) > Date.now()) return;
  const key = await keyFor(
    password,
    String(row?.salt ?? "00000000000000000000000000000000"),
  );
  if (!row || !timingSafeEqual(key, Buffer.from(String(row.hash), "hex"))) {
    if (row)
      await db.run(
        "UPDATE staff SET failures=(failures+1)%5,retry=CASE WHEN failures>=4 THEN ? ELSE retry END WHERE email=?",
        Date.now() + 300000,
        email,
      );
    return;
  }
  return row;
}

export async function signIn(data: FormData) {
  const db = database();
  const email = String(data.get("email")).trim().toLowerCase();
  const password = String(data.get("password"));
  const fail = "/studio?notice=login";
  if (!db || email.length > 254 || password.length > 256) redirect(fail);
  const row = await verifyPassword(email, password);
  if (!row) redirect(fail);
  const token = randomBytes(32).toString("hex"),
    lifetime = 8 * 3600;
  await db.run("DELETE FROM sessions WHERE expires<=?", Date.now());
  const created = await db.run(
    "INSERT INTO sessions(token,email,expires) SELECT ?,email,? FROM staff WHERE email=? AND hash=? AND retry<=?",
    digest(token),
    Date.now() + lifetime * 1000,
    email,
    row.hash,
    Date.now(),
  );
  if (!created) redirect(fail);
  await db.run(
    "UPDATE staff SET failures=0,retry=0 WHERE email=? AND hash=?",
    email,
    row.hash,
  );
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/studio",
    maxAge: lifetime,
  });
  redirect("/studio");
}
export async function signOut() {
  const store = await cookies();
  const token = store.get(cookieName)?.value;
  if (token)
    await database()?.run("DELETE FROM sessions WHERE token=?", digest(token));
  store.delete({ name: cookieName, path: "/studio" });
  redirect("/studio");
}

const schema = z.object({
  kind: z.literal("article"),
  id: z.coerce.number().int().nonnegative().max(2147483647),
  revision: z.coerce.number().int().nonnegative().max(2147483647),
  title: z.string().trim().min(1).max(120),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    .max(85),
  category: z.string().trim().max(120),
  description: z.string().trim().max(200),
  image: z.string().refine((id) => covers.some((c) => c.id === id)),
  body: z.string().max(250000),
  action: z.enum(["draft", "publish"]),
});
export async function save(_prev: string, data: FormData) {
  const member = await current();
  if (!member)
    return "Your session has ended. Copy your changes before signing in again.";
  if (!canPublish(member)) return "This account cannot publish articles.";
  const result = schema.safeParse(Object.fromEntries(data));
  if (!result.success)
    return "Check the headline, web address, cover and field limits.";
  const {
    id,
    revision,
    title,
    category,
    slug,
    description,
    body,
    image,
    action,
  } = result.data;
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return "Check the article content before saving.";
  }
  const parsed = storySchema.safeParse(json);
  if (!parsed.success)
    return "Use the formatting tools and check that links use HTTPS or start with a single slash.";
  const story = parsed.data;
  if (story.service && !services.some((s) => s.slug === story.service))
    return "Choose a service from the list.";
  const published = Number(action === "publish");
  if (published) {
    if (!category || !description)
      return "Add a topic and summary before publishing.";
    const issue = layoutIssue(story.doc);
    if (issue) return issue;
  }
  const db = database()!;
  const duplicate =
    "Choose a different web address. This one is already in use.";
  if (articles.some((a) => a.slug === slug)) return duplicate;
  const currentEntry = id
    ? await db.get<{ body: string }>(
        "SELECT body FROM entries WHERE id=? AND revision=? AND kind='article' AND slug=?",
        id,
        revision,
        slug,
      )
    : undefined;
  const conflict =
    "This version is out of date. Copy your text and reopen the latest article.";
  if (id && !currentEntry) return conflict;
  const firstPublished = currentEntry
    ? readStory(currentEntry.body).publishedAt
    : undefined;
  story.publishedAt =
    firstPublished ?? (published ? new Date().toISOString() : undefined);
  const fields = [
    title,
    category,
    description,
    encodeStory(story),
    image,
    published,
  ];
  if (id) {
    const changed = await db.run(
      "UPDATE entries SET title=?,category=?,description=?,body=?,image=?,published=?,revision=revision+1,modified=CURRENT_TIMESTAMP WHERE id=? AND revision=? AND kind='article' AND slug=?",
      ...fields,
      id,
      revision,
      slug,
    );
    if (!changed) return conflict;
  } else {
    const added = await db.run(
      "INSERT INTO entries(title,category,description,body,image,published,kind,slug,closing) VALUES(?,?,?,?,?,?,'article',?,'') ON CONFLICT(slug) DO NOTHING",
      ...fields,
      slug,
    );
    if (!added) return duplicate;
  }
  revalidatePath("/insights");
  revalidatePath("/insights/" + slug);
  revalidatePath("/sitemap.xml");
  redirect("/studio?notice=" + (published ? "published" : "draft"));
}

export async function changePassword(_prev: string, data: FormData) {
  const member = await current();
  if (!member) return "Your session has ended. Please sign in again.";
  const next = String(data.get("next") ?? "");
  const previous = String(data.get("previous") ?? "");
  if (next.trim().length < 15 || next.length > 256 || next === previous)
    return "Use a different password of 15 to 256 characters.";
  if (next !== data.get("repeat")) return "The two new passwords must match.";
  const row = await verifyPassword(member.email, previous);
  if (!row) return "Check your current password or try again in five minutes.";
  const db = database()!;
  const salt = randomBytes(16).toString("hex");
  const hash = (await keyFor(next, salt)).toString("hex");
  const changed = await db.run(
    "UPDATE staff SET salt=?,hash=?,failures=0,retry=0 WHERE email=? AND hash=?",
    salt,
    hash,
    member.email,
    row.hash,
  );
  if (!changed) return "Your account has changed. Please sign in again.";
  await db.run("DELETE FROM sessions WHERE email=?", member.email);
  (await cookies()).delete({ name: cookieName, path: "/studio" });
  redirect("/studio?notice=changed");
}

type Result = { message: string; password?: string };
const accessInput = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("create"),
    role: z.enum(["marketing", "editor"]),
  }),
  z.object({
    action: z.literal("role"),
    role: z.enum(["marketing", "editor"]),
  }),
  z.object({ action: z.literal("reset") }),
  z.object({ action: z.literal("remove"), confirm: z.literal("yes") }),
]);

export async function manageStaff(
  _prev: Result,
  data: FormData,
): Promise<Result> {
  const member = await current();
  if (member?.role !== "superadmin")
    return { message: "Only the super admin can manage access." };
  const email = String(data.get("email") ?? "")
    .trim()
    .toLowerCase();
  const input = accessInput.safeParse(Object.fromEntries(data));
  if (
    !input.success ||
    !z.email().max(254).safeParse(email).success ||
    email === member.email
  )
    return {
      message:
        "Check the work email and access settings. You cannot edit your own privileges.",
    };
  const db = database()!;
  const { action } = input.data;
  let changed = 0;
  let password: string | undefined;
  if (action === "remove") {
    changed = await db.run(
      "DELETE FROM staff WHERE email=? AND email NOT IN (SELECT email FROM site_admin)",
      email,
    );
  } else if (action === "role") {
    changed = await db.run(
      "UPDATE staff SET role=? WHERE email=? AND email NOT IN (SELECT email FROM site_admin)",
      input.data.role,
      email,
    );
  } else {
    password = randomBytes(24).toString("base64url");
    const salt = randomBytes(16).toString("hex");
    const hash = (await keyFor(password, salt)).toString("hex");
    changed =
      action === "create"
        ? await db.run(
            "INSERT INTO staff(email,role,salt,hash) VALUES(?,?,?,?) ON CONFLICT(email) DO NOTHING",
            email,
            input.data.role,
            salt,
            hash,
          )
        : await db.run(
            "UPDATE staff SET salt=?,hash=?,failures=0,retry=0 WHERE email=? AND email NOT IN (SELECT email FROM site_admin)",
            salt,
            hash,
            email,
          );
  }
  if (!changed)
    return {
      message:
        action === "create"
          ? "That email already has access."
          : "This account is no longer available.",
    };
  if (action === "reset" || action === "role")
    await db.run("DELETE FROM sessions WHERE email=?", email);
  revalidatePath("/studio");
  return {
    message:
      {
        create: "Account created for ",
        reset: "Password reset for ",
        role: "Permissions updated for ",
        remove: "Access removed for ",
      }[action] +
      email +
      ".",
    password,
  };
}
