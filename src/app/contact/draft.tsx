"use client";
import { useSearchParams } from "next/navigation";
import { pilots } from "@/content/pilots";
import { useState } from "react";
import { ArrowUpRight, Copy, Send, ChevronDown, Wand2 } from "lucide-react";
import { menuServices } from "@/content/services";
import { site } from "@/content/site";
export function Enquiry() {
  const query = useSearchParams();
  const service = menuServices.find((s) => s.name === query.get("service"));
  const topic = query.get("product") === "EmpSure" ? "EmpSure" : service?.name;
  const items = query.getAll("item");
  const selected =
    topic !== "EmpSure" && service
      ? pilots[service.slug].priorities.filter((_, i) =>
          items.includes(String(i)),
        )
      : [];
  const initial = selected.length
    ? "We’d like to discuss the following priorities with your team.\n\n" +
      selected.map((item) => "• " + item).join("\n")
    : "";
  return <Draft key={topic + initial} topic={topic} initial={initial} />;
}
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
    <section className="compose">
      <div className="compose-title">
        <h2>Write to us</h2>
        <Send size={30} strokeWidth={1.5} />
      </div>
      <p>Prepare a draft here. Review and send it from your email app.</p>
      <label>
        Your topic
        <span className="topic-field">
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
              "EmpSure",
              "Careers",
              "Website accessibility",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ChevronDown size={20} />
        </span>
      </label>
      <label>
        How can we help?
        <textarea
          placeholder="Tell us what’s happening, who it affects and what you’d like to change."
          aria-describedby="message-note"
          rows={4}
          maxLength={500}
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            setStatus("");
          }}
        />
      </label>
      <div className="compose-tools">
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
            <Wand2 size={17} />
            Use a starter template
          </button>
        )}
        <span className="text-sm">{body.length} / 500</span>
      </div>
      <p id="message-note">
        Please leave out personal records, customer data and staff details.
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5">
        <a
          className="pill light"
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
