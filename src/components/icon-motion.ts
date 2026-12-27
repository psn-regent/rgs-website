// Lucide uses a 24 x 24 viewBox. Animate the existing strokes in their
// source order, leaving the SVG itself free for expanded/selected states.
type Parts = number | number[];
function origin(x: number, y: number) {
  const point = (x / 24) * 100 + "% " + (y / 24) * 100 + "%";
  // Pin the pivot at both ends. A single keyframe would interpolate from (0,0).
  return [point, point];
}

function strokes(svg: SVGSVGElement, name: string) {
  const runs: Animation[] = [];
  const weight = Number(svg.getAttribute("stroke-width")) || 2;
  function play(
    parts: Parts,
    frames: PropertyIndexedKeyframes,
    duration = 480,
    delay = 0,
  ) {
    for (const index of [parts].flat()) {
      const part = svg.children[index];
      if (!part) continue;
      runs.push(
        part.animate(
          { easing: "ease-in-out", ...frames },
          { id: "icon-" + name, duration, delay },
        ),
      );
    }
  }
  function move(parts: Parts, x: number, y: number, delay = 0) {
    play(
      parts,
      { transform: ["none", "translate(" + x + "px," + y + "px)", "none"] },
      460,
      delay,
    );
  }
  function spin(parts: Parts, x: number, y: number, degrees = 360, delay = 0) {
    play(
      parts,
      {
        transformOrigin: origin(x, y),
        transform: ["rotate(0deg)", "rotate(" + degrees + "deg)"],
      },
      740,
      delay,
    );
  }
  function light(parts: Parts, delay = 0) {
    play(
      parts,
      { fill: ["currentColor", "currentColor"], fillOpacity: [0, 0.38, 0] },
      380,
      delay,
    );
  }
  function flash(parts: Parts, delay = 0) {
    play(
      parts,
      { opacity: [1, 0.32, 1], strokeWidth: [weight, 3.3, weight] },
      350,
      delay,
    );
  }
  // Negative fractions draw strokes from the other end.
  function trace(index: number, fraction = 1, delay = 0) {
    const path = svg.children[index];
    if (!(path instanceof SVGGeometryElement)) return;
    const length = path.getTotalLength();
    play(
      index,
      {
        strokeDasharray: [String(length), String(length)],
        strokeDashoffset: [0, length * fraction, 0],
        offset: [0, 0.24, 1],
      },
      470,
      delay,
    );
  }
  // Send a short gap along the wire, keeping both ends visible.
  function signal(index: number) {
    const path = svg.children[index];
    if (!(path instanceof SVGGeometryElement)) return;
    const length = path.getTotalLength();
    const dash = length + " 4";
    play(
      index,
      { strokeDasharray: [dash, dash], strokeDashoffset: [0, length + 4] },
      520,
      80,
    );
  }
  return { play, move, spin, light, flash, trace, signal, weight, runs };
}

type Motion = (pen: ReturnType<typeof strokes>) => void;
const point =
  (x: number, y: number): Motion =>
  ({ move }) =>
    move([0, 1], x * 0.5, y * 0.5);
const writeLines =
  (...order: number[]): Motion =>
  ({ trace }) =>
    order.forEach((line, i) => trace(line, -1, i * 100));

