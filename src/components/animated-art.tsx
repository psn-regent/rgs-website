"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePreferences } from "./experience";
import { serviceMotion } from "./service-motion";

type Props = {
  image: string;
  priority?: boolean;
  className?: string;
};

export function AnimatedArt({
  image,
  priority = false,
  className = "glass",
}: Props) {
  const { reduce } = usePreferences();
  const art = useRef<HTMLImageElement>(null);
  const layer = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduce) return;
    const img = art.current!;
    const canvas = layer.current!;
    const icon = canvas.parentElement!;
    const trigger = icon.closest<HTMLElement>("a, [data-art-trigger]") ?? icon;
    let tween: gsap.core.Tween | undefined;

    function stop() {
      tween?.kill();
      tween = undefined;
      canvas.hidden = true;
      canvas.width = 0;
    }

    function play() {
      if (!img.complete || !img.naturalWidth) return;
      if (tween) {
        tween.timeScale(1);
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const motion = serviceMotion(image, img, ctx);
      if (!motion) return;
      const frame = { progress: 0 };
      tween = gsap.to(frame, {
        progress: 1,
        duration: motion.duration,
        delay: 0.075,
        ease: "none",
        onStart() {
          canvas.width = canvas.height = Math.min(img.naturalWidth, 1024);
          ctx.scale(canvas.width / 400, canvas.height / 400);
          canvas.hidden = false;
        },
        onUpdate() {
          motion.draw(frame.progress);
        },
        onComplete: stop,
      });
    }

    // Ignore quick passes and finish an active gesture without a jump.
    function leave(event: PointerEvent | FocusEvent) {
      // Touch sends pointerleave immediately after the tap that starts playback.
      if ("pointerType" in event && event.pointerType === "touch") return;
      if (!tween) return;
      if (tween.progress() === 0) stop();
      else tween.timeScale(1.8);
    }

    const events = new AbortController();
    const { signal } = events;
    function enter(e: PointerEvent) {
      if (e.pointerType !== "touch") play();
    }
    trigger.addEventListener("pointerenter", enter, { signal });
    trigger.addEventListener("pointerleave", leave, { signal });
    trigger.addEventListener(
      "focusin",
      (e) => {
        if (e.target instanceof Element && e.target.matches(":focus-visible"))
          play();
      },
      { signal },
    );
    trigger.addEventListener("focusout", leave, { signal });
    // A large card may have completed its animation before the pointer
    // reaches the artwork. Let visitors replay it directly on the icon.
    if (trigger !== icon && !trigger.matches("a"))
      icon.addEventListener("pointerenter", enter, { signal });
    if (!trigger.matches("a"))
      icon.addEventListener(
        "pointerup",
        (e) => {
          if (e.pointerType === "touch") play();
        },
        { signal },
      );
    return () => {
      events.abort();
      stop();
    };
  }, [image, reduce]);

  return (
    <span
      className={"motion-art " + className}
      data-art={image}
      aria-hidden="true"
    >
      <Image
        ref={art}
        src={"/art/" + image + ".webp"}
        width={627}
        height={627}
        priority={priority}
        unoptimized
        draggable={false}
        alt=""
      />
      <canvas ref={layer} width={0} height={0} hidden />
    </span>
  );
}
