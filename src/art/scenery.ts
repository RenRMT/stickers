// Building blocks for scene backgrounds: deep windows and niches, rounded furniture with trim,
// floors, lamps and the picture frame. Scenery has a softer outline than stickers, so stickers
// always read as closer.
//
// Coordinates. The back corner of the first room's floor is always at (CX, CY), in the small and in
// the extended picture alike, so stickers stay where they are when a scene opens up. Floor points are
// (x, y) in floor units, see iso.ts. Wall drawings use floor units both ways: u runs from the back
// corner outward, v is 0 at the floor and negative upward. Going 1 unit into a wall moves a point
// (+1, -1) on both walls, so openings are drawn the same way on either side.

import { CX, CY, N, UX, UY, flat, fp, onFloorAt, strokes } from './iso';
import { G, pen, rng, shade } from './svg';

export const INK = '#8a6555';
export const CREAM = '#fffaf0';
export const { C, E, R, P, L, Poly, tube, scallop, star } = pen(INK);

type Pt = [number, number];
/** Pixels per wall unit, up. */
export const UV = 4.6;
/** Height of a full wall, and of a wall that is cut to look over it, in wall units. */
export const TALL = 150, CUT = 300 / UV;

const f = (v: number) => +v.toFixed(2);
const path = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join(' ');

/** Blend two #rrggbb colours. */
export function mix(a: string, b: string, t: number) {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t) << s;
  return '#' + (ch(16) | ch(8) | ch(0)).toString(16).padStart(6, '0');
}

/** Ids only have to differ within a page; pictures of a scene can be on it more than once. */
let ids = 0;
export function clip(shape: string, inner: string) {
  const id = `sc${ids++}`;
  return `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${inner}</g>`;
}
const clipD = (d: string, inner: string) => clip(`<path d="${d}"/>`, inner);

// --- walls ---------------------------------------------------------------------------------

/** `side` 1: the right wall (or any face parallel to it), -1: the left wall. */
function wall(side: 1 | -1) {
  return {
    /** Draw in wall units on the plane `off` units from the corner, h px up. u = 0 is at floor coordinate `u0`. */
    on(inner: string, off = 0, h = 0, u0 = off) {
      const [x, y] = side === 1 ? fp(u0, off, h) : fp(off, u0, h);
      return flat(inner, `matrix(${side * UX} ${UY} 0 ${UV} ${f(x)} ${f(y)})`);
    },
    /** Inside wall drawings: an upright picture in pixels with its base at (u, v). */
    up: (u: number, v: number, inner: string) =>
      G(strokes(inner, UX), `matrix(${side / UX} ${(-side * UY) / UX / UV} 0 ${1 / UV} ${f(u)} ${f(v)})`),
  };
}
export const RW = wall(1), LW = wall(-1);

export const band = (u0: number, u1: number, v0: number, v1: number, c: string) => R(u0, v0, u1 - u0, v1 - v0, 0, c, { s: false });
/** Upright stripes over a band; `a` is drawn below. */
export const stripes = (u0: number, u1: number, v0: number, v1: number, a: string, b: string, w = 7.5) =>
  band(u0, u1, v0, v1, a) + Array.from({ length: Math.ceil((u1 - u0) / w / 2) }, (_, i) => band(u0 + i * 2 * w, Math.min(u1, u0 + (i * 2 + 1) * w), v0, v1, b)).join('');
export function dots(u0: number, u1: number, v0: number, v1: number, c: string, step = 12, r = 1.1) {
  let s = '';
  for (let v = v0 + 4, i = 0; v < v1; v += step, i++)
    for (let u = u0 + (i % 2 ? step / 2 : 0) + 3; u < u1; u += step) s += E(u, v, r, r * 1.3, c, { s: false });
  return s;
}
/** Moulding along a wall. */
export const rail = (u0: number, u1: number, v: number, h = 3, c = CREAM) =>
  band(u0, u1, v, v + h, c) + L(`M${u0} ${v} H${u1} M${u0} ${v + h} H${u1}`, INK, 2);
/** Boards or bricks as horizontal seams. */
export const seams = (u0: number, u1: number, v0: number, v1: number, step: number, c: string, sw = 2) =>
  L(Array.from({ length: Math.ceil((v1 - v0) / step) - 1 }, (_, i) => `M${u0} ${f(v0 + (i + 1) * step)} H${u1}`).join(' '), c, sw);
