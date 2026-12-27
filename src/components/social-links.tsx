import { ArrowUpRight } from "lucide-react";
import { socialProfiles } from "@/content/site";
import styles from "./social-links.module.css";

const marks = {
  LinkedIn: (
    <path d="M3 8h4v13H3zM5 2a2.25 2.25 0 1 1 0 4.5A2.25 2.25 0 1 1 5 2m5 6h3.8v1.8h.06c.6-1.1 1.95-2.1 4-2.1C22 7.7 22 10.6 22 14v7h-4v-6.3c0-1.5-.1-3.4-2-3.4s-2 1.7-2 3.3V21h-4z" />
  ),
  Instagram: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.4" />
        <circle cx="12" cy="12" r="4.5" />
      </g>
      <circle cx="17.7" cy="6.4" r="1.25" />
    </>
  ),
  Facebook: (
    <path d="M14 22v-9h3.1l.5-3.6H14V7.1c0-1.1.3-1.9 1.85-1.9H18V2.1c-.55-.07-1.61-.2-2.95-.2-3.1 0-5.1 1.86-5.1 5.05V9.4H6.6V13h3.35v9z" />
  ),
  "X (Twitter)": (
    <path
      fillRule="evenodd"
      d="M2 2.5h6.5l5 6.7 5.75-6.7h2.3l-7 8.1 7.5 10.9h-6.4l-5.41-7.6-6.55 7.6H1.4l7.76-9.05zm3.3 1.7 11.2 15.6h2.3L7.7 4.2z"
    />
  ),
};

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="group"
      aria-label="Regent Global Services on social media"
      className={compact ? styles.compact : styles.directory}
    >
      {socialProfiles.map(({ name, handle, href }) => (
        <a
          key={name}
          href={href}
          aria-label={compact ? "Regent Global Services on " + name : undefined}
          title={compact ? name : undefined}
        >
          <span className={styles.mark}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              {marks[name]}
            </svg>
          </span>
          {!compact && (
            <>
              <span>
                <strong>{name}</strong>
                {handle}
              </span>
              <ArrowUpRight size={23} aria-hidden />
            </>
          )}
        </a>
      ))}
    </div>
  );
}
