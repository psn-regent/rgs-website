"use client";
import { useSearchParams } from "next/navigation";
import { pilots } from "@/content/pilots";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Turnstile } from "./turnstile";
import {
  firstPrompt,
  messageLimit,
  starters,
  topics,
} from "@/content/enquiries";
import {
  ArrowDownRight,
  LoaderCircle,
  Copy,
  Send,
  ChevronDown,
  Wand2,
} from "lucide-react";
import { menuServices } from "@/content/services";
import { site } from "@/content/site";
export function Enquiry() {
  const query = useSearchParams();
  const requested = query.get("service");
  const service = menuServices.find((s) =>
    requested === "Website design & development"
      ? s.slug === "web-development"
      : s.name === requested,
  );
  const topic =
    query.get("product") === "EmpSure"
      ? "EmpSure"
      : (service?.name ??
        (query.get("topic") === "careers" ? "Careers" : undefined));
  const items = query.getAll("item");
  const selected =
    topic !== "EmpSure" && service
      ? pilots[service.slug].priorities.filter((_, i) =>
          items.includes(String(i)),
        )
      : [];
  const starter = starters.find((item) => item.id === query.get("starter"));
  const initial = selected.length
    ? "We’d like to discuss the following priorities with your team.\n\n" +
      selected.map((item) => "• " + item).join("\n")
    : (starter?.text ?? "");
  return <Draft key={topic + initial} topic={topic} initial={initial} />;
}

