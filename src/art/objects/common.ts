// Reusable scenery pieces. Upright sprites are drawn with their base centre at (0,0)
// so they can be dropped onto the floor with `at()` or wrapped as sticker objects.

import { LEFT_X0, LEFT_X1, N, RIGHT_X0, RIGHT_X1 } from '../iso';
import { C, E, G, L, P, R, rng, sparkle, OUT, shade } from '../svg';

export const leaf = (x: number, y: number, ang: number, len: number, color: string) =>
  G(
    P(`M0 0 Q${len * 0.45} ${-len * 0.22} ${len} ${len * 0.08} Q${len * 0.5} ${len * 0.12} 0 0 Z`, color, { sw: 2 }) +
      L(`M2 0 Q${len * 0.5} ${-len * 0.06} ${len * 0.92} ${len * 0.07}`, shade(color, -0.25), 1.3),
    `translate(${x} ${y}) rotate(${ang})`,
  );

/** Coconut palm, ~200 tall. */
export function palm(h = 200, lean = 14, color = '#62c39b') {
  const tx = lean, ty = -h;
  const trunk =
    P(`M-7 0 Q${lean * 0.2 - 8} ${-h * 0.5} ${tx - 5} ${ty + 6} L${tx + 5} ${ty + 6} Q${lean * 0.2 + 8} ${-h * 0.5} 7 0 Z`, '#f2b880') +
    Array.from({ length: 7 }, (_, i) => {
      const t = (i + 1) / 8;
      const x = lean * t * t, y = -h * t;
      return L(`M${x - 6} ${y + 2} Q${x} ${y - 2} ${x + 6} ${y + 2}`, '#c98f55', 1.6);
    }).join('');
  const leaves = [-160, -125, -95, -60, -25, 10, 160 - 360 + 360].map((a, i) =>
    leaf(tx, ty, a, 62 + (i % 2) * 12, i % 2 ? color : shade(color, -0.1)),
  ).join('');
  const nuts = C(tx - 6, ty + 8, 5.5, '#8b5a3c') + C(tx + 5, ty + 9, 5.5, '#8b5a3c') + C(tx, ty + 14, 5, '#7a4c30');
  return trunk + nuts + leaves;
}

/** Pine tree, ~170 tall. */
export function pine(h = 170, color = '#4f9a74', snow = false) {
  const w = h * 0.36;
  const tiers = [0, 1, 2].map((i) => {
    const top = -h + i * h * 0.24;
    const bot = top + h * 0.42;
    const ww = w * (0.55 + i * 0.25);
    const fill = shade(color, -i * 0.06);
    return (
      P(`M0 ${top} L${ww} ${bot} Q0 ${bot + 8} ${-ww} ${bot} Z`, fill) +
      (snow ? P(`M0 ${top} L${ww * 0.45} ${top + h * 0.19} Q${ww * 0.2} ${top + h * 0.15} 0 ${top + h * 0.2} Q${-ww * 0.2} ${top + h * 0.15} ${-ww * 0.45} ${top + h * 0.19} Z`, '#ffffff', { sw: 1.6 }) : '')
    );
  });
  return R(-7, -h * 0.25, 14, h * 0.25, 2, '#8b5a3c') + tiers.join('');
}

/** Round leafy bush, base centre at (0,0). */
export const bush = (r = 30, color = '#7cc96a') =>
  C(-r * 0.6, -r * 0.6, r * 0.65, shade(color, -0.08)) + C(r * 0.6, -r * 0.6, r * 0.65, shade(color, -0.08)) + C(0, -r * 0.95, r * 0.75, color) +
  L(`M${-r * 0.3} ${-r} q4 -3 8 0 M${r * 0.2} ${-r * 0.5} q4 -3 8 0`, shade(color, -0.25), 1.5);

