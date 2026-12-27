"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Delivery } from "@/content/delivery";
import styles from "./delivery.module.css";

export function Review({ review }: { review: Delivery["review"] }) {
  const [active, select] = useState(0);
  const [name, value, explanation, next] = review.views[active];
  return (
    <section className="tint" aria-labelledby="review-title">
      <div className={`wrap section ${styles.compare}`}>
        <div data-reveal>
          <p className="kicker">A sample service review</p>
          <h2 id="review-title">{review.title}</h2>
          <p className={styles.caption}>
            Compare two measures for {review.total} {review.population}. These
            figures are illustrative.
          </p>
          <div
            className={styles.measures}
            role="group"
            aria-label="Choose a measure"
          >
            {review.views.map(([label, value], index) => (
              <button
                key={label}
                type="button"
                aria-controls="measure-explained"
                aria-pressed={index === active}
                onClick={() => select(index)}
              >
                <span>{label}</span>
                <span>
                  {value} <span className="sr-only">of {review.total}</span>
                </span>
                <span className={styles.track} aria-hidden>
                  <span style={{ width: `${(100 * value) / review.total}%` }} />
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className={styles.readout} data-reveal>
          <div id="measure-explained" aria-live="polite" aria-atomic="true">
            <div key={name} className={styles.result}>
              <p className={styles.ratio}>
                <strong>{value}</strong> of {review.total}
              </p>
              <h3>{name}</h3>
              <p>{explanation}</p>
              <div className={styles.action}>
                <h3>
                  <ArrowRight size={22} aria-hidden />
                  Next action
                </h3>
                <p>{next}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
