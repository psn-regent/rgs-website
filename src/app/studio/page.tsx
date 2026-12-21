import Link from "next/link";
import { notFound } from "next/navigation";
import { studioEnabled } from "@/lib/hosting";
import { today } from "@/lib/vacancies";
import { StaffAccess, PasswordForm } from "./access";
import { current, permits, type Member } from "@/lib/staff";
import { database } from "@/lib/database.mts";
import { services } from "@/content/services";
import type { Entry } from "@/lib/publishing";
import { Editor } from "./editor";
import { signIn, signOut } from "./actions";
export const metadata = {
  title: "Staff publishing",
  robots: { index: false, follow: false },
};
export default async function Studio({ searchParams }: PageProps<"/studio">) {
  if (!studioEnabled) notFound();
  const query = await searchParams;
  const member = await current();
  if (!member)
    return (
      <div className="wrap section prose-page">
        <form action={signIn} className="sheet">
          <p className="kicker">Staff publishing</p>
          <h1>Staff login</h1>
          {query.notice === "changed" && (
            <p role="status">
              Password changed. Sign in again with your new password.
            </p>
          )}
          {query.notice === "login" && (
            <p role="alert">
              We couldn’t sign you in. Check your details or try again in five
              minutes.
            </p>
          )}
          <label>
            Work email
            <input
              type="email"
              required
              name="email"
              autoComplete="username"
              maxLength={254}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              name="password"
              autoComplete="current-password"
              maxLength={256}
            />
          </label>
          <button type="submit" className="pill mt-7">
            Sign in
          </button>
          <p>
            For website access or a password reset, contact your RGS site
            administrator.
          </p>
        </form>
      </div>
    );
  const db = database()!;
  const owner = member.role === "superadmin";
  const manage = owner && query.access === "manage";
  const password = query.access === "password";
  if (manage || password) {
    return (
      <div className="wrap section prose-page">
        <h1 className="sr-only">
          {manage ? "Manage users" : "Account settings"}
        </h1>
        <Link href="/studio" className="text-link mb-6">
          Back to publishing
        </Link>
        {manage ? (
          <StaffAccess
            members={(
              await db.all<Member>(
                "SELECT staff.email, CASE WHEN a.id=1 THEN 'superadmin' ELSE staff.role END AS role FROM staff LEFT JOIN site_admin a ON a.email=staff.email ORDER BY staff.email",
              )
            ).map(({ email, role }) => ({ email, role }))}
            portal={Boolean(process.env.EMPSURE_PUBLIC_JOBS_URL)}
          />
        ) : (
          <PasswordForm />
        )}
      </div>
    );
  }
  const allowed = (["article", "job"] as const).filter((k) =>
    permits(member, k),
  );
  const kind = allowed.find((k) => query.new === k);
  const selected =
    typeof query.edit === "string" &&
    /^[1-9]\d{0,9}$/.test(query.edit) &&
    Number(query.edit) <= 2147483647
      ? await db.get<Entry>(
          "SELECT * FROM entries WHERE id=?",
          Number(query.edit),
        )
      : undefined;
  const list = (
    await db.all<
      Pick<Entry, "id" | "kind" | "title" | "published" | "closing">
    >(
      "SELECT id,kind,title,published,closing FROM entries ORDER BY modified DESC,id DESC",
    )
  ).filter((e) => allowed.includes(e.kind));
  const day = today();
  return (
    <div className="wrap section prose-page">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h1>Publishing</h1>
        <div className="flex flex-wrap items-center gap-5">
          {owner && (
            <Link className="text-link" href="/studio?access=manage">
              Manage users
            </Link>
          )}
          <Link className="text-link" href="/studio?access=password">
            Change password
          </Link>
          <form action={signOut}>
            <button className="text-link">Sign out</button>
          </form>
        </div>
      </div>
      <p className="my-5 break-all">
        Signed in as {member.email}
        {owner ? " · Super admin" : ""}
      </p>
      {kind || (selected && allowed.includes(selected.kind)) ? (
        <>
          <Link className="text-link mb-5" href="/studio">
            Back to all entries
          </Link>
          <Editor
            kind={kind ?? selected!.kind}
            entry={kind || !selected ? undefined : { ...selected }}
            art={services.map((s) => [s.image, s.name])}
          />
        </>
      ) : (
        <>
          {query.notice === "published" && (
            <p role="status">Published on the website.</p>
          )}
          {query.notice === "draft" && (
            <p role="status">Saved as a private draft.</p>
          )}
          <div className="flex gap-4 flex-wrap my-8">
            {allowed.map((k) => (
              <Link key={k} className="pill" href={"/studio?new=" + k}>
                New {k === "job" ? "vacancy" : "article"}
              </Link>
            ))}
          </div>
          {process.env.EMPSURE_PUBLIC_JOBS_URL &&
            member.role !== "marketing" && (
              <p>Manage public vacancies in EmpSure.</p>
            )}
          {list.map((row) => (
            <Link
              className="entry"
              key={row.id}
              href={"/studio?edit=" + row.id}
            >
              {row.title}
              <span>
                {row.kind === "job" ? "Vacancy" : "Article"} ·{" "}
                {!row.published
                  ? "Draft"
                  : row.kind === "job" && row.closing < day
                    ? "Closed"
                    : "Published"}
              </span>
            </Link>
          ))}
        </>
      )}
    </div>
  );
}