export const rock = (w = 40, color = '#a8a2b0') =>
  P(`M${-w / 2} 0 Q${-w / 2} ${-w * 0.5} ${-w * 0.1} ${-w * 0.55} Q${w * 0.35} ${-w * 0.6} ${w / 2} ${-w * 0.15} L${w / 2} 0 Z`, color) +
  L(`M${-w * 0.1} ${-w * 0.4} q${w * 0.1} ${-w * 0.05} ${w * 0.2} 0`, '#ffffff', 2, { op: 0.6 });

export const grass = (color = '#5aa84a') => L('M-6 0 L-8 -10 M-2 0 L-1 -13 M3 0 L7 -10', color, 2);

/** Scatter little sprites across a floor region. Returns screen-space SVG. */
export function scatter(seed: number, count: number, fn: (r: () => number) => string) {
  const r = rng(seed);
  return Array.from({ length: count }, () => fn(r)).join('');
}

/** Potted plant, base at (0,0). */
export const pottedPlant = (pot = '#e9a87a', leafC = '#7cc96a', h = 70) =>
  P(`M-18 ${-h * 0.4} L-13 -4 Q0 4 13 -4 L18 ${-h * 0.4} Z`, pot) + E(0, -h * 0.4, 20, 9, shade(pot, -0.1)) + E(0, -h * 0.4, 15, 6, '#7a5240', { s: false }) +
  leaf(0, -h * 0.4, -140, h * 0.6, leafC) + leaf(0, -h * 0.4, -40, h * 0.6, leafC) + leaf(0, -h * 0.45, -95, h * 0.62, shade(leafC, -0.1)) +
  leaf(0, -h * 0.35, -170, h * 0.45, leafC) + leaf(0, -h * 0.35, -10, h * 0.45, leafC);

/** Stars sprinkled in a rect (for windows). */
export const starfield = (seed: number, x: number, y: number, w: number, h: number, n = 18) =>
  scatter(seed, n, (r) => {
    const sx = x + r() * w, sy = y + r() * h;
    return r() > 0.8 ? sparkle(sx, sy, 2 + r() * 2.5) : C(sx, sy, 0.4 + r() * 0.6, '#ffffff', { s: false, op: 0.9 });
  });

/** Vertical panel seams across a wall (wall space). */
export const panels = (color: string, step = 12, from = 0, to = 100, y0 = 0, y1 = 100) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => L(`M${from + i * step} ${y0} V${y1}`, color, 1.5)).join('');

/** Lighting truss with hanging spotlights (wall space, along the top). */
export function truss(x0: number, x1: number, y: number, lights: string[]) {
  const segs = Math.round((x1 - x0) / 5);
  let zig = '';
  for (let i = 0; i < segs; i++) {
    const a = x0 + (i * (x1 - x0)) / segs, b = x0 + ((i + 1) * (x1 - x0)) / segs;
    zig += `M${a} ${i % 2 ? y + 3 : y} L${b} ${i % 2 ? y : y + 3} `;
  }
  const bars = R(x0, y, x1 - x0, 3, 0, 'none', { s: '#e4e7ee', sw: 2.5 }) + L(zig, '#e4e7ee', 1.6) + L(`M${x0 + 2} ${y} L${x0 - 3} ${y - 8} M${x1 - 2} ${y} L${x1 + 3} ${y - 8}`, '#c9ccd6', 1.5);
  const cans = lights.map((c, i) => {
    const x = x0 + ((i + 0.5) * (x1 - x0)) / lights.length;
    return L(`M${x} ${y + 3} V${y + 6}`, '#c9ccd6', 2) + R(x - 2.6, y + 6, 5.2, 5.5, 1.6, '#2b2630') + E(x, y + 11.5, 2.6, 1.1, c, { sw: 1.2 });
  }).join('');
  return bars + cans;
}

/** Framed window (wall space) with arbitrary content clipped by simple overpaint. */
export const windowFrame = (x: number, y: number, w: number, h: number, frame = '#ffffff', glass = '#bfe6ff', mullions = true) =>
  R(x, y, w, h, 1.5, glass, { sw: 2 }) + (mullions ? L(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, frame, 2.5) : '') +
  R(x, y, w, h, 1.5, 'none', { s: frame, sw: 4 }) + R(x, y, w, h, 1.5, 'none', { sw: 1.5 });