const errors: Record<string, string> = {
  name: "Enter your name, including at least one letter.",
  email: "Check your email address, including the part after the @.",
  domain:
    "We couldn’t find a mail service for this domain. Check your email address.",
  message:
    "Write at least 10 characters and replace any prompts in square brackets.",
  verification: "We couldn’t complete the spam check. Please try again.",
  dns: "We couldn’t check your email domain just now. Please try again shortly.",
  limit: "Too many attempts. Please wait 10 minutes or email us directly.",
  burst: "Please wait a minute before trying again, or email us directly.",
  email_limit:
    "We’ve reached the hourly limit for this address. Your draft is still here. Please try later or email us directly.",
  in_progress:
    "A request from this address is still in progress. Please wait a moment and check the original form.",
  duplicate:
    "A matching enquiry was submitted recently. We haven’t sent another copy. If you didn’t see a confirmation, please email us directly.",
  review:
    "We couldn’t send this enquiry. Try a shorter message with fewer repeated phrases or links, or email us directly.",
  unavailable: "Message not sent. Email " + site.email + ".",
};
export function Draft({
  topic,
  initial,
  pending = false,
}: {
  topic?: string;
  initial: string;
  pending?: boolean;
}) {
  const [siteKey, setSiteKey] = useState<string | null>();
  const [token, setToken] = useState<string | null>("");
  const [challenge, setChallenge] = useState(0);
  const [body, setBody] = useState(initial);
  const [choosing, setChoosing] = useState(false);
  const [inserted, setInserted] = useState(() =>
    starters.some((s) => s.text === initial) ? initial : "",
  );
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [deliveryFailed, setDeliveryFailed] = useState(false);
  const checking = siteKey === undefined || (!!siteKey && token === "");
  const paused = siteKey === null;
  const canCopy =
    (paused || deliveryFailed || token === null) && body.trim().length > 0;
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pending) return;
    const controller = new AbortController();
    async function check() {
      try {
        const reply = await fetch("/api/contact", {
          cache: "no-store",
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(10000),
          ]),
        });
        const config = reply.ok && (await reply.json());
        if (controller.signal.aborted) return;
        setSiteKey(
          config.available === true &&
            typeof config.siteKey === "string" &&
            config.siteKey
            ? config.siteKey
            : null,
        );
      } catch {
        if (!controller.signal.aborted) setSiteKey(null);
      }
    }
    void check();
    return () => controller.abort();
  }, [pending]);

  function renewChallenge() {
    setToken("");
    setChallenge((value) => value + 1);
  }

  function selectPrompt(text: string) {
    const field = messageRef.current;
    if (!field) return;
    const prompt = firstPrompt(text);
    const start = prompt ? text.indexOf(prompt) : text.length;
    field.focus();
    field.setSelectionRange(start, start + (prompt?.length ?? 0));
  }

  function choose(text: string) {
    const base = inserted ? body.slice(0, -inserted.length) : body;
    const addition = base && text ? "\n\n" + text : text;
    const next = base + addition;
    if (next.length > messageLimit) {
      setStatus("Please shorten your message before adding a starter.");
      return;
    }
    setInserted(addition);
    setBody(next);
    setChoosing(false);
    setStatus("");
    requestAnimationFrame(() => selectPrompt(next));
  }

  async function copy(form: HTMLFormElement) {
    const fields = new FormData(form);
    try {
      await navigator.clipboard.writeText(
        [
          fields.get("topic"),
          fields.get("name"),
          fields.get("email"),
          "",
          body,
        ].join("\n"),
      );
      setStatus("Message copied. Email it to " + site.email + ".");
    } catch {
      messageRef.current?.select();
      setStatus("Copy the selected text and email " + site.email + ".");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || !siteKey || !token) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (body.trim().length < 10 || firstPrompt(body)) {
      setStatus(errors.message);
      selectPrompt(body);
      return;
    }
    setDeliveryFailed(false);
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, turnstileToken: token }),
        signal: AbortSignal.timeout(45000),
      });
      const result = await response.json();
      if (response.ok && result.sent === true) {
        form.reset();
        setBody("");
        setInserted("");
        setChoosing(false);
        setStatus("Message sent. Thank you for getting in touch.");
      } else {
        setDeliveryFailed(
          !["email", "name", "message", "domain"].includes(result.error),
        );
        if (result.error === "unavailable") setSiteKey(null);
        const field = result.error === "domain" ? "email" : result.error;
        if (["email", "name", "message"].includes(field)) {
          const input = form.elements.namedItem(field);
          if (input instanceof HTMLElement)
            requestAnimationFrame(() => input.focus());
        }
        setStatus(
          errors[result.error] ||
            "We couldn’t send your message. Please try again or email us directly.",
        );
      }
    } catch {
      setDeliveryFailed(true);
      setStatus("We couldn’t confirm delivery. Your message is still here.");
    } finally {
      // Even a failed submission may already have consumed this token.
      renewChallenge();
      setSending(false);
    }
  }
  return (
    <form
      className="compose"
      method="post"
      action="/api/contact"
      aria-busy={checking || sending}
      aria-labelledby="write-title"
      onSubmit={submit}
      onChange={() => setStatus("")}
    >
      <h2 id="write-title">Write to us</h2>
      {/* The Suspense placeholder is replaced once query parameters are ready. */}
      <fieldset disabled={pending || sending}>
        <div className="compose-sender">
          <label>
            Your name
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
        </div>
        <div hidden>
          <label>
            Website
            <input
              type="text"
              name="website"
              autoComplete="off"
              tabIndex={-1}
            />
          </label>
        </div>
        <label>
          Your topic
          <span className="topic-field">
            <select
              id="contact-topic"
              name="topic"
              required
              defaultValue={topic ?? topics[0]}
            >
              {topics.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <ChevronDown size={20} aria-hidden />
          </span>
        </label>
        <div
          className="compose-message"
          onKeyDown={(event) => {
            if (event.key === "Escape" && choosing) {
              setChoosing(false);
              toggleRef.current?.focus();
            }
          }}
        >
          <div className="compose-tools">
            <label htmlFor="enquiry-message">How can we help?</label>
            <button
              ref={toggleRef}
              type="button"
              className="text-link"
              aria-expanded={choosing}
              aria-controls="starters"
              onClick={() => setChoosing(!choosing)}
            >
              <Wand2 size={16} aria-hidden />
              {choosing
                ? "Close templates"
                : inserted
                  ? "Change template"
                  : "Use a starter template"}
            </button>
          </div>
          <div id="starters" hidden={!choosing}>
            <p>Replace the text in brackets with your details.</p>
            <div className="starter-list">
              {starters.map(({ title, text }) => (
                <button type="button" key={title} onClick={() => choose(text)}>
                  {title}
                  <ArrowDownRight size={17} aria-hidden />
                </button>
              ))}
            </div>
            {inserted && (
              <button
                type="button"
                className="text-link"
                onClick={() => choose("")}
              >
                Remove template
              </button>
            )}
          </div>
          <textarea
            id="enquiry-message"
            name="message"
            ref={messageRef}
            placeholder="Tell us what you need."
            aria-describedby="message-note"
            rows={4}
            required
            minLength={10}
            maxLength={messageLimit}
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setInserted("");
            }}
          />
        </div>
        <div className="compose-tools compose-note">
          <p id="message-note">
            {firstPrompt(body)
              ? "Replace the text in brackets. Avoid private details."
              : "At least 10 characters. Avoid private details."}
          </p>
          <span>
            {body.length} / {messageLimit}
          </span>
        </div>
        {siteKey && (
          <Turnstile key={challenge} siteKey={siteKey} onToken={setToken} />
        )}
        {siteKey && token === null && (
          <div role="alert">
            <p>{errors.verification}</p>
            <button
              type="button"
              className="text-link"
              onClick={renewChallenge}
            >
              Retry spam check
            </button>
          </div>
        )}
        <div className="compose-actions">
          <button
            className="pill light"
            type="submit"
            disabled={!siteKey || !token || sending}
            aria-describedby="delivery-status"
          >
            {sending ? "Sending…" : "Send message"}
            {checking || sending ? (
              <LoaderCircle className="animate-spin" size={18} aria-hidden />
            ) : (
              <Send size={18} aria-hidden />
            )}
          </button>
          {canCopy && (
            <button
              type="button"
              className="text-link"
              onClick={(e) => void copy(e.currentTarget.form!)}
            >
              Copy message <Copy size={18} aria-hidden />
            </button>
          )}
        </div>
      </fieldset>
      <p role="status" id="delivery-status">
        {status ||
          (paused && (
            <>
              Sending paused. Email <strong>{site.email}</strong>.
            </>
          ))}
      </p>
    </form>
  );
}
