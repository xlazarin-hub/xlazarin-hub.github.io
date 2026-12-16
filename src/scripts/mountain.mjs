// Orthographic terrain study. Axial coordinates, pointy-top hexes, one world unit per tile radius.
const tau = Math.PI * 2;
const ring = Array.from({ length: 6 }, (_, i) => [
  Math.sin((i * tau) / 6),
  Math.cos((i * tau) / 6),
]);
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgb = (color, light = 1) =>
  "rgb(" +
  color.map((v) => Math.round(clamp(v * light, 0, 255))).join(",") +
  ")";

function terrain() {
  let seed = 487;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tiles = [];
  for (let q = -10; q <= 10; q++)
    for (let r = -10; r <= 10; r++) {
      const x = Math.sqrt(3) * (q + r / 2),
        z = r * 1.5;
      const radius = Math.hypot(x, z * 1.08);
      if (radius > 15.4 + random() * 1.8) continue;
      const peak = (u, v, h, slope) =>
        h - Math.hypot(x - u, (z - v) * 1.1) * slope;
      const ridge = Math.max(
        peak(1, -4, 15, 1.34),
        peak(-7, -2, 10, 1.23),
        peak(8, 0, 9, 1.12),
        peak(-8, 5, 6, 0.88),
      );
      const noise =
        Math.sin(x * 0.71 + z * 0.54) * 0.79 + random() * 1.65 - 0.86;
      const basin = Math.hypot(x - 3, (z - 8) * 1.65);
      const height =
        Math.round(
          Math.max(0, Math.min(ridge + noise, (basin - 4.5) * 1.35 + noise)) *
            2,
        ) / 2;
      const light = random() * 0.14 + 0.92;
      const snow = height > 8.2 + random() * 2.1;
      const color = snow
        ? [224, 239, 241]
        : height > 6.4 + random()
          ? [126, 148, 161]
          : height > 3.4
            ? [112, 151, 130]
            : height > 0
              ? [138, 181, 135]
              : mix(
                  [44, 130, 151],
                  [84, 192, 181],
                  clamp((basin - 2) / 4, 0, 1),
                );
      tiles.push({
        x,
        z,
        height,
        color,
        snow,
        light,
        base: -1.8 - random() * 2.1 - (16 - radius) * 0.15,
        tree:
          height > 0 && height < 6.5 && random() < 0.49
            ? 0.85 + random() * 1.45
            : 0,
        rock: height > 0 && !snow && random() < 0.35,
        id: tiles.length,
      });
    }
  return tiles;
}

export function mountain(ctx) {
  const tiles = terrain();
  const summit = tiles.reduce((a, b) => (a.height > b.height ? a : b));
  let targets = [];
  function draw(angle, mode, selected = -1) {
    const w = ctx.canvas.width,
      h = ctx.canvas.height;
    const scale = Math.min(w / 37, h / (mode === "height" ? 36 : 31));
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const wire = mode === "wire",
      map = mode === "height";
    const tilt = map ? 0.96 : 0.46,
      up = Math.sqrt(1 - tilt * tilt);
    const X = (x, z) => x * c - z * s,
      Z = (x, z) => x * s + z * c;
    const points = ring.map(([x, z]) => [X(x, z), Z(x, z)]);
    const order = tiles.slice().sort((a, b) => Z(a.x, a.z) - Z(b.x, b.z));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.setTransform(
      scale,
      0,
      0,
      scale,
      w / 2,
      h / 2 + scale * (map ? 0 : 3.5),
    );
    const path = (points, fill, stroke = fill, width = 0.035) => {
      ctx.beginPath();
      for (const [x, y] of points) ctx.lineTo(x, y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    targets = [];
    for (const tile of order) {
      const { x, z, height, color, snow, light, tree, base, id } = tile;
      const u = X(x, z),
        depth = Z(x, z),
        v = depth * tilt - height * up;
      const top = points.map(([dx, dz]) => [u + dx, v + dz * tilt]);
      const bottom = points.map(([dx, dz]) => [
        u + dx,
        depth * tilt + dz * tilt - base * up,
      ]);
      const highlight = id === selected;
      const heat = mix([26, 65, 76], [189, 248, 184], Math.min(1, height / 12));
      const tint = map ? heat : color;
      const line = rgb(
        mix([52, 99, 96], [199, 255, 210], Math.min(1, (height + 2) / 16)),
      );
      for (let i = 0; i < 6; i++) {
        const j = (i + 1) % 6;
        if (points[i][1] + points[j][1] <= 0) continue;
        const sun =
          clamp(0.62 - (points[i][0] + points[j][0]) * 0.16, 0.35, 0.95) *
          light;
        const a = top[i],
          b = top[j],
          d = bottom[i],
          e = bottom[j];
        if (wire) {
          path([a, b, e, d], "#112024", line, 0.055);
          continue;
        }
        const side = map
          ? tint
          : height === 0
            ? [42, 87, 99]
            : snow
              ? [166, 196, 215]
              : [83, 107, 117];
        const cap = Math.min(height - base, snow ? 0.64 : 0.32) * up;
        const below = ([x, y]) => [x, y + cap];
        path([a, b, e, d], rgb(side, sun));
        path([a, b, below(b), below(a)], rgb(tint, sun + 0.09));
      }
      path(
        top,
        highlight ? "#ffe1a6" : wire ? "#13272a" : rgb(tint, light),
        highlight ? "#fff3d1" : wire ? line : rgb(tint, light * 0.94),
        highlight ? 0.12 : wire ? 0.056 : 0.035,
      );
      targets.push({ u, v, id });
      if (map || wire) continue;
      if (tree || tile.rock) {
        const size = tree || 0.72;
        path(
          [
            [u - 0.24, v],
            [u + 0.68, v + 0.12],
            [u + 0.17, v + 0.21],
          ],
          "#507660",
        );
        for (let i = 0; i < (tree ? 3 : 1); i++) {
          const y = v - i * size * 0.23,
            r = (tree ? 0.47 : 0.36) * (1 - 0.15 * i);
          const tip = [u, y - size * (tree ? 0.63 : 0.49)];
          path(
            [[u - r, y], tip, [u, y + 0.16]],
            tree ? ["#27675a", "#32806a", "#509474"][i] : "#afbec0",
          );
          path(
            [[u, y + 0.16], tip, [u + r, y]],
            tree ? ["#163f40", "#194c43", "#225c50"][i] : "#5b7378",
          );
        }
      }
      if (tile === summit) {
        path(
          [
            [u, v],
            [u, v - 1.9],
            [u + 0.09, v - 1.9],
            [u + 0.09, v],
          ],
          "#283941",
        );
        path(
          [
            [u + 0.09, v - 1.9],
            [u + 1.55, v - 1.55],
            [u + 0.09, v - 1.16],
          ],
          "#ff7051",
        );
      }
    }
  }
  function pick(x, y) {
    const m = ctx.getTransform();
    const u = (x * ctx.canvas.width - m.e) / m.a,
      v = (y * ctx.canvas.height - m.f) / m.d;
    let nearest = -1,
      best = 0.85;
    for (const t of targets) {
      const d = Math.hypot(t.u - u, (t.v - v) * 1.35);
      if (d < best) {
        nearest = t.id;
        best = d;
      }
    }
    return nearest;
  }
  return { draw, pick };
}