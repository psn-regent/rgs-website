import type { ComponentPropsWithRef } from "react";

export function LineArt({ className, ...props }: ComponentPropsWithRef<"svg">) {
  return (
    <svg
      className={`flow ${className}`}
      aria-hidden="true"
      fill="none"
      preserveAspectRatio="none"
      {...props}
    />
  );
}
