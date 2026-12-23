"use client";

import { useLayoutEffect, useRef, type ComponentPropsWithoutRef } from "react";

export function PlatformSection({
  id,
  ...props
}: ComponentPropsWithoutRef<"section"> & { id: string }) {
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // The browser can try the fragment while the streamed section is still hidden.
    // Leave normal page visits and restored scroll positions alone.
    if (window.location.hash === "#" + id && window.scrollY === 0) {
      section.current?.scrollIntoView({ behavior: "instant" });
    }
  }, [id]);

  return <section ref={section} id={id} {...props} />;
}
