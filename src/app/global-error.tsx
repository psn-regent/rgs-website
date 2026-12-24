"use client";
import "./gleam.css";

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en-GB">
      <head>
        <title>Page unavailable | Regent Global Services</title>
        <meta name="robots" content="noindex" />
      </head>
      <body
        style={{
          margin: 0,
          background: "#04172c",
          color: "white",
          font: "1.125rem/1.6 system-ui, sans-serif",
        }}
      >
        <main
          style={{
            maxWidth: "40rem",
            minHeight: "100dvh",
            boxSizing: "border-box",
            alignContent: "center",
            margin: "auto",
            padding: "16vh 7vw",
            overflowWrap: "anywhere",
          }}
        >
          <strong style={{ color: "#83eee2" }}>Regent Global Services</strong>
          <h1 style={{ lineHeight: 1.1 }}>The site couldn’t load.</h1>
          <p>
            Please try again. If the problem continues, you can reach us by
            email.
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1.5rem",
              marginTop: "2rem",
            }}
          >
            <button
              type="button"
              onClick={() => retry()}
              style={{
                font: "inherit",
                color: "#04172c",
                background: "#83eee2",
                border: 0,
                borderRadius: "3rem",
                padding: ".8rem 1.5rem",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <a
              style={{ color: "white", paddingBlock: ".7rem" }}
              href="mailto:hello@rgsin.com"
            >
              hello@rgsin.com
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
