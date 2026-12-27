"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import coast from "@/content/land.json";
import { usePreferences } from "./experience";
import styles from "./globe.module.css";

type Point = [number, number, number];
const rad = Math.PI / 180;
const home = [37, 23] as const;
const limitLatitude = (lat: number) => Math.max(-88, Math.min(88, lat));
type Drag = {
  id: number;
  x: number;
  y: number;
  time: number;
  vx: number;
  vy: number;
};
function sphere(lon: number, lat: number): Point {
  const r = Math.cos(lat * rad);
  return [
    r * Math.sin(lon * rad),
    Math.sin(lat * rad),
    r * Math.cos(lon * rad),
  ];
}

// Natural Earth coast crossings in tenths of a degree, south to north.
// Adjust the longitude interval to keep the dot spacing even near the poles.
function landPoints() {
  const points: Point[] = [];
  coast.forEach((row, i) => {
    const lat = (i + 0.5) / 2 - 90;
    const step = 0.54 / Math.cos(lat * rad);
    for (let j = 0; j < row.length; j += 2) {
      const start = row[j] / 10,
        end = row[j + 1] / 10;
      if (end - start < 0.08) continue;
      const shift = (i % 2) / 2;
      const first = (Math.ceil(start / step - shift) + shift) * step;
      for (let lon = first; lon <= end; lon += step)
        points.push(sphere(lon, lat));
    }
  });
  return points;
}
const places = [
  { name: "Kerala", point: sphere(76.27, 9.97) }, // Kochi
  { name: "London", point: sphere(-0.128, 51.507) },
  { name: "Dubai", point: sphere(55.27, 25.2) },
];
// The two arcs have different bearings out of Kochi. Their waypoints and
// endpoints turn with the Earth, including when they cross the horizon.
function arc(via: Point, destination: Point) {
  const start = places[0].point;
  return Array.from({ length: 81 }, (_, i) => {
    const t = i / 80,
      u = 1 - t;
    const v = start.map(
      (a, k) => u * u * a + 2 * u * t * via[k] + t * t * destination[k],
    );
    const scale = (1 + 0.065 * 4 * t * u) / Math.hypot(...v);
    return v.map((n) => n * scale) as Point;
  });
}
const routes = [
  arc(sphere(13, 20), places[1].point),
  arc(sphere(74, 26), places[2].point),
];
let dots: Point[] | undefined;