export const uprights = (u0: number, u1: number, v0: number, v1: number, step: number, c: string, sw = 2) =>
  L(Array.from({ length: Math.ceil((u1 - u0) / step) - 1 }, (_, i) => `M${f(u0 + (i + 1) * step)} ${v0} V${v1}`).join(' '), c, sw);

export interface Hole {
  /** left edge (from the corner), width, height of the lower edge above the floor, and height */
  u: number; w: number; sill?: number; h: number;
  shape?: 'arch' | 'round' | 'rect';
  /** height of the round part of an arch; default a half circle */
  rise?: number;
  /** how far it goes into the wall */
  depth: number;
  side: string;
  bottom?: string;
  back: string;
  /** drawn on the back plane, in the same coordinates as the opening */
  view?: string;
  /** solid things standing in it: their back edge is on the back plane, and `p: depth` brings them to the front */
  over?: string;
  frame?: string | false;
  fw?: number;
}
function holePath({ u, w, sill = 0, h, shape = 'arch', rise = w / 2 }: Hole) {
  if (shape === 'round') return `M${u} ${-sill - h / 2} A${w / 2} ${h / 2} 0 1 1 ${u + w} ${-sill - h / 2} A${w / 2} ${h / 2} 0 1 1 ${u} ${-sill - h / 2}`;
  if (shape === 'rect') return `M${u} ${-sill} V${-sill - h + 3} Q${u} ${-sill - h} ${u + 3} ${-sill - h} H${u + w - 3} Q${u + w} ${-sill - h} ${u + w} ${-sill - h + 3} V${-sill}`;
  return `M${u} ${-sill} V${f(-sill - h + rise)} A${w / 2} ${rise} 0 0 1 ${u + w} ${f(-sill - h + rise)} V${-sill}`;
}
/** Something cut into a wall: it shows its back, one side and the sill. */
export function opening(o: Hole) {
  const { u, w, sill = 0, depth: d, frame = CREAM, fw = 8 } = o;
  const p = holePath(o), closed = o.shape === 'round' || sill > 0;
  const inner =
    P(p, o.side, { s: false }) +
    (o.shape === 'round' ? '' : Poly([[u, -sill], [u + w, -sill], [u + w + d, -sill - d], [u + d, -sill - d]], o.bottom ?? shade(o.side, 0.35), { s: false })) +
    G(clipD(p + ' Z', P(p, o.back, { s: false }) + (o.view ?? '')) + P(p + ' Z', 'none', { sw: 2 }), `translate(${d} ${-d})`) +
    (o.over ? G(o.over, `translate(${d} ${-d})`) : '');
  const edge = p + (closed ? ' Z' : '');
  return clipD(p + ' Z', inner) + (frame ? L(edge, INK, fw + 5) + L(edge, frame, fw) : L(edge, INK, 3));
}

/** A box on a wall: bottom left (u, v), sticking out p units. Also ledges, shelves and books. */
export function wbox(u: number, v: number, w: number, h: number, p: number, top: string, front = shade(top, -0.1), end = shade(top, -0.2)) {
  const o = { sw: 2 };
  return Poly([[u, v - h], [u + w, v - h], [u + w - p, v - h + p], [u - p, v - h + p]], top, o) +
    Poly([[u + w, v - h], [u + w, v], [u + w - p, v + p], [u + w - p, v - h + p]], end, o) +
    Poly([[u - p, v - h + p], [u + w - p, v - h + p], [u + w - p, v + p], [u - p, v + p]], front, o);
}
/** Window ledge under an opening. */
export const ledge = (u: number, w: number, v: number, top = CREAM, front = '#d8d0c4') => wbox(u - 1, v + 3, w + 2, 3, 4, top, front, shade(front, -0.05));

/** Row of books standing at (u, v). */
export const books = (u: number, v: number, colors: string[], h = 11, p = 5) =>
  colors.map((c, i) => wbox(u + i * 3.6, v, 3.4, h + ((i * 5) % 4), p, shade(c, 0.45), c, shade(c, -0.12))).join('');

