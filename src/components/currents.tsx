"use client";

import { useId, type ComponentPropsWithoutRef } from "react";
import { useVisibleMotion } from "./experience";
import { LineArt } from "./line-art";

export function Flow(props: ComponentPropsWithoutRef<"svg">) {
  const ref = useVisibleMotion<SVGSVGElement>();
  return <LineArt ref={ref} {...props} />;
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
      </g>
      <g className="swell counter">
        <g transform="translate(0 36) scale(1 .84)" opacity=".82">
          <use href={`#${lines}`} />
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
        </g>
      ))}
    </Flow>
  );
}
