"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/content/site";
import { usePreferences } from "./experience";

export function CopyEmail() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Email copied");
    } catch {
      const link = document.getElementById("footer-email");
      const selection = window.getSelection();
      if (link && selection) {
        selection.selectAllChildren(link);
        setStatus("Use your device’s Copy command");
      } else setStatus("Select the email address to copy it");
    }
  }
  return (
    <div className="footer-copy">
      <button
        type="button"
        aria-label="Copy email address"
        title="Copy email address"
        onClick={copy}
      >
        {status === "Email copied" ? (
          <Check size={17} aria-hidden />
        ) : (
          <Copy size={16} aria-hidden />
        )}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}

export function FooterRule() {
  const rule = useRef<HTMLDivElement>(null);
  const { reduce } = usePreferences();
  useEffect(() => {
    const line = rule.current;
    if (!line || reduce || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) =>
      line.toggleAttribute("data-lit", entry.isIntersecting),
    );
    observer.observe(line);
    return () => {
      observer.disconnect();
      line.removeAttribute("data-lit");
    };
  }, [reduce]);
  return (
    <div className="footer-rule" ref={rule} aria-hidden="true">
      <span />
    </div>
  );
}