/** Jar with a lid, upright, base centre at (0, 0), in pixels. */
export const jar = (c: string, h = 48, r = 23) =>
  P(`M${-r} ${-h} V-8 Q${-r} 3 0 3 Q${r} 3 ${r} -8 V${-h} Z`, c) + P(`M${r * 0.35} ${-h} V2 Q${r} 1 ${r} -8 V${-h} Z`, shade(c, -0.08), { s: false }) +
  P(`M${-r} ${-h} V-8 Q${-r} 3 0 3 Q${r} 3 ${r} -8 V${-h} Z`, 'none') +
  P(`M${-r + 2} ${-h - 7} V${-h} Q0 ${-h + 13} ${r - 2} ${-h} V${-h - 7} Z`, '#c9a98c') + E(0, -h - 8, r - 2, 10, '#f7ead2');

/** Curtains and their rail around a window at u..u+w, from v0 (top) to v1. */
export const curtains = (u: number, w: number, v0: number, v1: number, c: string, valance = shade(c, 0.3)) => {
  const a = u - 3, b = u + w + 3, h = v1 - v0, m = u + w / 2;
  const one = (x: number, k: 1 | -1, len: number) =>
    P(`M${x} ${v0} H${x + k * (m - a - 1)} Q${x + k * (m - a) * 0.75} ${v0 + len * 0.55} ${x + k * 1.5} ${v0 + len} Z`, c) +
    L(`M${x + k * 5} ${v0 + 4} Q${x + k * 6} ${v0 + len * 0.45} ${x + k * 3.5} ${v0 + len * 0.7}`, shade(c, -0.15), 2);
  return one(a, 1, h * 0.66) + one(b, -1, h) + wbox(a - 1, v0 + 1.5, b - a + 5, 3.6, 3, valance, shade(c, -0.12), shade(c, -0.2));
};

/** Round badge on a wall. */
export const badge = (u: number, v: number, r: number, c: string, inner = '') => C(u, v, r, c) + inner;
export const heart = (x: number, y: number, s: number, c: string, o = {}) =>
  P(`M${x} ${y + s} C${x - s * 1.9} ${y - s * 0.3} ${x - s} ${y - s * 1.35} ${x} ${y - s * 0.45} C${x + s} ${y - s * 1.35} ${x + s * 1.9} ${y - s * 0.3} ${x} ${y + s} Z`, c, { s: false, ...o });
/** Paw print, about 2.4 r wide. */
export const paw = (x: number, y: number, r: number, c: string) =>
  E(x, y + r * 0.35, r * 0.85, r * 0.7, c, { s: false }) + [[-1, -0.35], [-0.38, -0.95], [0.38, -0.95], [1, -0.35]].map(([a, b]) => E(x + a * r, y + b * r, r * 0.3, r * 0.38, c, { s: false })).join('');

// --- floors --------------------------------------------------------------------------------

export type Box = [number, number, number, number];
export const FLOOR: Box = [0, 0, N, N];
/** Floor drawing, h px up. */
export const floor = (inner: string, h = 0) => onFloorAt(h, inner);

/** Boards along y, some a little darker. */
export function boards(color: string, [x0, y0, x1, y1]: Box = FLOOR, seed = 3, step = 10) {
  const r = rng(seed), dark = shade(color, -0.04), line = shade(color, -0.16);
  let s = R(x0, y0, x1 - x0, y1 - y0, 0, color, { s: false }), d = '';
  for (let x = x0; x < x1; x += step) {
    const w = Math.min(step, x1 - x);
    if (x > x0) d += `M${x} ${y0} V${y1} `;
    for (let y = y0 - r() * 30; y < y1; ) {
      const len = 26 + r() * 40, a = Math.max(y0, y), b = Math.min(y1, y + len);
      if (b > a) {
        if (r() < 0.4) s += R(x, f(a), w, f(b - a), 0, dark, { s: false });
        d += `M${x} ${f(b)} h${w} `;
      }
      y += len;
    }
  }
  return s + L(d, line, 2);
}
/** Checkerboard of soft tiles. */
export function checks(a: string, b: string, [x0, y0, x1, y1]: Box = FLOOR, step = 18) {
  let s = R(x0, y0, x1 - x0, y1 - y0, 0, a, { s: false });
  for (let x = x0, i = 0; x < x1; x += step, i++)
    for (let y = y0 + (i % 2) * step; y < y1; y += step * 2) s += R(x + 1.2, y + 1.2, step - 2.4, step - 2.4, 3, b, { s: false });
  return s;
}
/** Round rug with a scalloped edge. */
export const rug = (x: number, y: number, r: number, c: string, inner = '') =>
  scallop(x, y, r, r, 28, 2, c, { s: false }) + C(x, y, r * 0.78, 'none', { s: CREAM, sw: 4, op: 0.75 }) + C(x, y, r * 0.5, 'none', { s: CREAM, sw: 3, op: 0.4 }) + inner;

