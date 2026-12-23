import { useId } from "react";
import styles from "./arrival.module.css";

// Keep the artwork inline for the first paint, before images or scripts load.
export function Arrival({ home }: { home: boolean }) {
  const colour = useId();
  const fill = home ? "white" : `url(#${colour})`;
  return (
    <div
      className={styles.arrival}
      data-arrival={home ? "dark" : "light"}
      aria-hidden="true"
    >
      <div className={styles.halo}>
        <div className={styles.orbit} />
        <div className={styles.mark}>
          <div className={styles.trace}>
            <svg viewBox="0 0 631.3 757.6" fill={fill}>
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
              </defs>
              <path d="M505 0v100.1L0 605.1v152.5h26.1l289.5-289.5 289.5 289.5h26.2V605.1L404.9 378.8l226.4-226.4V0Z" />
            </svg>
          </div>
          <svg className={styles.first} viewBox="0 0 631.3 757.6" fill={fill}>
            <rect width="126.3" height="126.3" />
          </svg>
          <svg className={styles.second} viewBox="0 0 631.3 757.6" fill={fill}>
            <rect x="252.5" width="126.3" height="126.3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