/** A simple framed picture (wall space). */
export const picture = (x: number, y: number, w: number, h: number, inner: string, frame = '#c98f55') =>
  R(x - 1.5, y - 1.5, w + 3, h + 3, 1, frame, { sw: 1.5 }) + R(x, y, w, h, 0.5, '#fff8ee', { sw: 1 }) + inner;

/** Wall-space door. */
export const door = (x: number, w: number, color: string, h = 42) =>
  R(x, 100 - h, w, h, 1.5, color, { sw: 2 }) + R(x + 2, 100 - h + 3, w - 4, h * 0.38, 1, shade(color, 0.15), { sw: 1.2 }) +
  R(x + 2, 100 - h * 0.52, w - 4, h * 0.42, 1, shade(color, 0.15), { sw: 1.2 }) + C(x + w - 3, 100 - h * 0.5, 0.9, '#ffd45c', { sw: 1 });

export type Box = [number, number, number, number];
/** Whole floor in floor coordinates. */
export const FLOOR: Box = [0, 0, N, N];
/** Whole left / right wall in decor coordinates. */
export const LEFT: Box = [LEFT_X0, 0, LEFT_X1, 100];
export const RIGHT: Box = [RIGHT_X0, 0, RIGHT_X1, 100];

/** Solid fill of a surface. */
export const fill = (c: string, [x0, y0, x1, y1]: Box) => R(x0, y0, x1 - x0, y1 - y0, 0, c, { s: false });

/** Checkerboard or grid (defaults to the whole floor). */
export function tiles(a: string, b: string | null, step = 10, line?: string, box: Box = FLOOR) {
  const [x0, y0, x1, y1] = box;
  let s = fill(a, box);
  for (let x = x0; x < x1; x += step)
    for (let y = y0; y < y1; y += step)
      if (b && (Math.round((x - x0) / step) + Math.round((y - y0) / step)) % 2) s += R(x, y, step, step, 0, b, { s: false });
  if (line) {
    for (let x = x0 + step; x < x1; x += step) s += L(`M${x} ${y0} V${y1}`, line, 1.2);
    for (let y = y0 + step; y < y1; y += step) s += L(`M${x0} ${y} H${x1}`, line, 1.2);
  }
  return s;
}

/** Planks. dir 'x' = boards running along x. Defaults to the whole floor. */
export function planks(color: string, step = 8, dir: 'x' | 'y' = 'x', seed = 3, box: Box = FLOOR) {
  const [x0, y0, x1, y1] = box;
  const r = rng(seed);
  const line = shade(color, -0.22);
  let s = fill(color, box);
  if (dir === 'x') {
    for (let y = y0 + step; y < y1 + step; y += step) {
      if (y < y1) s += L(`M${x0} ${y} H${x1}`, line, 1.3);
      for (let x = x0 + r() * 40; x < x1; x += 50 + r() * 30) s += L(`M${x} ${y - step} V${Math.min(y, y1)}`, line, 1.1);
    }
  } else {
    for (let x = x0 + step; x < x1 + step; x += step) {
      if (x < x1) s += L(`M${x} ${y0} V${y1}`, line, 1.3);
      for (let y = y0 + r() * 40; y < y1; y += 50 + r() * 30) s += L(`M${x - step} ${y} H${Math.min(x, x1)}`, line, 1.1);
    }
  }
  return s;
}

/** Bunting flags hanging in a curve (wall space). */
export function bunting(x0: number, x1: number, y: number, colors: string[], sag = 6) {
  const n = Math.round((x1 - x0) / 6);
  let s = L(`M${x0} ${y} Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`, OUT, 1.2);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = x0 + (x1 - x0) * t;
    const yy = y + sag * 4 * t * (1 - t) * 1;
    s += P(`M${x - 2.4} ${yy} L${x + 2.4} ${yy} L${x} ${yy + 5} Z`, colors[i % colors.length], { sw: 1 });
  }
  return s;
}

export { G, OUT };