/** Opening in the floor. `inside` is drawn over its bottom, clipped to it. */
export function pitHole(x: number, y: number, w: number, d: number, depth: number, wallC: string, bottom: string, rim: string, inside = '') {
  const top = [fp(x, y), fp(x + w, y), fp(x + w, y + d), fp(x, y + d)], low = top.map(([a, b]): Pt => [a, b + depth]);
  return clipD(path(top) + ' Z',
    Poly(top, bottom, { s: false }) +
    Poly([top[0], top[3], low[3], low[0]], shade(wallC, -0.12)) + Poly([top[0], top[1], low[1], low[0]], wallC) + Poly(low, bottom) + inside) +
    Poly(top, 'none', { sw: 12 }) + Poly(top, 'none', { s: rim, sw: 7 });
}

// --- solid things --------------------------------------------------------------------------

export type Trim = [kind: 'icing' | 'grass' | 'lip', color: string, size?: number];
/** Decorated edge hanging from a line of screen points, left to right. */
export function edge(pts: Pt[], [kind, color, size = 1]: Trim) {
  const len: number[] = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = len[len.length - 1];
  const at = (s: number): Pt => {
    let i = 1;
    while (i < pts.length - 1 && len[i] < s) i++;
    const t = (s - len[i - 1]) / (len[i] - len[i - 1] || 1);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
  };
  const lip = (kind === 'lip' ? 10 : 6) * size;
  if (kind === 'lip') return P(path([...pts, ...pts.map(([x, y]): Pt => [x, y + lip]).reverse()]) + ' Z', color, { sw: 2.5 });
  // grass hangs in uneven tufts
  const n = Math.max(2, Math.round(total / (24 * size)));
  let d = path(pts) + ` l0 ${lip}`;
  for (let i = n - 1; i >= 0; i--) {
    const m = at((total * (i + 0.5)) / n), e = at((total * i) / n);
    const drop = kind === 'grass' ? [34, 22, 44, 28, 38][i % 5] : 19;
    d += ` Q${f(m[0])} ${f(m[1] + lip + drop * size)} ${f(e[0])} ${f(e[1] + (i ? lip : 0))}`;
  }
  return P(d + ' Z', color, { sw: 2.5 });
}