function draw(canvas: HTMLCanvasElement, longitude: number, latitude: number) {
  const ctx = canvas.getContext("2d");
  const size = canvas.clientWidth;
  if (!ctx || !size) return;
  const pixels = Math.round(
    size * Math.min(2.5, Math.max(1.5, window.devicePixelRatio)),
  );
  if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
  ctx.setTransform(pixels / size, 0, 0, pixels / size, pixels / 2, pixels / 2);
  ctx.clearRect(-size / 2, -size / 2, size, size);
  const radius = size * 0.437;
  const sy = Math.sin(longitude * rad),
    cy = Math.cos(longitude * rad);
  const sp = Math.sin(latitude * rad),
    cp = Math.cos(latitude * rad);
  function project([x, y, z]: Point): Point {
    const depth = x * sy + z * cy;
    return [
      (x * cy - z * sy) * radius,
      (depth * sp - y * cp) * radius,
      depth * cp + y * sp,
    ];
  }

  const disc = (
    x: number,
    y: number,
    r: number,
    fill: string | CanvasGradient,
  ) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const glow = (x: number, y: number, r: number, color: string) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    disc(x, y, r, g);
  };
  const ocean = ctx.createRadialGradient(
    radius * 0.44,
    -radius * 0.64,
    0,
    0,
    0,
    radius,
  );
  ocean.addColorStop(0, "#087ba0");
  ocean.addColorStop(0.4, "#034275");
  ocean.addColorStop(0.8, "#021637");
  ocean.addColorStop(1, "#042b70");
  disc(0, 0, radius, ocean);
  ctx.save();
  ctx.clip();
  glow(-0.48 * radius, 0.78 * radius, radius * 0.78, "#046cffbf");
  glow(0.24 * radius, -radius, radius * 0.85, "#26ffe45c");

  dots ??= landPoints();
  const s = Math.max(0.72, radius * 0.006);
  const shades = [
    "#1977b4",
    "#178fc3",
    "#29bad3",
    "#38cedc",
    "#62e4e6",
    "#91fff4",
    "#dcfffa",
  ];
  const layers = shades.map(() => new Path2D());
  for (const point of dots) {
    const [x, y, z] = project(point);
    if (z <= 0) continue;
    const light =
      2.65 + (x * 0.85 - y * 2.95) / radius + point[1] * 0.23 + (1 - z) * 0.9;
    const layer =
      layers[Math.max(0, Math.min(layers.length - 1, Math.floor(light)))];
    const width = s * (0.56 + 0.44 * z);
    layer.rect(x - width / 2, y - s / 2, width, s);
  }
  layers.forEach((path, i) => {
    ctx.fillStyle = shades[i];
    ctx.fill(path);
  });
  const glass = ctx.createRadialGradient(0, 0, radius * 0.7, 0, 0, radius);
  glass.addColorStop(0, "#00378500");
  glass.addColorStop(0.72, "#0075ed17");
  glass.addColorStop(0.92, "#36cfff55");
  glass.addColorStop(1, "#9affffc7");
  disc(0, 0, radius, glass);
  glow(radius * 0.52, -radius * 0.89, radius * 0.48, "#91fffebf");
  glow(-radius * 0.55, radius * 0.86, radius * 0.28, "#2ca9ffd9");
  ctx.strokeStyle = "#afffffbd";
  ctx.lineWidth = Math.max(1, radius * 0.009);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.restore();

  const weight = Math.max(1.8, Math.min(radius * 0.012, 3.7));
  for (const route of routes) {
    ctx.beginPath();
    let visible = false;
    for (const point of route) {
      const [x, y, z] = project(point);
      if (z < 0 && Math.hypot(x, y) < radius) {
        visible = false;
        continue;
      }
      if (visible) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      visible = true;
    }
    ctx.lineCap = "round";
    ctx.setLineDash([0.01, weight * 2.2]);
    ctx.strokeStyle = "#001c4c";
    ctx.lineWidth = weight + 1.4;
    ctx.stroke();
    ctx.strokeStyle = "white";
    ctx.lineWidth = weight;
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const placed: { x: number; y: number; w: number }[] = [];
  const font = Math.max(11, Math.min(16, size * 0.026));
  ctx.font = "bold " + font + "px 'DM Sans Variable', sans-serif";
  ctx.textBaseline = "middle";
  for (const { name, point } of places) {
    const [x, y, z] = project(point);
    if (z <= 0) continue;
    glow(x, y, weight * 7, "#3effdfbd");
    disc(x, y, weight * 2.15, "#caffff");
    disc(x, y, weight * 1.55, "#02415b");
    disc(x, y, weight, "#78fff0");
    if (size < 206 || z < 0.16) continue;
    const w = ctx.measureText(name).width + font;
    const left = name === "London" || x + w + font > size / 2;
    const lx = name === "Dubai" ? x : x + (left ? -1 : 1) * (w * 0.5 + font);
    const ly = name === "Dubai" ? y - font * 1.9 : y;
    if (
      Math.abs(ly) + font > size / 2 ||
      Math.abs(lx) + w * 0.5 >= size / 2 ||
      placed.some(
        (p) =>
          Math.abs(lx - p.x) < (w + p.w) / 2 && Math.abs(p.y - ly) < 2 * font,
      )
    )
      continue;
    placed.push({ x: lx, y: ly, w });
    ctx.beginPath();
    ctx.roundRect(lx - w / 2, ly - font * 0.82, w, font * 1.64, 5);
    ctx.fillStyle = "#00142fec";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(name, lx, ly + 0.5);
  }
}

