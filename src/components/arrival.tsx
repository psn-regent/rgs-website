import { useId } from "react";
import styles from "./arrival.module.css";

// Use the supplied mark's own coordinates so the two squares, main stroke and
// shorter leg can assemble independently. Inline paths are ready at first paint.
export function Arrival({ home }: { home: boolean }) {
  const colour = useId();
  const shape = useId();
  return (
    <div
      className={styles.arrival}
      data-arrival={home ? "dark" : "light"}
      aria-hidden="true"
    >
      <div className={styles.halo}>
        <div className={styles.orbit} />
        <svg
          viewBox="0 0 631.3 757.6"
          fill={home ? "white" : `url(#${colour})`}
        >
          <defs>
            <radialGradient
              id={colour}
              gradientUnits="userSpaceOnUse"
              cx="-51.6461"
              cy="-130.8584"
              r="1199.4061"
            >
              <stop stopColor="#50c1ba" />
              <stop offset="1" stopColor="#134a82" />
            </radialGradient>
            <clipPath id={shape}>
              <path d="M505 0v100.1L0 605.1v152.5h26.1l289.5-289.5 289.5 289.5h26.2V605.1L404.9 378.8l226.4-226.4V0Z" />
            </clipPath>
          </defs>
          <g
            clipPath={`url(#${shape})`}
            stroke={home ? "white" : `url(#${colour})`}
          >
            <path className={styles.diagonal} d="M568 -8V126L-10 704" />
            <path className={styles.leg} d="M314 377L641 704" />
          </g>
          <rect className={styles.first} width="126.3" height="126.3" />
          <rect
            className={styles.second}
            x="252.5"
            width="126.3"
            height="126.3"
          />
        </svg>
      </div>
    </div>
  );
}
