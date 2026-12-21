import Link from "next/link";
import { notFound } from "next/navigation";
import { studioEnabled } from "@/lib/hosting";
import Image from "next/image";
import { Library, type Row } from "./library";
import { articles } from "@/content/articles";
import { LibraryBig, KeyRound, LogOut, UsersRound } from "lucide-react";
import css from "./studio.module.css";
import { StaffAccess, PasswordForm } from "./access";
import { current, canPublish, type Member } from "@/lib/staff";
import { database } from "@/lib/database.mts";
import { services } from "@/content/services";
import type { Entry } from "@/lib/publishing";
import { Editor } from "./editor";
import { signOut } from "./actions";
import { StudioLogin } from "./login";
export const metadata = {
  title: "RGS Studio",
  robots: { index: false, follow: false },
};
export default async function Studio({ searchParams }: PageProps<"/studio">) {
  if (!studioEnabled) notFound();
  const query = await searchParams;
  const member = await current();
  if (!member)
    return (
      <StudioLogin
        notice={typeof query.notice === "string" ? query.notice : undefined}
      />
    );
  const db = database()!;
  const owner = member.role === "superadmin";

  const manage = owner && query.access === "manage";
  const password = query.access === "password";
  const editorial = canPublish(member);
  const editId =
    typeof query.edit === "string" &&
    /^[1-9]\d{0,9}$/.test(query.edit) &&
    Number(query.edit) <= 2147483647
      ? Number(query.edit)
      : 0;
  const entry =
    editorial && editId && !manage && !password
      ? await db.get<Entry>(
          "SELECT id,kind,title,slug,category,description,body,image,published,revision FROM entries WHERE id=? AND kind='article'",
          editId,
        )
      : undefined;
  if (editorial && !manage && !password && (entry || query.new === "article")) {
    return (
      <div className={css.stage}>
        <Editor
          key={entry?.id ?? "new"}
          entry={entry && { ...entry }}
          services={services.map(({ slug, name }) => ({ slug, name }))}
        />
      </div>
    );
  }
  const home = !manage && !password;
  const rows =
    home && editorial
      ? await db.all<Row>(
          "SELECT id,title,category,slug,image,published FROM entries WHERE kind='article' ORDER BY modified DESC,id DESC",
        )
      : [];
  const guides = articles.map(({ title, category, slug, image }) => ({
    title,
    category,
    slug,
    image,
    published: 1,
  }));
  return (
    <div className={css.stage}>
      <div className={css.canvas}>
        <div className={css.banner}>
          <div>
            <h1>
              RGS <em className="editorial">Studio</em>
            </h1>
            <div className={css.user}>
              <span>
                {owner
                  ? "Super admin"
                  : member.role === "hr"
                    ? "Account"
                    : member.role === "marketing"
                      ? "Marketing"
                      : "Editor"}
              </span>
              {member.email}
            </div>
          </div>
          <Image
            src="/studio-layers.svg"
            width={340}
            height={240}
            alt=""
            priority
            unoptimized
          />
        </div>
        <nav aria-label="Studio" className={css.navigation}>
          <Link href="/studio" aria-current={home ? "page" : undefined}>
            <LibraryBig size={19} aria-hidden />
            {home ? "Articles" : "Back to publishing"}
          </Link>
          {owner && (
            <Link
              href="/studio?access=manage"
              aria-current={manage ? "page" : undefined}
            >
              <UsersRound size={19} aria-hidden />
              Manage users
            </Link>
          )}
          <Link
            href="/studio?access=password"
            aria-current={password ? "page" : undefined}
          >
            <KeyRound size={19} aria-hidden />
            Change password
          </Link>
          <form action={signOut}>
            <button>
              <LogOut size={18} aria-hidden />
              Sign out
            </button>
          </form>
        </nav>
        {password ? (
          <PasswordForm />
        ) : manage ? (
          <StaffAccess
            members={(
              await db.all<Member>(
                "SELECT staff.email, CASE WHEN a.id=1 THEN 'superadmin' ELSE staff.role END AS role FROM staff LEFT JOIN site_admin a ON a.email=staff.email ORDER BY staff.email",
              )
            ).map((member) => ({ ...member }))}
          />
        ) : editorial ? (
          <Library
            key={rows.length + "-" + query.notice}
            rows={[...rows.map((row) => ({ ...row })), ...guides]}
            notice={typeof query.notice === "string" ? query.notice : ""}
          />
        ) : (
          <div className={css.panel}>
            <h2>Account access</h2>
            <p>
              Your account has no article permissions. Contact the site
              administrator if you need publishing access.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
