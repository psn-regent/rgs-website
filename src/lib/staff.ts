import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { database } from "./database.mts";
export const cookieName = "rgs_editor";
export const digest = (token: string) =>
  createHash("sha256").update(token).digest("hex");
export type Member = {
  email: string;
  role: "superadmin" | "editor" | "marketing" | "hr";
};
export async function current() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return;
  return database()?.get<Member>(
    "SELECT CASE WHEN a.id=1 THEN 'superadmin' ELSE staff.role END AS role,staff.email FROM sessions JOIN staff USING(email) LEFT JOIN site_admin a ON a.email=staff.email WHERE token=? AND expires>?",
    digest(token),
    Date.now(),
  );
}
export function permits(member: Member, kind: "article" | "job") {
  if (kind === "job" && process.env.EMPSURE_PUBLIC_JOBS_URL) return false;
  return (
    member.role === "superadmin" ||
    member.role === "editor" ||
    member.role === (kind === "job" ? "hr" : "marketing")
  );
}
