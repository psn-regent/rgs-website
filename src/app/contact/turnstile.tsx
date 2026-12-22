"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Widget = {
  render(
    element: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme: "dark";
      size: "compact" | "flexible";
      appearance: "interaction-only";
      "response-field": false;
      retry: "never";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
      "timeout-callback": () => void;
    },
  ): string;
  remove(id: string): void;
};

// An empty token is pending, null means the visitor needs a retry or fallback.
export function Turnstile({
  siteKey,
  onToken,
}: {
  siteKey: string;
  onToken: (value: string | null) => void;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      const timeout = window.setTimeout(() => onToken(null), 15000);
      return () => window.clearTimeout(timeout);
    }
    const api = (window as Window & { turnstile?: Widget }).turnstile;
    const node = mount.current;
    if (!api || !node) {
      onToken(null);
      return;
    }
    let active = true;
    const fail = () => {
      if (active) onToken(null);
    };
    try {
      const id = api.render(node, {
        sitekey: siteKey,
        action: "contact",
        theme: "dark",
        size: node.clientWidth >= 300 ? "flexible" : "compact",
        appearance: "interaction-only",
        "response-field": false,
        retry: "never",
        callback: (token) => {
          if (active) onToken(token);
        },
        "expired-callback": fail,
        "timeout-callback": fail,
        "error-callback": fail,
      });
      return () => {
        active = false;
        api.remove(id);
      };
    } catch {
      fail();
    }
  }, [siteKey, loaded, onToken]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setLoaded(true)}
        onError={() => onToken(null)}
      />
      <div ref={mount} />
    </>
  );
}