const motions: Record<string, Motion> = {
  "arrow-right": point(2.8, 0),
  "arrow-left": point(-2.8, 0),
  "arrow-down": point(0, 2.8),
  "arrow-up": point(0, -2.8),
  "arrow-up-right": point(2.4, -2.4),
  "chevron-down": ({ move }) => move(0, 0, 3),
  "chevron-right": ({ move }) => move(0, 3, 0),
  "rotate-ccw": ({ spin }) => spin([0, 1], 12, 12, -360),
  x: ({ trace }) => {
    trace(0, 0.62);
    trace(1, 0.62, 95);
  },
  plus: ({ play }) => {
    play(
      0,
      {
        transformOrigin: origin(12, 12),
        transform: ["none", "scaleX(.65)", "none"],
      },
      360,
    );
    play(
      1,
      {
        transformOrigin: origin(12, 12),
        transform: ["none", "scaleY(.65)", "none"],
      },
      360,
      100,
    );
  },
  play: ({ play }) =>
    play(0, {
      transform: ["none", "translateX(3px)", "none"],
      opacity: [1, 0.55, 1],
    }),
  search: ({ play }) =>
    play(
      [0, 1],
      {
        transform: [
          "none",
          "translate(-1.6px, 1px)",
          "translate(1.5px, -1.5px)",
          "none",
        ],
      },
      640,
    ),
  "clock-3": ({ spin }) => spin(1, 12, 12),
  "calendar-clock": ({ spin }) => spin(1, 17, 17.2),
  "calendar-days": ({ play, weight }) =>
    [4, 5, 6, 7, 8, 9].forEach((day, i) => {
      const mark = 0.18 + i * 0.115;
      play(
        day,
        {
          opacity: [1, 0.24, 0.24, 1, 1],
          strokeWidth: [weight, weight, weight, 3.35, weight],
          offset: [0, 0.14, mark, mark + 0.1, 1],
        },
        780,
      );
    }),
  check: ({ trace }) => trace(0, -0.84),
  "circle-check": ({ trace }) => trace(1, -0.84),
  "shield-check": ({ trace, light }) => {
    light(0);
    trace(1, 1, 85);
  },
  "list-checks": ({ trace }) => {
    trace(4);
    trace(3, 1, 170);
  },
  "users-round": ({ move }) => {
    move([0, 1], -1, 0);
    move(2, 0.95, 0, 75);
  },
  "user-round-plus": ({ trace }) => {
    trace(3, -1);
    trace(2, 1, 110);
  },
  "file-text": writeLines(2, 3, 4),
  "receipt-text": writeLines(1, 2, 0),
  "folder-open": ({ trace }) => trace(0, -0.21),
  "briefcase-business": ({ move, flash }) => {
    move(1, 0, -1.9);
    flash(0, 160);
  },
  "messages-square": ({ move }) => {
    move(0, 0, -1.3);
    move(1, 0, -2, 210);
  },
  "graduation-cap": ({ play }) =>
    play(
      1,
      {
        transformOrigin: origin(22, 10),
        transform: [
          "none",
          "rotate(33deg)",
          "rotate(-7deg)",
          "rotate(12deg)",
          "none",
        ],
      },
      780,
    ),
  sun: ({ flash }) =>
    [1, 8, 6, 4, 2, 7, 5, 3].forEach((ray, i) => flash(ray, i * 58)),
  workflow: ({ light, trace }) => {
    light(0);
    trace(1, 1, 90);
    light(2, 365);
  },
  cable: ({ flash, signal }) => {
    flash([4, 6]);
    signal(2);
    flash([1, 3], 445);
  },
  layers: ({ move }) => {
    move(0, 0, -1.4);
    move(2, 0, 1.4);
  },
  "chart-no-axes-combined": ({ trace }) => {
    [4, 5, 0, 1, 2].forEach((bar, i) => trace(bar, -0.8, i * 55));
    trace(3, -1, 180);
  },
  "arrow-down-right": point(2.4, 2.4),
  "chevron-left": ({ move }) => move(0, -3, 0),
  "move-down": point(0, 3),
  "move-right": point(3, 0),
  "loader-circle": ({ spin }) => spin(0, 12, 12),
  pause: ({ move }) => {
    move(0, 1.8, 0);
    move(1, -1.8, 0);
  },
  "person-wheelchair-mobility": ({ move, spin }) => {
    spin([0, 2], 9, 16, -140);
    move([1, 3, 4], 1, 0);
  },
  "user-round": ({ move }) => move(0, 0, 1.8),
  handshake: ({ play }) =>
    play(
      [0, 1, 2, 3, 4],
      {
        transform: [
          "none",
          "translateY(1.4px)",
          "translateY(-1px)",
          "translateY(1px)",
          "none",
        ],
      },
      640,
    ),
  "book-open": ({ play, light }) => {
    play(
      0,
      {
        transformOrigin: origin(12, 5),
        transform: ["none", "skewX(13deg)", "skewX(-9deg)", "none"],
      },
      640,
    );
    light(1, 180);
  },
  "book-open-check": ({ light, trace }) => {
    light(2);
    trace(1, 1, 120);
  },
  school: ({ light, flash }) => {
    flash(5);
    light(0, 170);
  },
  "badge-check": ({ trace, light }) => {
    trace(1, -1);
    light(0, 220);
  },
  "check-check": ({ trace }) => {
    trace(0, -1);
    trace(1, -1, 145);
  },
  "clipboard-check": ({ move, trace }) => {
    move(0, 0, 1);
    trace(2, 1, 95);
  },
  "clipboard-list": ({ trace, flash }) => {
    flash(4);
    trace(2, -1);
    flash(5, 180);
    trace(3, -1, 180);
  },
  "file-check-corner": ({ light, trace }) => {
    light(1);
    trace(2, 1, 140);
  },
  "file-search": ({ play }) =>
    play(
      [2, 3],
      {
        transform: [
          "none",
          "translate(-2px,-2px)",
          "translate(2px,-2px)",
          "none",
        ],
      },
      650,
    ),
  "search-check": ({ trace, light }) => {
    trace(0);
    light(1, 220);
  },
  files: ({ move }) => {
    move([0, 1], 1, -1);
    move(2, -1, 1, 90);
  },
  copy: ({ move, light }) => {
    move(0, -3, -3);
    light(0, 160);
  },
  calculator: ({ flash }) =>
    [5, 6, 3, 8, 2, 1].forEach((key, i) => flash(key, 75 * i)),

  // Devices and connections
  "code-xml": ({ move, trace }) => {
    move(0, 1, 0);
    move(1, -1, 0);
    trace(2, -1, 90);
  },
  "panels-top-left": ({ move }) => {
    move(1, 0, -2);
    move(2, 3, 0, 130);
  },
  monitor: ({ play }) =>
    play(
      0,
      {
        fill: ["currentColor", "currentColor"],
        fillOpacity: [0, 0.3, 0.08, 0.28, 0],
      },
      620,
    ),
  "monitor-smartphone": ({ light, move }) => {
    light(1);
    move(3, -2, 0, 100);
    light(3, 250);
  },
  smartphone: ({ flash, light }) => {
    flash(1);
    light(0, 155);
  },
  database: ({ light, move }) => {
    light(0);
    move(2, 0, 3, 140);
  },
  network: ({ light, signal }) => {
    light(2);
    signal(4);
    light([0, 1], 340);
  },
  server: ({ flash, light }) => {
    flash(2);
    light(0);
    flash(3, 180);
    light(1, 180);
  },
  "plug-zap": ({ move, flash }) => {
    move([0, 1, 2, 3], 1.4, -1.4);
    flash(4, 185);
  },
  "cloud-upload": ({ move, light }) => {
    move([0, 2], 0, -4);
    light(1, 210);
  },
  radio: ({ flash }) => {
    flash(4);
    flash([0, 3], 105);
    flash([1, 2], 220);
  },
  wifi: ({ flash }) => [0, 3, 2, 1].forEach((i, n) => flash(i, n * 90)),
  "wifi-off": ({ trace, flash }) => {
    flash([1, 2, 3, 4, 5]);
    trace(6, -1, 120);
  },
  waypoints: ({ light, signal }) => {
    light(6);
    signal(2);
    light(5, 315);
    light([3, 4], 430);
  },

  // Communication, design and location
  mail: ({ play }) =>
    play(
      0,
      {
        transformOrigin: origin(12, 7),
        transform: ["none", "scaleY(-.5)", "none"],
      },
      590,
    ),
  "mail-check": ({ move, trace }) => {
    move(1, 0, -1.5);
    trace(2, 1, 145);
  },
  send: ({ play }) =>
    play(
      [0, 1],
      {
        transform: [
          "none",
          "translate(-1px,1px)",
          "translate(1.35px,-1.35px)",
          "none",
        ],
      },
      580,
    ),
  "message-square-text": writeLines(3, 1, 2),
  headphones: ({ play }) =>
    play(
      0,
      {
        transformOrigin: origin(12, 12),
        transform: ["none", "scaleX(1.1)", "scaleX(.94)", "none"],
      },
      610,
    ),
  headset: ({ trace, light }) => {
    light(0);
    trace(1, -0.85, 115);
  },
  phone: ({ play }) =>
    play(
      0,
      {
        transformOrigin: origin(12, 12),
        transform: [
          "none",
          "rotate(-9deg)",
          "rotate(8deg)",
          "rotate(-6deg)",
          "rotate(4deg)",
          "none",
        ],
      },
      570,
    ),
  "phone-call": ({ flash, move }) => {
    move(2, 0, -1);
    flash(1, 55);
    flash(0, 195);
  },
  "phone-incoming": ({ move, light }) => {
    move([0, 1], -2, 2);
    light(2, 195);
  },
  megaphone: ({ play }) =>
    play(
      [0, 1, 2],
      {
        transformOrigin: origin(8, 14),
        transform: [
          "none",
          "rotate(-6deg)",
          "rotate(3deg)",
          "rotate(-5deg)",
          "none",
        ],
      },
      640,
    ),
  "pen-tool": ({ trace, light }) => {
    trace(2, -1);
    light(3, 175);
    light(1, 265);
  },
  "pencil-ruler": ({ move }) => {
    move([4, 5], -1, 1);
    move([0, 1, 2, 3], 1, 1, 170);
  },
  "wand-sparkles": ({ flash, move }) => {
    move([0, 1], -1, 1);
    flash([4, 7]);
    flash([2, 5], 120);
    flash([3, 6], 240);
  },
  lightbulb: ({ flash, light }) => {
    flash(2);
    flash(1, 85);
    light(0, 160);
  },
  wrench: ({ play }) =>
    play(
      0,
      {
        transformOrigin: origin(15, 9),
        transform: ["none", "rotate(13deg)", "rotate(-5deg)", "none"],
      },
      560,
    ),
  "map-pin": ({ move, light }) => {
    move([0, 1], 0, -1.45);
    light(1, 230);
  },
  route: ({ light, signal }) => {
    light(2);
    signal(0);
    light(1, 435);
  },
  compass: ({ play }) =>
    play(
      1,
      {
        transformOrigin: origin(12, 12),
        transform: [
          "none",
          "rotate(-85deg)",
          "rotate(17deg)",
          "rotate(-6deg)",
          "none",
        ],
      },
      740,
    ),
  earth: ({ spin }) => spin([0, 1, 2], 12, 12, 360),
  leaf: ({ trace, light }) => {
    trace(1, -0.8);
    light(0, 125);
  },
  moon: ({ play }) =>
    play(
      0,
      {
        transformOrigin: origin(12, 12),
        transform: ["none", "rotate(-22deg)", "rotate(8deg)", "none"],
      },
      720,
    ),
};

