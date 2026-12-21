"use client";

import Image from "next/image";
import { useLayoutEffect, useState, type PointerEvent } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Eye, EyeOff, KeyRound, Mail, Plus } from "lucide-react";
import { usePreferences } from "@/components/experience";
import { signIn } from "./actions";
import styles from "./login.module.css";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className={styles.submit} type="submit" disabled={pending}>
      {pending ? "Signing in…" : "Sign in"}{" "}
      <ArrowRight size={20} aria-hidden="true" />
    </button>
  );
}

export function StudioLogin({ notice }: { notice?: string }) {
  const [visible, setVisible] = useState(false);
  const { reduce } = usePreferences();
  useLayoutEffect(() => {
    // Chrome can restore the previous footer position even after pageshow.
    // Set this on the login entry before the user reloads it.
    history.scrollRestoration = "manual";
    function start() {
      if (
        window.location.hash ||
        document.activeElement?.matches("input, textarea, select")
      )
        return;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    start();
    window.addEventListener("pageshow", start);
    return () => {
      window.removeEventListener("pageshow", start);
      history.scrollRestoration = "auto";
    };
  }, [notice]);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.style.setProperty("--dx", x * 18 + "px");
    card.style.setProperty("--dy", y * 16 + "px");
  }
  return (
    <section aria-labelledby="studio-title" className={styles.stage}>
      <div className={styles.card}>
        <div
          className={styles.cover}
          onPointerMove={follow}
          onPointerLeave={({ currentTarget }) => {
            currentTarget.style.removeProperty("--dx");
            currentTarget.style.removeProperty("--dy");
          }}
        >
          <div className={styles.identity}>
            <h1 id="studio-title">
              RGS <em className="editorial">Studio</em>
            </h1>
            <p>Publish insights and manage job openings.</p>
          </div>
          <div className={styles.art} aria-hidden="true">
            <Image
              src="/studio-layers.svg"
              width={620}
              height={440}
              alt=""
              priority
              unoptimized
            />
          </div>
        </div>
        <form
          className={styles.form}
          action={signIn}
          onSubmit={() => setVisible(false)}
        >
          <p className="kicker">Staff login</p>
          <h2>
            Welcome back<span>.</span>
          </h2>
          <p className={styles.intro}>Sign in with your RGS work account.</p>
          {notice === "changed" && (
            <p className={styles.notice} role="status">
              Password changed. Sign in again with your new password.
            </p>
          )}
          {notice === "login" && (
            <p className={styles.notice} role="alert">
              We couldn’t sign you in. Check your email and password or try
              again in five minutes.
            </p>
          )}
          <label htmlFor="studio-email">Work email</label>
          <div className={styles.field}>
            <Mail size={20} aria-hidden="true" />
            <input
              type="email"
              required
              id="studio-email"
              name="email"
              autoComplete="username"
              spellCheck={false}
              autoCapitalize="none"
              maxLength={254}
              placeholder="you@rgsin.com"
            />
          </div>
          <label htmlFor="studio-password">Password</label>
          <div className={styles.field}>
            <KeyRound size={20} aria-hidden="true" />
            <input
              type={visible ? "text" : "password"}
              required
              id="studio-password"
              name="password"
              autoComplete="current-password"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={256}
              placeholder="Your password"
            />
            <button
              className={styles.eye}
              type="button"
              aria-label={visible ? "Hide password" : "Show password"}
              aria-controls="studio-password"
              onClick={() => setVisible(!visible)}
            >
              {visible ? (
                <EyeOff size={20} aria-hidden="true" />
              ) : (
                <Eye size={20} aria-hidden="true" />
              )}
            </button>
          </div>
          <Submit />
          <details name="studio-help" className={styles.help}>
            <summary>
              Need help signing in? <Plus size={17} aria-hidden="true" />
            </summary>
            <p>
              For a new account or a password reset, contact your RGS website
              administrator. If your account is temporarily locked, wait five
              minutes before trying again.
            </p>
          </details>
        </form>
      </div>
    </section>
  );
}