export interface SlabOpts {
  /** corner radius in floor units */
  r?: number;
  /** height of its underside above the floor, px */
  base?: number;
  left?: string;
  right?: string;
  trim?: Trim;
  /** drawn on the sides, under the trim */
  sides?: string;
  /** flat drawing on top, in floor units */
  decor?: string;
}
/** Points of a rounded box's outline whose sides face the viewer, from far left to far right. */
function front(x: number, y: number, w: number, d: number, r: number, h: number) {
  const out: Array<{ p: Pt; a: number }> = [];
  for (const [cx, cy, a0, a1] of [[x + r, y + d - r, 135, 90], [x + w - r, y + d - r, 90, 0], [x + w - r, y + r, 0, -45]])
    for (let i = 0, n = Math.ceil((a0 - a1) / (r > 20 ? 7.5 : 15)); i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n, t = (a * Math.PI) / 180;
      out.push({ p: fp(cx + r * Math.cos(t), cy + r * Math.sin(t), h), a });
    }
  return out;
}
/** Box standing on the floor with rounded corners: origin (x, y), size w by d, height h px. */
export function slab(x: number, y: number, w: number, d: number, h: number, top: string, o: SlabOpts = {}) {
  const { base = 0, trim } = o, r = Math.min(o.r ?? 3, w / 2, d / 2);
  const left = o.left ?? shade(top, -0.1), right = o.right ?? shade(left, -0.15);
  const hi = front(x, y, w, d, r, base + h), lo = front(x, y, w, d, r, base);
  const from = (i: number): Pt[] => [...hi.slice(i).map((q) => q.p), ...lo.slice(i).map((q) => q.p).reverse()];
  const body = from(0);
  let s = Poly(body, left, { s: false });
  hi.forEach((q, i) => { if (i >= 3 && q.a < 90 && q.a >= 0 && (q.a > 0 || hi[i - 1].a > 0)) s += Poly(from(i - 1), mix(left, right, 1 - q.a / 90), { s: false }); });
  s += (o.sides ? clipD(path(body) + ' Z', o.sides) : '') + Poly(body, 'none', { sw: 3 });
  const [tl, tr] = [hi[0].p, hi[hi.length - 1].p];
  const back: Pt[] = [];
  for (const [cx, cy, a0, a1] of [[x + w - r, y + r, -45, -90], [x + r, y + r, -90, -180], [x + r, y + d - r, -180, -225]])
    for (let i = 0; i <= 8; i++) { const t = ((a0 + ((a1 - a0) * i) / 8) * Math.PI) / 180; back.push(fp(cx + r * Math.cos(t), cy + r * Math.sin(t), base + h)); }
  s += Poly([tl, ...hi.map((q) => q.p), tr, ...back], top, { sw: 3 });
  if (o.decor) s += floor(o.decor, base + h);
  return s + (trim ? edge(hi.map((q) => q.p), trim) : '');
}
/** Straight steps. `up`: the floor direction they climb. */
export function steps(x: number, y: number, w: number, d: number, h: number, n: number, up: '-x' | '+x' | '-y' | '+y', top: string, o: SlabOpts = {}) {
  const parts: Array<[number, string]> = [];
  for (let i = 0; i < n; i++) {
    const alongX = up[1] === 'x', s = (alongX ? w : d) / n, k = up[0] === '-' ? n - 1 - i : i;
    const [bx, by] = alongX ? [x + k * s, y] : [x, y + k * s];
    parts.push([bx + by, slab(bx, by, alongX ? s : w, alongX ? d : s, (h * (i + 1)) / n, top, { r: 2, ...o })]);
  }
  return parts.sort((a, b) => a[0] - b[0]).map((p) => p[1]).join('');
}

/** Ladder standing at (x, y), 18 units wide along an axis, from h0 to h1 px above the floor. */
export function ladder(x: number, y: number, axis: 'x' | 'y', h0: number, h1: number, c: string, w = 18) {
  const a = fp(x, y), b = axis === 'x' ? fp(x + w, y) : fp(x, y + w);
  const pole = ([px, py]: Pt) => tube(`M${f(px)} ${f(py - h0)} V${f(py - h1)}`, c, 10, 2.5);
  let rungs = '';
  for (let h = h0 + 22; h < h1 - 12; h += 42) rungs += tube(`M${f(a[0])} ${f(a[1] - h)} L${f(b[0])} ${f(b[1] - h)}`, shade(c, 0.12), 6, 2.5);
  return rungs + pole(a) + pole(b);
}

/** Hand rail on posts along a floor line. */
export function fence(p0: Pt, p1: Pt, n: number, c: string, post: string, h = 62, base = 0) {
  const at = (t: number, z: number) => fp(p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t, base + z);
  let s = '';
  for (let i = 0; i <= n; i++) { const [x, y] = at(i / n, 0); s += R(x - 6, y - h, 12, h, 4, post); }
  return s + tube(path([at(0, h), at(1, h)]), c, 13);
}

// --- lights and sky --------------------------------------------------------------------------