// One listener per input type covers new route content and interactive demos.
// Keep nested controls independent so hovering a card doesn't play its links.
const surface = [
  "a",
  "button",
  "summary",
  "label",
  "[data-icon-area]",
  ".signal",
  ".mini-label",
  ".sample-sheet > div",
  ".site-plan > div:not(.plan-pair)",
  ".plan-pair > div",
  ".site-sync > div",
  ".map-example",
].join(",");

export function startIconMotion() {
  if (!Element.prototype.animate) return;
  const playing = new Map<SVGSVGElement, Animation[]>();
  function run(svg: SVGSVGElement) {
    if (playing.has(svg)) return;
    const name = Array.from(svg.classList)
      .find((value) => value.startsWith("lucide-"))
      ?.slice(7);
    if (!name || !Object.hasOwn(motions, name)) return;
    const pen = strokes(svg, name);
    motions[name](pen);
    playing.set(svg, pen.runs);
    Promise.allSettled(pen.runs.map((run) => run.finished)).then(() =>
      playing.delete(svg),
    );
  }
  function enter(target: EventTarget | null, from?: EventTarget | null) {
    if (!(target instanceof Element)) return;
    const inside = (el: Element) => from instanceof Node && el.contains(from);
    // Keep the tile active across the whole card, but only animate a
    // feature arrow when entering its own link.
    const card = target.closest(".highlights article");
    if (card && !inside(card)) {
      const tile = card.querySelector<SVGSVGElement>(".emblem-core svg.lucide");
      if (tile) run(tile);
    }
    const area = target.closest(surface) ?? target.closest("svg.lucide");
    if (!area || inside(area)) return;
    if (area instanceof SVGSVGElement) {
      if (!area.closest(".emblem-core")) run(area);
    } else {
      area.querySelectorAll<SVGSVGElement>("svg.lucide").forEach(run);
    }
  }
  const controller = new AbortController();
  const options = { signal: controller.signal, capture: true };
  document.addEventListener(
    "pointerover",
    (event) => {
      if (event.pointerType !== "touch")
        enter(event.target, event.relatedTarget);
    },
    options,
  );
  document.addEventListener(
    "focusin",
    (event) => {
      if (
        event.target instanceof Element &&
        event.target.matches(":focus-visible")
      )
        enter(event.target, event.relatedTarget);
    },
    options,
  );
  // A tap produces a click. Scrolling past a card should never trigger it.
  document.addEventListener(
    "click",
    (event) => {
      if (
        event instanceof PointerEvent &&
        event.pointerType === "touch" &&
        event.target instanceof Element
      ) {
        const target = event.target.closest("button") ?? event.target;
        requestAnimationFrame(() => {
          if (!controller.signal.aborted && target.isConnected) enter(target);
        });
      }
    },
    options,
  );
  return () => {
    controller.abort();
    playing.forEach((runs) => runs.forEach((animation) => animation.cancel()));
    playing.clear();
  };
}
