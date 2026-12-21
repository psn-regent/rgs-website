"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { articles } from "@/content/articles";
import { services } from "@/content/services";
import { database, keyFor } from "@/lib/database.mts";
import { current, digest, cookieName, permits } from "@/lib/staff";
import { today } from "@/lib/vacancies";

export async function signIn(data: FormData) {
  const db = database();
  const email = String(data.get("email")).trim().toLowerCase();
  const password = String(data.get("password"));
  const fail = "/studio?notice=login";
  if (!db || email.length > 254 || password.length > 256) redirect(fail);
  const row = db
    .prepare("SELECT salt,hash,retry FROM staff WHERE email=?")
    .get(email);
  if (row && Number(row.retry) > Date.now()) redirect(fail);
  const key = await keyFor(
    password,
    String(row?.salt ?? "00000000000000000000000000000000"),
  );
  if (!row || !timingSafeEqual(key, Buffer.from(String(row.hash), "hex"))) {
    if (row)
      db.prepare(
        "UPDATE staff SET failures=(failures+1)%5,retry=CASE WHEN failures>=4 THEN ? ELSE retry END WHERE email=?",
      ).run(Date.now() + 300000, email);
    redirect(fail);
  }
  const token = randomBytes(32).toString("hex"),
    lifetime = 8 * 3600;
  db.prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
  db.prepare("UPDATE staff SET failures=0,retry=0 WHERE email=?").run(email);
  const created = db
    .prepare(
      "INSERT INTO sessions SELECT ?,email,? FROM staff WHERE email=? AND hash=?",
    )
    .run(digest(token), Date.now() + lifetime * 1000, email, row.hash);
  if (!created.changes) redirect(fail);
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
    database()
      ?.prepare("DELETE FROM sessions WHERE token=?")
      .run(digest(token));
  store.delete({ name: cookieName, path: "/studio" });
  redirect("/studio");
}

const schema = z.object({
  kind: z.enum(["article", "job"]),
  id: z.coerce.number().int().nonnegative(),
  revision: z.coerce.number().int().nonnegative(),
  title: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(120),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    .max(85)
    .optional(),
  description: z.string().trim().min(1).max(200).optional(),
  body: z.string().trim().min(1).max(16000),
  closing: z.iso.date().optional(),
  image: z.string().optional(),
  action: z.enum(["draft", "publish"]),
});
export async function save(_prev: string, data: FormData) {
  const member = await current();
  if (!member)
    return "Your session has ended. Copy your changes before signing in again.";
  const result = schema.safeParse(Object.fromEntries(data));
  if (!result.success)
    return "Please check all required fields and length limits.";
  const {
    kind,
    id,
    revision,
    title,
    category,
    description,
    body,
    image,
    closing,
    action,
  } = result.data;
  if (!permits(member, kind)) return "This account cannot publish here.";
  const db = database()!;
  const published = Number(action === "publish");
  if (kind === "job" && (!closing || (published && closing < today())))
    return "Use today’s date or a future date to publish a vacancy.";
  const slug =
    kind === "article"
      ? result.data.slug
      : "job-" + (id || randomBytes(12).toString("hex"));
  if (
    !slug ||
    articles.some((a) => a.slug === slug) ||
    db.prepare("SELECT id FROM entries WHERE slug=? AND id<>?").get(slug, id)
  )
    return "Choose a different web address. This one is already in use.";
  if (
    kind === "article" &&
    (!description || !services.some((s) => s.image === image))
  )
    return "Add a summary and choose an illustration.";
  const fields = [
    title,
    category,
    description ?? "",
    body,
    image ?? "",
    closing ?? "",
    published,
  ];
  if (id) {
    const changed = db
      .prepare(
        "UPDATE entries SET title=?,category=?,description=?,body=?,image=?,closing=?,published=?,revision=revision+1,modified=CURRENT_TIMESTAMP WHERE id=? AND revision=? AND kind=? AND (kind='job' OR slug=?)",
      )
      .run(...fields, id, revision, kind, slug);
    if (!changed.changes)
      return "This version is out of date. Copy your text and reopen the latest entry.";
  } else {
    db.prepare(
      "INSERT INTO entries(title,category,description,body,image,closing,published,kind,slug) VALUES(?,?,?,?,?,?,?,?,?)",
    ).run(...fields, kind, slug);
  }
  revalidatePath(kind === "job" ? "/careers" : "/insights");
  if (kind === "article") revalidatePath("/insights/" + slug);
  redirect("/studio?notice=" + (published ? "published" : "draft"));
}
