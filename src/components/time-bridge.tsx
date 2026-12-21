"use client";
import { useState, useEffect } from "react";
import { Sun, Moon, MoveRight, RotateCcw, Pause, Play } from "lucide-react";
const cities = [
  { city: "London", zone: "Europe/London" },
  { city: "Kochi", zone: "Asia/Kolkata" },
].map(({ city, zone }) => ({
  city,
  clock: new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }),
  calendar: new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    weekday: "short",
    day: "numeric",
    month: "short",
  }),
}));

export function TimeBridge() {
  const [now, setNow] = useState<number>();
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    let id: number;
    function tick() {
      const at = Date.now();
      setNow(at);
      id = window.setTimeout(tick, 60000 - (at % 60000));
    }
    tick();
    return () => window.clearTimeout(id);
  }, [paused]);
  const time = now ? now + offset * 60000 : undefined;
  const [uk, india] = cities.map(({ city, clock, calendar }) => {
    const hour = time ? clock.format(time) : "––:––";
    const Icon = parseInt(hour) >= 6 && parseInt(hour) < 18 ? Sun : Moon;
    return (
      <div className="city">
        <p>
          <Icon size={18} />
          {city}
        </p>
        <strong>{hour}</strong>
        <span>{time ? calendar.format(time) : "Local time"}</span>
      </div>
    );
  });
  const delta =
    offset === 0
      ? paused
        ? "Paused"
        : "Now"
      : (offset > 0 ? "+" : "−") + Math.abs(offset / 60) + " h";
  return (
    <section className="time-bridge" aria-label="Compare local times">
      <div>
        <svg
          aria-hidden
          className="meridians"
          viewBox="-200 -200 400 400"
          fill="none"
          stroke="currentColor"
          strokeWidth=".7"
        >
          <circle r="198" />
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse key={i} rx={20 * i + 10} ry="198" />
          ))}
          {Array.from({ length: 13 }, (_, i) => {
            const y = 28 * (i - 6);
            const x = Math.sqrt(198 * 198 - y * y).toFixed(2);
            return <path key={i} d={`M-${x} ${y}Q0 ${y + 72} ${x} ${y}`} />;
          })}
          <path
            strokeWidth="2"
            d="M-110 -90 Q75 -160 135 55"
            strokeDasharray="3 5"
          />
          <circle fill="currentColor" cx="-110" cy="-90" r="6" />
          <circle fill="currentColor" cx="135" cy="55" r="6" />
        </svg>
        <p className="kicker">UK & India</p>
        <h2>
          Find a time to <em>talk.</em>
        </h2>
        <p>
          Move the slider to compare local times for a call with our team in
          Kochi.
        </p>
        <button
          className="text-link time-toggle"
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
          {paused ? "Resume clocks" : "Pause clocks"}
        </button>
      </div>
      <div className="clock-panel">
        <div id="times">
          {uk}
          <MoveRight aria-hidden />
          {india}
        </div>
        <div className="time-controls">
          <span>{delta}</span>
          <input
            type="range"
            min="-720"
            max="720"
            step="30"
            aria-label={paused ? "Hours from paused time" : "Hours from now"}
            aria-valuetext={delta}
            aria-describedby="times"
            value={offset}
            onChange={(e) => setOffset(Number(e.target.value))}
          />
          <button
            className="text-link"
            onClick={() => {
              setOffset(0);
              setPaused(false);
            }}
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}