/** String of bulbs between two screen points. */
export function lights([x0, y0]: Pt, [x1, y1]: Pt, sag: number, n = 9, colors = ['#fde08d', '#fbc4a0', '#fff0c2']) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag * 2;
  let s = L(`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`, INK, 3, { op: 0.75 });
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, k = 1 - t;
    const x = k * k * x0 + 2 * k * t * mx + t * t * x1, y = k * k * y0 + 2 * k * t * my + t * t * y1 + 6;
    s += C(x, y, 15, '#fff0b8', { s: false, op: 0.4 }) + C(x, y, 8.5, colors[i % colors.length]);
  }
  return s;
}
/** Lamp on a cord, from y0 down to y. */
export const pendant = (x: number, y0: number, y: number, c: string) =>
  E(x, y + 6, 60, 52, '#fff0b0', { s: false, op: 0.3 }) + L(`M${x} ${y0} V${y - 48}`, INK, 4, { op: 0.75 }) +
  P(`M${x - 40} ${y - 2} C${x - 38} ${y - 66} ${x + 38} ${y - 66} ${x + 40} ${y - 2} Q${x} ${y + 14} ${x - 40} ${y - 2} Z`, c) +
  L(`M${x - 27} ${y - 14} Q${x - 24} ${y - 32} ${x - 12} ${y - 39}`, '#ffffff', 4, { op: 0.45 }) + E(x, y + 1, 17, 8.5, '#fff6cf');

export const cloud = (x: number, y: number, k = 1, c = CREAM) =>
  G(E(0, 0, 75, 22, c, { s: false }) + C(-28, -18, 30, c, { s: false }) + C(16, -26, 36, c, { s: false }) + C(48, -8, 24, c, { s: false }), `translate(${x} ${y}) scale(${k})`);
/** Row of soft hills; `y` is their average crest. */
export const hills = (y: number, amp: number, waves: Array<[x: number, w: number, k: number]>, bottom: number, c: string) =>
  waves.map(([x, w, k]) => P(`M${x - w} ${bottom} C${x - w * 0.55} ${bottom} ${x - w * 0.5} ${y - amp * k} ${x} ${y - amp * k} C${x + w * 0.5} ${y - amp * k} ${x + w * 0.55} ${bottom} ${x + w} ${bottom} Z`, c, { s: false })).join('');
/** Pine far away or in a landscape, base centre at (0, 0), about 120 px high. */
export const fir = (k = 1, c = '#93c4a8') => G(
  [[0, 40, 46], [-32, 31, 40], [-62, 21, 58]].map(([y, w, h], i) => {
    const n = 5, step = (w * 2) / n;
    let d = `M0 ${y - h - 4} L${w} ${y}`;
    for (let j = 0; j < n; j++) d += ` q${-step / 2} ${i ? 7 : 9} ${-step} 0`;
    return P(d + ' Z', i % 2 ? shade(c, 0.06) : c, { sw: 3 }) +
      L(`M${-w * 0.45} ${y - h * 0.22} q5 6 10 0 M${w * 0.15} ${y - h * 0.18} q5 6 10 0 M${-w * 0.08} ${y - h * 0.5} q5 6 10 0`, shade(c, -0.18), 2.5);
  }).join(''), `scale(${k})`);
/** Little flame, base centre at (0, 0). */
export const flame = (k = 1) => G(
  P('M-36 0 C-48 -34 -14 -48 -6 -104 C14 -84 10 -66 24 -58 C44 -40 42 -12 32 0 Q0 8 -36 0 Z', '#f5a566') +
  P('M-20 0 C-26 -22 0 -34 4 -64 C22 -40 26 -14 18 0 Q0 5 -20 0 Z', '#fde08d', { s: false }), `scale(${k})`);
/** The far view through a daytime window (wall units). */
export const meadow = (u: number, w: number, sill: number, h: number) =>
  band(u, u + w, -sill - h, -sill, '#bfe5f7') + cloudlets(u + w * 0.35, -sill - h * 0.82) +
  P(`M${u} ${-sill} V${-sill - h * 0.42} Q${u + w * 0.25} ${-sill - h * 0.68} ${u + w * 0.6} ${-sill - h * 0.4} T${u + w} ${-sill - h * 0.4} V${-sill} Z`, '#b9deac', { s: false }) +
  P(`M${u} ${-sill} V${-sill - h * 0.24} Q${u + w * 0.4} ${-sill - h * 0.42} ${u + w} ${-sill - h * 0.12} V${-sill} Z`, '#a3d199', { s: false });
const cloudlets = (u: number, v: number) => [[0, 0, 2.6], [3.4, 1, 2.2], [-3, 1.2, 1.8]].map(([a, b, r]) => C(u + a, v + b, r, CREAM, { s: false })).join('');
/** Window bars. */
export const bars = (u: number, w: number, sill: number, h: number, c = CREAM) => L(`M${u + w / 2} ${-sill} V${-sill - h} M${u} ${f(-sill - h * 0.52)} H${u + w}`, c, 7);

