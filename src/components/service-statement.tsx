"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { usePreferences } from "./experience";
import styles from "./service-statement.module.css";

type Statement = { heading: string; body: string; emphasis: string };

// Nine strands meet on the same curve as the light.
const strands = Array.from({ length: 9 }, (_, i) => {
  const n = i - 4;
  return `M0 ${74 + 13 * n} C340 ${240 - 12 * n} 585 ${14 + 16 * n} 880 92 S1280 ${176 - 14 * n} 1600 ${66 + 16 * n}`;
});

function Threads() {
  return (
    <svg
      className={styles.threads}
      viewBox="0 0 1600 180"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {strands.map((d, i) => (
        <path
          key={d}
          d={d}
          stroke="currentColor"
          opacity={i === 4 ? 0.6 : 0.2}
        />
      ))}
      <path
        className={styles.light}
        d={strands[4]}
        pathLength="1"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="0.001 1"
      />
    </svg>
  );
}

export function ServiceStatement({ heading, body, emphasis }: Statement) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { reduce, enabled } = usePreferences();
  const animate = !reduce && enabled.length === 0;

  useEffect(() => {
    if (!animate) return;
    const track = section.current!;
    const stage = panel.current!;
    const screen = matchMedia("screen and (forced-colors: none)");
    let distance = 0;
    let last = -1;

    function update() {
      if (!distance) return;
      const progress = Math.max(
        0,
        Math.min(1, -track.getBoundingClientRect().top / distance),
      );
      if (progress !== last) {
        stage.style.setProperty("--progress", String(progress));
        last = progress;
      }
    }

    function measure() {
      // Let the full paragraph scroll normally if it outgrows the viewport.
      const fits = screen.matches && stage.offsetHeight <= window.innerHeight;
      track.toggleAttribute("data-pinned", fits);
      distance = fits ? track.offsetHeight - stage.offsetHeight : 0;
      update();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    screen.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      screen.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
      track.removeAttribute("data-pinned");
      stage.style.removeProperty("--progress");
    };
  }, [animate]);

  const title = heading.split(" ");
  const text = body.split(" ");
  const accent = emphasis.split(" ");
  const count = title.length + text.length + accent.length;
  function words(list: string[], start: number) {
    return list.map((word, i) => (
      <span key={i} style={{ "--word": start + i } as CSSProperties}>
        {i > 0 && " "}
        {word}
      </span>
    ));
  }

  return (
    <section
      id="service-statement"
      ref={section}
      className={`night ${styles.track}`}
      aria-labelledby="statement-heading"
    >
      <div className={styles.panel} ref={panel}>
        <div
          className={`wrap ${styles.copy}`}
          style={{ "--count": count } as CSSProperties}
        >
          <h2 id="statement-heading">{words(title, 0)}</h2>
          <p>
            {words(text, title.length)}{" "}
            <em className="ink">{words(accent, title.length + text.length)}</em>
          </p>
        </div>
        <Threads />
      </div>
    </section>
  );
}
