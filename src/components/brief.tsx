"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Brief({
  priorities,
  service,
}: {
  priorities: string[];
  service: string;
}) {
  const [chosen, setChosen] = useState<number[]>([]);
  const params = new URLSearchParams({ service });
  for (const i of chosen) params.append("item", String(i));
  return (
    <section className="brief">
      <fieldset>
        <legend>Build your brief</legend>
        <p>
          Choose what you’d like to discuss. You can edit your message on the
          contact page.
        </p>
        {priorities.map((text, i) => (
          <label key={text}>
            <input
              type="checkbox"
              checked={chosen.includes(i)}
              onChange={(e) =>
                setChosen(
                  e.target.checked
                    ? [...chosen, i]
                    : chosen.filter((id) => id !== i),
                )
              }
            />
            {text}
          </label>
        ))}
      </fieldset>
      <Link className="pill light" href={"/contact?" + params.toString()}>
        {chosen.length ? "Review my brief" : "Start an enquiry"}
        <ArrowUpRight />
      </Link>
    </section>
  );
}
