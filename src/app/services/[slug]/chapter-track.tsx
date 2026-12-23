"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import { usePreferences } from "@/components/experience";

export function ChapterTrack({ children }: { children: ReactNode }) {
  const track = useRef<HTMLOListElement>(null);
  const { reduce, enabled } = usePreferences();
  const animate = !reduce && !enabled.includes("contrast");

  useEffect(() => {
    const list = track.current;
    if (!list || !animate) return;

    const dots = Array.from(list.querySelectorAll<HTMLElement>(".chapter-dot"));
    if (dots.length < 2) return;
    let offsets: number[] = [];
    let previous = -1;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const top = list.getBoundingClientRect().top;
      // Measure the markers only on reflow, independently of the text reveals.
      if (!offsets.length) {
        offsets = dots.map((dot) => {
          const box = dot.getBoundingClientRect();
          return box.top + box.height / 2 - top;
        });
        list.style.setProperty(
          "--length",
          offsets[offsets.length - 1] - offsets[0] + "px",
        );
      }
      const start = offsets[0];
      const end = offsets[offsets.length - 1];
      if (end <= start) return;
      // Light the marker just before it reaches the centre below the sticky header.
      const cursor = window.innerHeight * 0.6 - top;
      const position = cursor < start ? 0 : Math.min(cursor, end);
      if (position === previous) return;
      previous = position;
      const progress = Math.max(0, (position - start) / (end - start));
      list.style.setProperty("--progress", String(progress));
      dots.forEach((dot, i) =>
        dot.toggleAttribute("data-reached", offsets[i] <= cursor),
      );
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function measure() {
      offsets = [];
      previous = -1;
      schedule();
    }
    const resize = new ResizeObserver(measure);
    resize.observe(list);
    resize.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
    };
  }, [animate]);

  return (
    <ol
      ref={track}
      className="chapters-track"
      data-progress={animate || undefined}
    >
      {Children.map(children, (entry) => (
        <li>
          <span aria-hidden className="chapter-dot" />
          {entry}
        </li>
      ))}
    </ol>
  );
}