// --- first room of a scene that opens at the back ----------------------------------------------

/** Two walls (wall units). With `cut` they stop at 300 px and get a cap, so you can look over them. */
export function walls(left: string, right: string, cut: boolean, cap = CREAM) {
  if (!cut) return LW.on(left) + RW.on(right) + L(`M${CX} ${CY} V${CY - TALL * UV}`, shade(cap, -0.35), 2.5, { op: 0.35 });
  const lim = `<rect x="0" y="${-CUT}" width="${N}" height="${CUT}"/>`, h = CUT * UV, T = 7;
  return LW.on(clip(lim, left + band(0, N, -CUT, -CUT + 2, cap) + L(`M0 ${-CUT + 2} H${N}`, INK, 2))) +
    RW.on(clip(lim, right + band(0, N, -CUT, -CUT + 2, cap) + L(`M0 ${-CUT + 2} H${N}`, INK, 2))) +
    Poly([fp(0, N, h), fp(0, 0, h), fp(N, 0, h), fp(N, -T, h), fp(-T, -T, h), fp(-T, N, h)], cap) + L(path([fp(0, 0, h), fp(-T, -T, h)]));
}
/** Lines where the floor meets the walls. */
export const skirt = (x = 0, y = x) => L(path([fp(x, N), fp(x, y), fp(N, y)]), INK, 2.5);
export { G, fp, path, CX, CY, N };

// --- floors on top of each other ----------------------------------------------------------------

/** Front edges of a floor you can look under. */
export function deck(h: number, left: string, right: string, trim: Trim) {
  const a = fp(0, N), b = fp(N, N), c = fp(N, 0), low = ([x, y]: Pt): Pt => [x, y + h];
  return Poly([a, b, low(b), low(a)], left, { sw: 3 }) + Poly([b, c, low(c), low(b)], right, { sw: 3 }) + edge([a, b, c], trim);
}
/** Where the hatch in the floor and the ladder below it are. */
const HX = 103, HY = 105, HW = 28;
/** The ladder under an open hatch, on the floor 640 px lower. */
export const hatchLadder = (c: string) => ladder(HX + 6, HY + 10, 'x', 0, 640, c);
/** Hatch near the front corner of a floor. */
export function hatch(open: boolean, wood: string, dark: string) {
  if (!open)
    return Poly([fp(HX - 1, HY - 1), fp(HX + HW + 1, HY - 1), fp(HX + HW + 1, HY + HW + 1), fp(HX - 1, HY + HW + 1)], dark) +
      slab(HX + 1, HY + 1, HW - 3, HW - 3, 9, wood, {
        r: 1, decor: L(`M${HX + 9} ${HY + 1} v25 M${HX + 17} ${HY + 1} v25`, shade(wood, -0.12), 2) + L(`M${HX + 1} ${HY + 6} h25 M${HX + 1} ${HY + 21} h25`, shade(wood, -0.18), 6),
      }) + G(E(0, 0, 19, 11, 'none', { sw: 8 }) + E(0, 0, 19, 11, 'none', { s: '#f3cf83', sw: 4 }), `translate(${fp(HX + 13, HY + 15, 9).map(f).join(' ')})`);
  const [a, b] = [fp(HX, HY), fp(HX + HW, HY)], up: Pt = [24, -104];
  const lid: Pt[] = [[a[0] + up[0], a[1] + up[1]], [b[0] + up[0] - 4, b[1] + up[1] - 2], b, a];
  const line = (t: number) => `M${f(a[0] + (b[0] - a[0]) * t)} ${f(a[1] + (b[1] - a[1]) * t)} l${up[0]} ${up[1]}`;
  const l = fp(HX, HY + HW), r = fp(HX + HW, HY), m = fp(HX + HW, HY + HW);
  return pitHole(HX, HY, HW, HW, 40, shade(dark, -0.1), dark, shade(wood, 0.05)) + Poly(lid, wood) + L([0.25, 0.5, 0.75].map(line).join(' '), shade(wood, -0.15), 2.5) +
    clip(`<polygon points="${[l, m, r, [r[0], r[1] - 200], [l[0], l[1] - 200]].map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}"/>`, ladder(HX + 6, HY + 10, 'x', -80, 52, wood));
}

