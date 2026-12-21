"use client";
import { useActionState, useState } from "react";
import { save } from "./actions";
import type { Entry } from "@/lib/publishing";

export function Editor({
  kind,
  entry,
  art,
}: {
  kind: "article" | "job";
  entry?: Entry;
  art: [string, string][];
}) {
  const [message, submit, pending] = useActionState(save, "");
  const [values, setValues] = useState<Record<string, string>>({});
  const article = kind === "article";
  function props(field: keyof Entry) {
    return {
      name: field,
      required: true,
      value:
        values[field] ??
        String(entry?.[field] ?? (field === "image" ? art[0][0] : "")),
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => setValues({ ...values, [field]: e.target.value }),
    };
  }
  return (
    <form action={submit} className="sheet">
      <input type="hidden" name="id" value={entry?.id ?? 0} />
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="revision" value={entry?.revision ?? 0} />
      <h2>
        {entry ? "Edit" : "New"} {article ? "article" : "vacancy"}
      </h2>
      <label>
        {article ? "Headline (H1)" : "Job title"}
        <input {...props("title")} maxLength={120} />
      </label>
      <label>
        {article ? "Topic" : "Location"}
        <input {...props("category")} maxLength={120} />
      </label>
      {article ? (
        <>
          <label>
            Web address after /insights/
            <input
              {...props("slug")}
              readOnly={Boolean(entry)}
              maxLength={85}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              aria-describedby="address"
            />
          </label>
          <p id="address">
            Use lower-case letters, numbers and single hyphens. This address
            stays fixed after saving.
          </p>
          <label>
            Summary and search description
            <textarea {...props("description")} maxLength={200} rows={3} />
          </label>
          <label>
            Illustration
            <select {...props("image")}>
              {art.map(([id, name]) => (
                <option value={id} key={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </>
      ) : (
        <label>
          Closing date (India time)
          <input type="date" {...props("closing")} />
        </label>
      )}
      <label>
        {article ? "Article" : "Public job description"}
        <textarea
          {...props("body")}
          rows={13}
          maxLength={16000}
          aria-describedby="guide"
        />
      </label>
      <p id="guide">
        {article
          ? "Separate paragraphs with a blank line. Start a new block with ## followed by a space to make a section heading (H2)."
          : "Include how to apply. Only add information that can be made public."}
      </p>
      <p>
        Your sign-in lasts eight hours. Save a draft before leaving the page.
      </p>
      <div className="flex flex-wrap gap-6 mt-7">
        <button
          type="submit"
          className="text-link"
          name="action"
          value="draft"
          disabled={pending}
        >
          {entry?.published ? "Unpublish and save draft" : "Save draft"}
        </button>
        <button
          type="submit"
          className="pill"
          name="action"
          value="publish"
          disabled={pending}
        >
          {entry?.published ? "Publish changes" : "Publish"}
        </button>
      </div>
      <p role="alert">{message}</p>
    </form>
  );
}