export function Globe() {
  const { reduce } = usePreferences();
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef<{ lon: number; lat: number }>({
    lon: home[0],
    lat: home[1],
  });
  const drag = useRef<Drag | null>(null);
  const motion = useRef<gsap.core.Timeline | null>(null);
  const frame = useRef(0);

  function stopMotion() {
    motion.current?.kill();
    motion.current = null;
  }

  function paint() {
    if (canvas.current)
      draw(canvas.current, view.current.lon, view.current.lat);
  }

  function turn(lon: number, lat: number) {
    stopMotion();
    view.current = { lon: lon % 360, lat: limitLatitude(lat) };
    if (!frame.current)
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        paint();
      });
  }

  function release(pointerId: number, time: number) {
    const last = drag.current;
    if (!last || last.id !== pointerId) return;
    drag.current = null;
    if (reduce) return;

    // A pause before letting go removes momentum. Cap even a fast flick
    // at 22 degrees, preserving the direction of a diagonal drag.
    const speed = Math.hypot(last.vx, last.vy);
    const drift =
      Math.min(22, speed * 200) *
      Math.exp(-Math.max(0, time - last.time - 24) / 45);
    const scale = speed > 0 ? drift / speed : 0;
    const current = view.current;
    const lon = current.lon + last.vx * scale;
    const lat = limitLatitude(current.lat + last.vy * scale);
    // Return via the nearest equivalent longitude, even across the date line.
    const target = home[0] + 360 * Math.round((lon - home[0]) / 360);
    if (!speed && current.lon === target && current.lat === home[1]) return;

    const timeline = gsap.timeline({
      onComplete: () => {
        motion.current = null;
        current.lon = home[0];
        current.lat = home[1];
        paint();
      },
    });
    motion.current = timeline;
    if (drift > 0.05) {
      timeline.to(current, {
        lon,
        lat,
        duration: 0.8,
        ease: "power3.out",
        onUpdate: paint,
      });
    }
    timeline.to(
      current,
      {
        lon: target,
        lat: home[1],
        duration: 1.55,
        ease: "power2.inOut",
        onUpdate: paint,
      },
      3.2,
    );
  }

  function step(by: number) {
    turn(view.current.lon + by, view.current.lat);
  }
  useEffect(() => {
    if (reduce) stopMotion();
    return stopMotion;
  }, [reduce]);

  useEffect(() => {
    const el = canvas.current!;
    function render() {
      draw(el, view.current.lon, view.current.lat);
    }
    const observer = new ResizeObserver(render);
    observer.observe(el);
    document.fonts.ready.then(() => {
      if (el.isConnected) render();
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, []);
  return (
    <div
      className={"scene " + styles.scene}
      role="group"
      aria-label="Globe showing routes from Kochi, Kerala to London and Dubai"
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <div className={"object " + styles.earth}>
        <canvas
          ref={canvas}
          role="img"
          aria-label="Rotate the globe with the arrow keys. Home restores Kerala, London and Dubai."
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.altKey || e.ctrlKey || e.metaKey) return;
            const { lon, lat } = view.current;
            switch (e.key) {
              case "ArrowLeft":
                step(-15);
                break;
              case "ArrowRight":
                step(15);
                break;
              case "ArrowUp":
                turn(lon, lat + 12);
                break;
              case "ArrowDown":
                turn(lon, lat - 12);
                break;
              case "Home":
                turn(...home);
                break;
              default:
                return;
            }
            e.preventDefault();
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || !e.isPrimary) return;
            stopMotion();
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = {
              id: e.pointerId,
              x: e.clientX,
              y: e.clientY,
              time: e.timeStamp,
              vx: 0,
              vy: 0,
            };
          }}
          onPointerUp={(e) => release(e.pointerId, e.timeStamp)}
          onLostPointerCapture={(e) => {
            if (drag.current?.id === e.pointerId) drag.current = null;
          }}
          onPointerMove={(e) => {
            const p = drag.current;
            if (!p || p.id !== e.pointerId) return;
            const ratio = 165 / e.currentTarget.clientWidth;
            const dx = (p.x - e.clientX) * ratio;
            const dy = (e.clientY - p.y) * ratio;
            const elapsed = Math.max(5, e.timeStamp - p.time);
            // Smooth recent angular velocity in degrees per millisecond.
            const weight = 1 - Math.exp(-elapsed / 45);
            p.vx += (dx / elapsed - p.vx) * weight;
            p.vy += (dy / elapsed - p.vy) * weight;
            turn(view.current.lon + dx, view.current.lat + dy);
            p.x = e.clientX;
            p.y = e.clientY;
            p.time = e.timeStamp;
          }}
        />
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Rotate globe west"
          onClick={() => step(-30)}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          aria-label="Reset view of the globe"
          title="Reset view of the globe"
          onClick={() => turn(...home)}
        >
          <RotateCcw size={15} />
          <span>Reset view</span>
        </button>
        <button
          type="button"
          aria-label="Rotate globe east"
          onClick={() => step(30)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
