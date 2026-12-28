// Isometric drawing kit for prop stickers. Props are drawn in the same projection as the room,
// in sticker-local coordinates: (x, y) are floor units with the prop's footprint centred on
// (0, 0), z is pixels above the floor. Faces follow the room's convention: the "left" face is
// the y = max side (facing down-left), the "right" face the x = max side (facing down-right).
// Everything is mapped point by point, so outlines keep an even stroke at any sticker scale.

import { UH, UX, UY } from '../iso';
import { E, P, shade, type O } from '../svg';

export type Pt = [number, number];
const K = Math.SQRT2;
const TAU = Math.PI * 2;

/** Floor point (x, y) at height z px -> sticker-local screen point. */
export const ip = (x: number, y: number, z = 0): Pt => [(x - y) * UX, (x + y) * UY - z];

const path = (pts: Pt[], close = true) => 'M' + pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(' L') + (close ? ' Z' : '');
export const poly = (pts: Pt[], fill: string, o?: O) => P(path(pts), fill, o);
export const line = (pts: Pt[], stroke: string, sw = 2.5, o: O = {}) => P(path(pts, false), 'none', { ...o, s: stroke, sw });

/** Solid box with footprint (x, y, w, d), from height z to z + h. */
export function blk(x: number, y: number, w: number, d: number, h: number, top: string, left?: string, right?: string, z = 0, o: O = {}) {
  left ??= shade(top, -0.12);
  right ??= shade(top, -0.25);
  const z1 = z + h;
  return (
    poly([ip(x, y + d, z), ip(x + w, y + d, z), ip(x + w, y + d, z1), ip(x, y + d, z1)], left, o) +
    poly([ip(x + w, y, z), ip(x + w, y + d, z), ip(x + w, y + d, z1), ip(x + w, y, z1)], right, o) +
    poly([ip(x, y, z1), ip(x + w, y, z1), ip(x + w, y + d, z1), ip(x, y + d, z1)], top, o)
  );
}
/** Box centred on (cx, cy). */
export const blkC = (cx: number, cy: number, w: number, d: number, h: number, top: string, left?: string, right?: string, z = 0, o: O = {}) =>
  blk(cx - w / 2, cy - d / 2, w, d, h, top, left, right, z, o);

/** Rectangle on a left-facing plane y = Y, spanning x0..x1 and heights z0..z1. */
export const onL = (Y: number, x0: number, x1: number, z0: number, z1: number, fill: string, o?: O) =>
  poly([ip(x0, Y, z0), ip(x1, Y, z0), ip(x1, Y, z1), ip(x0, Y, z1)], fill, o);
/** Rectangle on a right-facing plane x = X, spanning y0..y1 and heights z0..z1. */
export const onR = (X: number, y0: number, y1: number, z0: number, z1: number, fill: string, o?: O) =>
  poly([ip(X, y0, z0), ip(X, y1, z0), ip(X, y1, z1), ip(X, y0, z1)], fill, o);
/** Rectangle on a horizontal plane at height z. */
export const onT = (z: number, x0: number, y0: number, x1: number, y1: number, fill: string, o?: O) =>
  poly([ip(x0, y0, z), ip(x1, y0, z), ip(x1, y1, z), ip(x0, y1, z)], fill, o);

/** Floor-plane circle of radius r (floor units) at height z: an ellipse on screen. */
export const disc = (x: number, y: number, z: number, r: number, fill: string, o?: O) => {
  const [cx, cy] = ip(x, y, z);
  return E(cx, cy, r * K * UX, r * K * UY, fill, o);
};

/** Upright cylinder: centre (x, y), radius r, from z to z + h. */
export function cyl(x: number, y: number, r: number, z: number, h: number, side: string, top?: string, o: O = {}) {
  const [cx, cb] = ip(x, y, z);
  const ct = cb - h, rx = r * K * UX, ry = r * K * UY;
  return P(`M${(cx - rx).toFixed(1)} ${ct.toFixed(1)} L${(cx - rx).toFixed(1)} ${cb.toFixed(1)} A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 0 ${(cx + rx).toFixed(1)} ${cb.toFixed(1)} L${(cx + rx).toFixed(1)} ${ct.toFixed(1)} Z`, side, o) +
    E(cx, ct, rx, ry, top ?? shade(side, 0.15), o);
}
/** Front half of a ring around an upright cylinder at height z (a hoop or band line). */
export const hoop = (x: number, y: number, r: number, z: number, stroke: string, sw = 2.5) => {
  const [cx, cy] = ip(x, y, z);
  const rx = r * K * UX, ry = r * K * UY;
  return P(`M${(cx - rx).toFixed(1)} ${cy.toFixed(1)} A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 0 ${(cx + rx).toFixed(1)} ${cy.toFixed(1)}`, 'none', { s: stroke, sw });
};

const ring = (f: (t: number) => Pt, a0: number, a1: number, n: number) => Array.from({ length: n + 1 }, (_, i) => f(a0 + ((a1 - a0) * i) / n));
/** Circle in the vertical plane x = X centred at (y, z); radius r in floor units. */
export const ringX = (X: number, y: number, z: number, r: number, a0 = 0, a1 = TAU, n = 28) =>
  ring((t) => ip(X, y + r * Math.cos(t), z + r * UH * Math.sin(t)), a0, a1, n);
/** Circle in the vertical plane y = Y centred at (x, z); radius r in floor units. */
export const ringY = (Y: number, x: number, z: number, r: number, a0 = 0, a1 = TAU, n = 28) =>
  ring((t) => ip(x + r * Math.cos(t), Y, z + r * UH * Math.sin(t)), a0, a1, n);

/** Convex hull (monotone chain). */
export function hull(pts: Pt[]): Pt[] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

/** Round rod lying along x (a log, a boiler, a cannon barrel); the x1 end cap is visible. */
export const rodX = (x0: number, x1: number, y: number, z: number, r: number, side: string, cap?: string, o: O = {}, half = false) => {
  const a1 = half ? Math.PI : TAU;
  const end1 = ringX(x1, y, z, r, 0, a1);
  return poly(hull([...ringX(x0, y, z, r, 0, a1), ...end1]), side, o) + poly(end1, cap ?? shade(side, 0.15), o);
};
/** Round rod lying along y; the y1 end cap is visible. */
export const rodY = (y0: number, y1: number, x: number, z: number, r: number, side: string, cap?: string, o: O = {}) =>
  poly(hull([...ringY(y0, x, z, r), ...ringY(y1, x, z, r)]), side, o) + poly(ringY(y1, x, z, r), cap ?? shade(side, 0.15), o);

/** Wheel standing on the left-facing side (plane y = Y), touching the floor. */
export const wheelY = (Y: number, x: number, r: number, tyre: string, hub = '#c9ccd6', z = 0) =>
  poly(ringY(Y, x, z + r * UH, r), tyre) + poly(ringY(Y, x, z + r * UH, r * 0.38), hub, { sw: 1.6 });
/** Wheel standing on the right-facing side (plane x = X), touching the floor. */
export const wheelX = (X: number, y: number, r: number, tyre: string, hub = '#c9ccd6', z = 0) =>
  poly(ringX(X, y, z + r * UH, r), tyre) + poly(ringX(X, y, z + r * UH, r * 0.38), hub, { sw: 1.6 });

/** Translate upright (front-facing) art so its base sits at floor point (x, y, z). */
export const stand = (x: number, y: number, z: number, inner: string, s = 1) => {
  const [a, b] = ip(x, y, z);
  return `<g transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(${s})">${inner}</g>`;
};
