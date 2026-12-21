"use client";

import { useId, type ComponentPropsWithoutRef } from "react";
import { useVisibleMotion } from "./experience";

export function Flow({
  className,
  paused,
  ...props
}: ComponentPropsWithoutRef<"svg"> & { paused?: boolean }) {
  const ref = useVisibleMotion<SVGSVGElement>(paused);
  return (
    <svg
      ref={ref}
      className={`flow ${className}`}
      aria-hidden="true"
      fill="none"
      preserveAspectRatio="none"
      {...props}
    />
  );
}

// The offset path uses the same viewBox and parent transform as the ink.
// phase is the distance along the line at rest, also used for the first frame.
export function Light({
  path,
  phase,
  seconds,
  size = 1,
}: {
  path: string;
  phase: number;
  seconds: number;
  size?: number;
}) {
  const glow = useId();
  return (
    <g
      className="flow-light"
      style={{
        offsetPath: `path("${path}")`,
        offsetDistance: phase + "%",
        animationDuration: seconds + "s",
        animationDelay: (-seconds * phase) / 100 + "s",
      }}
    >
      <defs>
        <radialGradient id={glow}>
          <stop stopColor="#f6ffff" />
          <stop offset=".14" stopColor="#a3fff9" />
          <stop offset=".28" stopColor="#53edea" stopOpacity=".44" />
          <stop offset="1" stopColor="#46dbff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`scale(${size})`}>
        <ellipse
          cx="-9"
          rx="16"
          ry="1.25"
          fill={`url(#${glow})`}
          opacity=".58"
        />
        <circle r="13" fill={`url(#${glow})`} />
        <circle r="2" fill="#d7fffe" />
      </g>
    </g>
  );
}

const strands = [
  "M-10 18C130 170 272 70 494 150S872 166 1051 143S1368 232 1610 43",
  "M-10 24C130 171 282 65 498 152S858 169 1057 145S1365 229 1610 47",
  "M-10 30C130 172 292 60 502 154S844 172 1063 147S1362 226 1610 51",
  "M-10 36C130 173 302 55 506 156S830 175 1069 149S1359 223 1610 55",
  "M-10 42C130 174 312 50 510 158S816 178 1075 151S1356 220 1610 59",
  "M-10 48C130 175 322 45 514 160S802 181 1081 153S1353 217 1610 63",
];

