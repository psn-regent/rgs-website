import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { database } from "./database.mts";
export const cookieName = "rgs_editor";
export const digest = (token: string) =>
  createHash("sha256").update(token).digest("hex");
type Member = { email: string; role: "editor" | "marketing" | "hr" };
export async function current() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return;
  return database()
    ?.prepare(
      "SELECT staff.role,staff.email FROM sessions JOIN staff USING(email) WHERE token=? AND expires>?",
    )
    .get(digest(token), Date.now()) as Member | undefined;
}
export function permits(member: Member, kind: "article" | "job") {
  if (kind === "job" && process.env.EMPSURE_PUBLIC_JOBS_URL) return false;
  return (
    member.role === "editor" ||
    member.role === (kind === "job" ? "hr" : "marketing")
  );
}
