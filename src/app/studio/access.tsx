"use client";

import { useActionState, useState } from "react";
import { KeyRound, ShieldCheck, UserPlus } from "lucide-react";
import { changePassword, manageStaff } from "./actions";
import css from "./studio.module.css";
import type { Member } from "@/lib/staff";

export function PasswordForm() {
  const [message, submit, pending] = useActionState(changePassword, "");
  return (
    <form action={submit} className={"sheet " + css.password}>
      <p className="kicker">Your account</p>
      <h2>Change password</h2>
      <p>
        Choose at least 15 characters. Changing your password signs you out on
        every device.
      </p>
      <label>
        Current password
        <input
          type="password"
          name="previous"
          autoComplete="current-password"
          required
          maxLength={256}
        />
      </label>
      <label>
        New password
        <input
          type="password"
          name="next"
          autoComplete="new-password"
          required
          minLength={15}
          maxLength={256}
        />
      </label>
      <label>
        Repeat new password
        <input
          type="password"
          name="repeat"
          autoComplete="new-password"
          required
          minLength={15}
          maxLength={256}
        />
      </label>
      {message && <p role="alert">{message}</p>}
      <button className="pill mt-7" disabled={pending}>
        Save password
      </button>
    </form>
  );
}

const roles = {
  marketing: "Marketing · Articles",
  hr: "No publishing access",
  editor: "Editor · Articles",
  superadmin: "Super admin",
};

export function StaffAccess({ members }: { members: Member[] }) {
  const [result, submit, pending] = useActionState(manageStaff, {
    message: "",
  });
  const [selected, choose] = useState("");
  const [hidden, hide] = useState(false);
  const entry = members.find(
    (m) => m.email === selected && m.role !== "superadmin",
  );
  const owner = members.find((m) => m.role === "superadmin");
  return (
    <div className={css.people}>
      <section>
        <p className="kicker">Super admin</p>
        <h2>Staff access</h2>
        <p className="mt-4">
          Marketing and editors can publish articles. Only the super admin can
          manage accounts. Changing access or resetting a password ends active
          sessions.
        </p>

        <div className="entry mt-6">
          <strong className="break-all">{owner?.email}</strong>
          <span>Super admin</span>
        </div>
        {members
          .filter((m) => m.role !== "superadmin")
          .map((m) => (
            <button
              key={m.email}
              type="button"
              disabled={pending}
              className="entry w-full text-left"
              aria-pressed={entry?.email === m.email}
              onClick={() => {
                choose(m.email);
                hide(true);
              }}
            >
              <strong className="break-all">{m.email}</strong>
              <span>{roles[m.role]}</span>
            </button>
          ))}
        {entry && (
          <button
            type="button"
            disabled={pending}
            className="text-link mt-4"
            onClick={() => {
              choose("");
              hide(true);
            }}
          >
            <UserPlus aria-hidden="true" size={18} />
            Add another user
          </button>
        )}
      </section>
      <div>
        <form
          className="sheet"
          key={entry?.email ?? "new"}
          action={submit}
          onSubmit={() => hide(false)}
        >
          <p className="kicker">{entry ? "Permissions" : "New account"}</p>
          <h2>{entry ? "Manage access" : "Add staff member"}</h2>
          <label>
            Work email
            <input
              name="email"
              type="email"
              defaultValue={entry?.email}
              readOnly={!!entry}
              autoComplete="off"
              maxLength={254}
              required
            />
          </label>
          <label>
            Role
            <select name="role" defaultValue={entry?.role ?? "marketing"}>
              {entry?.role === "hr" && (
                <option value="hr" disabled>
                  No publishing access
                </option>
              )}
              {(["marketing", "editor"] as const).map((role) => (
                <option value={role} key={role}>
                  {roles[role]}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap items-center gap-4 mt-6">
            {entry ? (
              <>
                <button
                  type="submit"
                  className="pill"
                  name="action"
                  value="role"
                  disabled={pending}
                >
                  <ShieldCheck size={18} aria-hidden="true" />
                  Save permissions
                </button>
                <button
                  type="submit"
                  className="text-link"
                  name="action"
                  value="reset"
                  disabled={pending}
                >
                  <KeyRound size={18} aria-hidden="true" />
                  Reset password
                </button>
              </>
            ) : (
              <button
                type="submit"
                className="pill"
                name="action"
                value="create"
                disabled={pending}
              >
                <UserPlus size={18} aria-hidden="true" />
                Create account
              </button>
            )}
          </div>
          {entry && (
            <details name="staff-access" className="mt-6">
              <summary>Remove access</summary>
              <p>
                Removing this account signs the user out. Published work stays
                on the site.
              </p>
              <label>
                Confirm removal
                <select name="confirm" defaultValue="no">
                  <option value="no">Keep this account</option>
                  <option value="yes">Yes, remove this account</option>
                </select>
              </label>
              <button
                type="submit"
                className="text-link mt-4"
                name="action"
                value="remove"
                disabled={pending}
              >
                Remove account
              </button>
            </details>
          )}
        </form>
        {result.message && !pending && !hidden && (
          <div className="sheet mt-5">
            <p role="status" className="break-words">
              {result.message}
            </p>
            {result.password && (
              <>
                <p>
                  Save this password now and share it through a password
                  manager. It cannot be retrieved later.
                </p>
                <label>
                  Generated password
                  <input
                    type="text"
                    autoComplete="off"
                    readOnly
                    value={result.password}
                    onFocus={(e) => e.target.select()}
                  />
                </label>
                <button
                  type="button"
                  className="text-link mt-4"
                  onClick={() => hide(true)}
                >
                  Dismiss password
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