export function FooterTide() {
  const ink = useId();
  const lines = useId();
  return (
    <Flow className="footer-tide" viewBox="0 0 1600 176">
      <defs>
        <linearGradient id={ink}>
          <stop stopColor="#4ee5dc" stopOpacity=".46" />
          <stop offset=".14" stopColor="#55e8f3" stopOpacity=".39" />
          <stop offset=".31" stopColor="#5eaaff" stopOpacity=".19" />
          <stop offset=".47" stopColor="#609ddc" stopOpacity=".05" />
          <stop offset=".69" stopColor="#609ddc" stopOpacity=".1" />
          <stop offset=".92" stopColor="#51d9e6" stopOpacity=".3" />
          <stop offset="1" stopColor="#7bf1e2" stopOpacity=".4" />
        </linearGradient>

        <g id={lines} stroke={`url(#${ink})`} strokeWidth=".82">
          {strands.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </defs>
      <g className="swell">
        <use href={`#${lines}`} />
        {[6, 46, 70, 94].map((phase, i) => (
          <Light key={phase} path={strands[i]} phase={phase} seconds={54} />
        ))}
      </g>
      <g className="swell counter">
        <g transform="translate(0 36) scale(1 .84)" opacity=".82">
          <use href={`#${lines}`} />
          <Light path={strands[3]} phase={21} seconds={67} size={0.9} />
          <Light path={strands[5]} phase={81} seconds={67} size={0.9} />
        </g>
        <path
          d="M-10 136 Q142 32 342 112T735 160T1098 153T1610 102"
          stroke={`url(#${ink})`}
          strokeDasharray="2 6"
        />
      </g>
      <g className="swell undertow">
        <use
          href={`#${lines}`}
          transform="translate(0 72) scale(1 .69)"
          opacity=".58"
        />
        <use
          href={`#${lines}`}
          transform="translate(0 102) scale(1 .59)"
          opacity=".4"
        />
      </g>
    </Flow>
  );
}

const currents = Array.from(
  { length: 22 },
  (_, i) =>
    `M-40 ${385 - i * 5} C390 ${90 + i * 18} 630 ${640 - i * 5} 1010 ${320 + i * 3} S1370 ${65 + i * 7} 1540 ${115 - i * 9}`,
);

export function HeroCurrents() {
  return (
    <Flow className="currents" viewBox="0 0 1440 500">
      {[0, 1].map((layer) => (
        <g key={layer} className={layer ? "swell counter" : "swell"}>
          {currents.map(
            (d, i) =>
              Math.floor(i / 11) === layer && (
                <path
                  key={d}
                  stroke={i % 4 ? "#56bacd" : "#5286ff"}
                  opacity={0.06 + i * 0.004}
                  strokeWidth=".85"
                  d={d}
                />
              ),
          )}
          <Light
            path={currents[layer ? 16 : 4]}
            phase={layer ? 68 : 84}
            seconds={layer ? 46 : 53}
            size={0.85}
          />
        </g>
      ))}
    </Flow>
  );
}

const ribbons = Array.from(
  { length: 30 },
  (_, i) =>
    `M0 ${350 + i * 4} Q360 ${425 - i * 8} 490 ${195 + i * 4} T990 ${-60 + i * 8}`,
);

export function EnquiryRibbons() {
  return (
    <Flow className="ribbons" viewBox="0 0 960 300">
      {[0, 1, 2].map((layer) => (
        <g
          key={layer}
          className={["swell", "swell counter", "swell undertow"][layer]}
        >
          {ribbons.slice(layer * 10, layer * 10 + 10).map((d) => (
            <path
              key={d}
              stroke="#80f1e4"
              strokeWidth="1"
              opacity=".34"
              d={d}
            />
          ))}
          <Light
            path={ribbons[layer * 10 + 3]}
            phase={[62, 38, 87][layer]}
            seconds={23 + layer * 3}
          />
        </g>
      ))}
    </Flow>
  );
}

// Fan out from the edge of the finder, leaving the question clear.
const threads = Array.from(
  { length: 16 },
  (_, i) =>
    `M-10 ${145 + i * 6} C235 ${260 - i * 12} 346 ${-80 + i * 16} 514 ${62 + i * 6} S735 ${260 - i * 12} 840 ${38 - i * 8}`,
);

export function FinderThreads() {
  return (
    <Flow className="finder-threads" viewBox="0 0 800 300">
      {[0, 1].map((layer) => (
        <g key={layer} className={layer ? "swell counter" : "swell"}>
          {threads.slice(layer * 8, layer * 8 + 8).map((d) => (
            <path
              key={d}
              d={d}
              stroke={layer ? "#65e2db" : "#77aaf9"}
              strokeOpacity=".34"
            />
          ))}
          <Light
            path={threads[layer ? 11 : 3]}
            phase={layer ? 83 : 61}
            seconds={layer ? 30 : 26}
            size={1.16}
          />
        </g>
      ))}
    </Flow>
  );
}

// The pale page headers already have rings at 3.625rem intervals.
export function RingLights() {
  return (
    <Flow className="ring-lights" viewBox="0 0 580 580">
      {[3, 4, 5].map((ring, i) => (
        <g
          key={ring}
          className="orbit-track"
          style={{
            animationDuration: [80, 110, 125][i] + "s",
            animationDelay: [-11, -96, -68][i] + "s",
          }}
        >
          <g transform={`translate(290 ${291 - 58 * ring})`}>
            <circle r="10" fill="#30b8bd" opacity=".1" />
            <circle r="4" fill="#2a95aa" opacity=".72" />
            <circle r="1.5" fill="white" />
          </g>
        </g>
      ))}
    </Flow>
  );
}
