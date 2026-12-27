// Use a square 400-unit coordinate system for the original glass illustrations.
// The canvas is visible only during one gesture. The glass pieces come from
// the original decoded image, so the page never needs a second set of assets.
const phase = (t: number, from: number, to: number) =>
  Math.max(0, Math.min(1, (t - from) / (to - from)));

function ease(t: number, from: number, to: number) {
  const p = phase(t, from, to);
  return p * p * (3 - 2 * p);
}

function pulse(t: number, start: number, peak: number, end: number) {
  return ease(t, start, peak) - ease(t, peak, end);
}

export function serviceMotion(
  image: string,
  art: HTMLImageElement,
  c: CanvasRenderingContext2D,
) {
  function original() {
    c.drawImage(art, 0, 0, 400, 400);
  }

  function piece(
    path: Path2D,
    x: number,
    y: number,
    scale = 1,
    angle = 0,
    cx = 0,
    cy = 0,
  ) {
    c.save();
    c.translate(x + cx, y + cy);
    c.rotate(angle);
    c.scale(scale, scale);
    c.translate(-cx, -cy);
    c.clip(path);
    original();
    c.restore();
  }

  function ellipse(
    x: number,
    y: number,
    rx: number,
    ry: number,
    fill: string,
    opacity = 1,
  ) {
    c.save();
    c.globalAlpha = opacity;
    c.fillStyle = fill;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function light(
    path: Path2D,
    width: number,
    opacity: number,
    colour = "#fff",
  ) {
    c.save();
    c.globalAlpha = opacity;
    c.lineWidth = width;
    c.lineJoin = c.lineCap = "round";
    c.strokeStyle = colour;
    c.shadowColor = "#95fffe";
    c.shadowBlur = 12;
    c.stroke(path);
    c.restore();
  }

  switch (image) {
    case "launch": {
      // A sound wave expands from the angled ear cup of the campaign headphones.
      const wave = new Path2D();
      wave.ellipse(0, 0, 45, 60, 0.65, -Math.PI, Math.PI);
      return {
        duration: 1.55,
        draw(t: number) {
          original();
          for (let i = 0; i < 3; i++) {
            const p = phase(t, i * 0.16, i * 0.16 + 0.68);
            const radius = 0.56 + p * 1.38;
            c.save();
            c.translate(288, 282);
            c.scale(radius, radius);
            light(wave, 2 / radius, 0.86 * pulse(p, 0, 0.34, 1), "#8dfff1");
            c.restore();
          }
        },
      };
    }
    case "lightbook": {
      // Light catches successive page edges, moving outwards from the spine.
      const pages = [
        "M202 285 Q201 143 295 89",
        "M202 285 Q224 133 352 115",
        "M202 285 Q225 157 353 149",
        "M202 285 Q244 176 377 184",
        "M202 285 Q237 212 390 230",
      ].map((edge) => new Path2D(edge));
      return {
        duration: 1.65,
        draw(t: number) {
          original();
          pages.forEach((edge, i) => {
            const start = i * 0.117;
            c.save();
            c.setLineDash([255 * ease(t, start, start + 0.32), 270]);
            light(
              edge,
              3,
              pulse(t, start, start + 0.27, start + 0.53),
              "#acffff",
            );
            c.restore();
          });
        },
      };
    }
    case "platforms": {
      // Press the stack together, then register each layer in order.
      const top = new Path2D(
        "M0 0H400V169H322L228 205Q203 215 177 205L82 169H0Z",
      );
      const middle = new Path2D(
        "M0 0H400V231H325L225 271Q202 280 178 271L80 231H0Z",
      );
      const edges = [
        new Path2D("M83 149L179 178Q202 187 226 178L325 143"),
        new Path2D("M75 205L179 241Q201 251 226 242L331 204"),
        new Path2D("M67 268L181 309Q202 317 227 309L337 266"),
      ];
      return {
        duration: 1.3,
        draw(t: number) {
          const upper = 32 * pulse(t, 0, 0.27, 0.72);
          const lower = 15 * pulse(t, 0.1, 0.34, 0.58);
          original();
          piece(middle, 0, lower);
          piece(top, 0, upper);
          edges.forEach((edge, i) => {
            c.save();
            c.translate(0, [upper, lower, 0][i]);
            light(
              edge,
              7,
              pulse(t, 0.06 + i * 0.19, 0.28 + i * 0.19, 0.55 + i * 0.22),
            );
            c.restore();
          });
        },
      };
    }
    case "learning": {
      const play = new Path2D(
        "M121 171Q121 153 142 157L211 208Q222 218 208 231L141 266Q120 271 121 253Z",
      );
      const track = new Path2D("M91 269L252 308");
      return {
        duration: 1.45,
        draw(t: number) {
          const press = pulse(t, 0, 0.14, 0.33);
          const active = ease(t, 0.07, 0.25) * (1 - ease(t, 0.85, 1));
          original();
          piece(play, 0, 0, 1 + 0.19 * press, 0, 155, 215);
          c.save();
          c.globalAlpha = 0.4 * active;
          c.fillStyle = "#deffff";
          c.fill(play);
          c.restore();
          light(track, 5, 0.3 * active);
          c.save();
          c.setLineDash([168 * ease(t, 0.17, 0.88), 180]);
          light(track, 7, active, "#90ffef");
          c.restore();
        },
      };
    }
    case "admissions": {
      const ball = new Path2D();
      ball.arc(287, 48, 25.8, 0, Math.PI * 2);
      // Land on each tread, with a short contact shadow at each bounce.
      const steps = [
        [116, 294],
        [149, 252],
        [181, 208],
        [217, 166],
        [251, 126],
        [287, 74],
      ];
      return {
        duration: 1.72,
        draw(t: number) {
          original();
          const travel = phase(t, 0.145, 0.97) * (steps.length - 1);
          const n = Math.min(steps.length - 2, Math.floor(travel));
          const f = travel - n;
          const [x, y] = steps[n],
            [nextX, nextY] = steps[n + 1];
          const left = x + (nextX - x) * f;
          const floor = y + (nextY - y) * f;
          const lift = 4 * f * (1 - f);
          ellipse(287, 46, 31, 28, "#fefefe", ease(t, 0, 0.11));
          const size = ease(t, 0.018, 0.134) * (1 + 0.06 * lift);
          ellipse(
            left,
            floor + 6,
            24 - 10 * lift,
            6,
            "#035579",
            0.35 * (1 - lift) * size * (1 - ease(t, 0.82, 0.98)),
          );
          piece(ball, left - 287, floor - 74 - 33 * lift, size, 0, 287, 48);
        },
      };
    }
    case "records": {
      const folder = new Path2D(
        "M0 0H400V152L230 181Q224 181 215 166L204 152Q197 145 184 148L121 162Q99 169 96 197H0Z",
      );
      const page = new Path2D(
        "M141 150L150 121Q154 108 177 104L304 85Q329 83 322 109L318 123Z",
      );
      return {
        duration: 1.48,
        draw(t: number) {
          const lift = 56 * (ease(t, 0, 0.32) - ease(t, 0.68, 1));
          original();
          c.save();
          c.clip(folder);
          // Keep the lower edge behind the folder lip as the report rises.
          const k = lift / 39;
          const skew = 0.24;
          const slope = 0.15;
          const lip = 171;
          c.save();
          c.transform(
            1 - slope * skew * k,
            slope * k,
            -skew * k,
            1 + k,
            lip * skew * k,
            -lip * k,
          );
          piece(page, 0, 0);
          c.restore();
          c.translate(skew * lift, -lift);
          c.transform(1, -0.16, -0.2, 1, 181, 127);
          c.fillStyle = "#004d7e";
          c.globalAlpha = 0.8 * (ease(t, 0.1, 0.3) - ease(t, 0.7, 0.94));
          for (let i = 0; i < 4; i++) {
            const h =
              [20, 33, 26, 49][i] * ease(t, 0.17 + i * 0.065, 0.43 + i * 0.065);
            c.fillRect(10 + i * 25, 59 - h, 13, h);
          }
          c.restore();
        },
      };
    }
    case "it": {
      // Pass a status check across the three visible faces of the server cube.
      const tile = new Path2D();
      tile.roundRect(-0.43, -0.43, 0.86, 0.86, 0.09);
      return {
        duration: 1.38,
        draw(t: number) {
          original();
          function face(
            x: number,
            y: number,
            dx: number,
            dy: number,
            sx: number,
            sy: number,
            start: number,
          ) {
            c.save();
            c.transform(dx, dy, sx, sy, x, y);
            for (let row = 0; row < 3; row++)
              for (let col = 0; col < 3; col++) {
                const at = start + (row + col) * 0.085;
                c.save();
                c.translate(col, row);
                c.globalAlpha = pulse(t, at, at + 0.105, at + 0.35);
                c.fillStyle = "#abffffad";
                c.strokeStyle = "white";
                c.lineWidth = 0.052;
                c.fill(tile);
                c.stroke(tile);
                c.restore();
              }
            c.restore();
          }
          face(207, 63, 45, 22, -45, 22, 0);
          face(94, 150, 45, 22, 0, 59, 0.25);
          face(320, 150, -45, 22, 0, 59, 0.31);
        },
      };
    }
    case "campus-support": {
      const front = new Path2D(
        "M40 195Q40 147 89 139L217 125Q279 120 281 181V229Q281 274 236 278L126 291L80 335L66 331L70 293Q39 286 40 244Z",
      );
      const reply = [
        new Path2D("M184 98L304 111"),
        new Path2D("M275 135L305 139"),
      ];
      return {
        duration: 1.64,
        draw(t: number) {
          original();
          piece(
            front,
            0,
            0,
            1 + 0.068 * pulse(t, 0.01, 0.21, 0.56),
            0,
            164,
            207,
          );
          for (let i = 0; i < 3; i++) {
            const at = i * 0.091;
            const r = 11 * pulse(t, at, at + 0.16, at + 0.47);
            ellipse(119 + 47 * i, 251 - 4 * i - r, r, r, "#034d74", 0.85);
          }
          reply.forEach((line, i) => {
            const at = 0.4 + i * 0.12;
            c.save();
            c.setLineDash([125 * ease(t, at, at + 0.21), 135]);
            light(line, 9, ease(t, at, at + 0.1) * (1 - ease(t, 0.79, 1)));
            c.restore();
          });
        },
      };
    }
    case "web": {
      const code = [
        new Path2D("M229 184L201 215L229 239"),
        new Path2D("M262 168L241 245"),
        new Path2D("M278 180L308 202L278 231"),
      ];
      return {
        duration: 1.38,
        draw(t: number) {
          original();
          for (let i = 0; i < 3; i++) {
            const at = i * 0.11;
            ellipse(
              100 + i * 37,
              111 - i * 4,
              13,
              12,
              "#fff",
              0.85 * pulse(t, at, at + 0.11, at + 0.27),
            );
            c.save();
            c.setLineDash([90 * ease(t, at + 0.1, at + 0.41), 110]);
            light(
              code[i],
              10,
              ease(t, at + 0.1, at + 0.2) * (1 - ease(t, 0.76, 1)),
            );
            c.restore();
          }
        },
      };
    }
    case "marketing": {
      // Rotate each colour sample about the pin. The front swatch stays put.
      const fan = [
        "M32 310L64 77C70 40 119 25 146 57L77 329L47 335Q32 329 32 310",
        "M36 313L129 80C151 34 227 39 216 100L76 331H45Z",
        "M39 316L199 108C233 61 295 95 272 142L78 335H45Z",
        "M42 316L240 151C298 106 350 173 307 212L93 334H49Z",
        "M45 316Q49 307 76 297L294 202C373 169 387 297 314 309L71 339Q39 341 45 316",
      ].map((d) => new Path2D(d));
      return {
        duration: 1.43,
        draw(t: number) {
          original();
          const fold = ease(t, 0, 0.035) * (1 - ease(t, 0.94, 1));
          c.save();
          c.globalAlpha = fold;
          c.fillStyle = "#fefefe";
          c.fillRect(25, 27, 345, 265);
          c.fillRect(26, 285, 59, 48);
          c.restore();
          fan.forEach((part, i) => {
            const offset = i * 0.029;
            const close = pulse(t, offset, 0.34 + offset, 0.81 + offset);
            const recoil = pulse(
              t,
              0.62 + offset,
              0.78 + offset,
              0.89 + offset,
            );
            const angle = [0.92, 0.72, 0.5, 0.25, 0][i];
            piece(
              part,
              0,
              0,
              1 - 0.12 * close * angle,
              angle * (close - 0.065 * recoil),
              52,
              320,
            );
          });
        },
      };
    }
    case "bpo": {
      // Two interlocked loops hand the same band of light to each other.
      const links = [
        new Path2D(
          "M163 145L254 209Q292 240 236 261L101 303Q36 324 57 265L120 145Q135 119 163 145Z",
        ),
        new Path2D(
          "M154 199Q142 175 175 146L270 68Q322 26 332 94L347 170Q353 222 302 220L155 202",
        ),
      ];
      return {
        duration: 1.65,
        draw(t: number) {
          original();
          links.forEach((loop, i) => {
            const start = i * 0.39;
            const travel = ease(t, start, start + 0.61);
            c.save();
            c.setLineDash([92, 700]);
            c.lineDashOffset = 92 - 755 * travel;
            const glow =
              ease(t, start, start + 0.1) *
              (1 - ease(t, start + 0.48, start + 0.61));
            light(loop, 32, 0.42 * glow, "#6fffff");
            light(loop, 8, 0.96 * glow);
            c.restore();
          });
        },
      };
    }
  }
}
