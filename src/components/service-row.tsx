"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";
import { usePreferences } from "./experience";
import { serviceMotion } from "./service-motion";

type Props = Pick<Service, "slug" | "name" | "summary" | "image" | "layout"> & {
  index: string;
};

export function ServiceRow({
  index,
  slug,
  name,
  summary,
  image,
  layout,
}: Props) {
  const { reduce } = usePreferences();
  const art = useRef<HTMLImageElement>(null);
  const layer = useRef<HTMLCanvasElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  function stop() {
    tween.current?.kill();
    tween.current = null;
    if (layer.current) {
      layer.current.hidden = true;
      layer.current.width = 0;
    }
  }
  useEffect(() => stop, [reduce]);

  function play() {
    const img = art.current;
    const canvas = layer.current;
    if (reduce || !img?.naturalWidth || !canvas) return;
    if (tween.current) {
      tween.current.timeScale(1);
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { duration, draw } = serviceMotion(layout, img, ctx);
    const frame = { progress: 0 };
    tween.current = gsap.to(frame, {
      progress: 1,
      duration,
      delay: 0.075,
      ease: "none",
      onStart() {
        canvas.width = canvas.height = img.naturalWidth;
        ctx.scale(canvas.width / 400, canvas.height / 400);
        canvas.hidden = false;
      },
      onUpdate() {
        draw(frame.progress);
      },
      onComplete: stop,
    });
  }

  // Ignore quick passes across a row. Let a gesture in progress finish cleanly.
  function leave() {
    if (!tween.current) return;
    if (tween.current.progress() === 0) stop();
    else tween.current.timeScale(1.8);
  }

  return (
    <section className="service-band" data-reveal>
      <Link
        href={"/services/" + slug}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") play();
        }}
        onPointerLeave={leave}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) play();
        }}
        onBlur={leave}
      >
        <span className="index" aria-hidden="true">
          {index}
        </span>
        <span className="glass relative" aria-hidden="true">
          <Image
            ref={art}
            src={"/art/" + image + ".webp"}
            width={627}
            height={627}
            unoptimized
            alt=""
          />
          <canvas
            ref={layer}
            width={0}
            height={0}
            hidden
            className="pointer-events-none absolute inset-0 size-full"
          />
        </span>
        <h3>{name}</h3>
        <p>{summary}</p>
        <span className="circle">
          <ArrowUpRight />
        </span>
      </Link>
    </section>
  );
}
