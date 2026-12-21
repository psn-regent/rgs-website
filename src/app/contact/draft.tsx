"use client";
import { useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { menuServices } from "@/content/services";
import { site } from "@/content/site";
export function Draft({ topic, initial }: { topic?: string; initial: string }) {
  const [subject, setSubject] = useState(topic ?? "General enquiry");
  const [body, setBody] = useState(initial);
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        "To: " + site.email + "\nSubject: " + subject + "\n\n" + body,
      );
      setStatus("Draft copied. Paste it into your email app to send.");
    } catch {
      setStatus(
        "Select your message and copy it manually, then email " +
          site.email +
          ".",
      );
    }
  }
  return (
    <section className="sheet">
      <h2>Start a conversation</h2>
      <p>
        Prepare a draft, then review and send it in your email app. Please leave
        out student and staff details.
      </p>
      <label>
        Your topic
        <select
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            setStatus("");
          }}
        >
          {[
            "General enquiry",
            ...menuServices.map((s) => s.name),
            "Careers",
            "Website accessibility",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        How can we help?
        <textarea
          rows={5}
          maxLength={500}
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            setStatus("");
          }}
        />
      </label>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {!body && (
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setBody(
                "We’re planning for…\n\nOur team currently…\n\nWe’d like to improve…\n\nOur next deadline is…",
              );
              setStatus("");
            }}
          >
            Use a starter template
          </button>
        )}
        <span className="text-sm">{body.length} / 500</span>
      </div>
      <div className="flex flex-wrap items-center gap-5 mt-6">
        <a
          className="pill"
          href={
            "mailto:" +
            site.email +
            "?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(body)
          }
          onClick={() =>
            setStatus(
              "If your email app didn’t open, copy your draft and send it to " +
                site.email +
                ".",
            )
          }
        >
          Open email app <ArrowUpRight />
        </a>
        <button className="text-link" onClick={copy}>
          <Copy size={18} />
          Copy draft
        </button>
      </div>
      <p role="status">{status}</p>
    </section>
  );
}