/** Fossil spiral. */
export const spiral = (x: number, y: number, r: number, c: string, line = '#bc9671') =>
  C(x, y, r, c) + L(`M${f(x + r * 0.1)} ${f(y + r * 0.15)} C${f(x - r * 0.35)} ${f(y + r * 0.1)} ${f(x - r * 0.1)} ${f(y - r * 0.4)} ${f(x + r * 0.25)} ${f(y - r * 0.15)} C${f(x + r * 0.55)} ${f(y + r * 0.25)} ${f(x - r * 0.1)} ${f(y + r * 0.6)} ${f(x - r * 0.42)} ${f(y + r * 0.15)} C${f(x - r * 0.7)} ${f(y - r * 0.4)} ${f(x)} ${f(y - r * 0.85)} ${f(x + r * 0.55)} ${f(y - r * 0.4)} C${f(x + r * 0.9)} ${f(y + r * 0.1)} ${f(x + r * 0.6)} ${f(y + r * 0.6)} ${f(x + r * 0.25)} ${f(y + r * 0.72)}`, line, 5);
/** Bone from (0, 0) to (len, 0). */
export const bone = (len: number, k = 1, c = '#fffaf0') =>
  P(`M${6 * k} ${-5 * k} C${4 * k} ${-16 * k} ${-12 * k} ${-14 * k} ${-9 * k} ${-1 * k} C${-16 * k} ${10 * k} ${2 * k} ${18 * k} ${6 * k} ${5 * k} H${len - 6 * k} C${len - 2 * k} ${18 * k} ${len + 16 * k} ${10 * k} ${len + 9 * k} ${-1 * k} C${len + 12 * k} ${-14 * k} ${len - 4 * k} ${-16 * k} ${len - 6 * k} ${-5 * k} Z`, c);

/** Two posts at the right front edge of a floor, from floor y0 to y1. Closed, a rope hangs between them. */
export function barrier(y0: number, y1: number, c: string, rope: string, open: boolean) {
  const [ax, ay] = fp(144, y1), [bx, by] = fp(144, y0), mx = (ax + bx) / 2, my = (ay + by) / 2 - 30;
  const post = (x: number, y: number) => E(x, y, 15, 7, shade(c, -0.12)) + R(x - 7, y - 66, 14, 64, 5, c) + C(x, y - 68, 10.5, shade(c, 0.3));
  return post(bx, by) + (open ? '' : tube(`M${f(ax + 6)} ${f(ay - 48)} Q${f(mx)} ${f(my + 6)} ${f(bx)} ${f(by - 46)}`, rope, 10)) + post(ax, ay) +
    (open ? '' : C(mx, my - 1, 18, '#fbdc8a') + heart(mx, my, 9, CREAM));
}

// --- meadows ------------------------------------------------------------------------------------

/** Tufts of grass at screen points. */
export const tufts = (pts: Pt[], c: string) => L(pts.map(([x, y]) => `M${x - 12} ${y} l-3 -9 M${x - 3} ${y - 2} l7 -11 M${x + 5} ${y - 1} l12 -8`).join(' '), c, 3.5);
export const flower = (x: number, y: number, c: string) =>
  G([0, 72, 144, 216, 288].map((a) => E(12 * Math.cos((a * Math.PI) / 180), 6.5 * Math.sin((a * Math.PI) / 180), 8.5, 5.5, c, { s: false })).join('') + E(0, 0, 7.5, 4.5, '#fde6a0', { s: false }), `translate(${x} ${y})`);
/** Leafy ball made of circles [x, y, r, shade]; all outlines are drawn first, so they merge. */
export const leaves = (balls: Array<[x: number, y: number, r: number, tone: number]>, c: string, sw = 5, op = 1) =>
  G(balls.map(([x, y, r]) => C(x, y, r, c, { sw })).join('') + balls.map(([x, y, r, t]) => C(x, y, r, shade(c, t), { s: false })).join('') +
    L(balls.slice(-3).map(([x, y, r]) => `M${f(x - r * 0.2)} ${f(y + r * 0.1)} q${f(r * 0.2)} ${f(r * 0.2)} ${f(r * 0.4)} 0`).join(' '), shade(c, -0.22), sw), '', `opacity="${op}"`);
