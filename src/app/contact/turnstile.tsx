"use client";

import { useEffect, useRef } from "react";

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

// Keep a successful SDK load across navigations. Discard failed loads so a
// retry actually fetches the script again without reloading the visitor's form.
let loading: Promise<Widget> | undefined;
function loadWidget() {
  const sdk = () => (window as Window & { turnstile?: Widget }).turnstile;
  const existing = sdk();
  if (existing) return Promise.resolve(existing);
  return (loading ??= new Promise<Widget>((resolve, reject) => {
    const script = document.createElement("script");
    const timeout = window.setTimeout(fail, 15000);
    function fail() {
      window.clearTimeout(timeout);
      script.onerror = script.onload = null;
      script.remove();
      loading = undefined;
      reject(new Error("Spam check unavailable"));
    }
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onerror = fail;
    script.onload = () => {
      window.clearTimeout(timeout);
      const api = sdk();
      if (api) resolve(api);
      else fail();
    };
    document.head.appendChild(script);
  }));
}

// An empty token is pending, null means the visitor needs a retry or fallback.
export function Turnstile({
  siteKey,
  onToken,
}: {
  siteKey: string;
  onToken: (value: string | null) => void;
}) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    let remove: (() => void) | undefined;
    const fail = () => {
      if (active) onToken(null);
    };
    async function render() {
      const api = await loadWidget();
      const node = mount.current;
      if (!active || !node) return;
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
      remove = () => api.remove(id);
    }
    void render().catch(fail);
    return () => {
      active = false;
      remove?.();
    };
  }, [siteKey, onToken]);

  return <div ref={mount} />;
}
